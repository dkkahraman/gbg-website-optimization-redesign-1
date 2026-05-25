import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import { Resend } from 'resend';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp, getDoc, setDoc, doc } from 'firebase/firestore';
import firebaseConfig from './firebase-applet-config.json' assert { type: "json" };
import { GoogleGenAI } from '@google/genai';
import "dotenv/config";

const appForFirebase = initializeApp(firebaseConfig);
// CRITICAL: Must pass firestoreDatabaseId
const db = getFirestore(appForFirebase, firebaseConfig.firestoreDatabaseId);

const resend = new Resend(process.env.RESEND_API_KEY || 're_default');

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cors());

  // API Routes
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, company, email, phone, employeeCount, message, source, role, challenge, companySize } = req.body;
      
      const safeEmployeeCount = employeeCount || companySize || '';
      const safeMessage = message ? message : (challenge ? `Challenge: ${challenge}` : '');
      
      // Save to Firestore
      const docRef = await addDoc(collection(db, 'leads'), {
        name: name || '',
        company: company || '',
        email: email || '',
        phone: phone || '',
        employeeCount: safeEmployeeCount,
        message: safeMessage,
        source: source || 'contact-form',
        role: role || '',
        status: 'new',
        createdAt: serverTimestamp()
      });

      // Send email via Resend
      if (process.env.RESEND_API_KEY) {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'beratung@gbg-consulting.de',
          to: process.env.NOTIFY_EMAIL || 'team@gbg-consulting.de',
          subject: `Neuer Lead von ${name} - GBG Consulting`,
          html: `<p><strong>Name:</strong> ${name}</p>
                 <p><strong>Unternehmen:</strong> ${company || 'N/A'}</p>
                 <p><strong>E-Mail:</strong> ${email}</p>
                 <p><strong>Telefon:</strong> ${phone || 'N/A'}</p>
                 <p><strong>Mitarbeiter/Größe:</strong> ${safeEmployeeCount || 'N/A'}</p>
                 <p><strong>Rolle:</strong> ${role || 'N/A'}</p>
                 <p><strong>Nachricht/Herausforderung:</strong><br/>${safeMessage}</p>
                 <p><strong>Quelle:</strong> ${source}</p>`
        });
      }

      res.status(200).json({ success: true, id: docRef.id });
    } catch (error: any) {
      console.error("Error in /api/contact:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/kontakt', async (req, res) => {
    // Alias to handle the wizard which requests POST /api/kontakt
    try {
      const { name, company, email, phone, employeeCount, message, source, role, challenge, companySize } = req.body;
      
      const safeEmployeeCount = employeeCount || companySize || '';
      const safeMessage = message ? message : (challenge ? `Challenge: ${challenge}` : '');
      
      // Save to Firestore
      const docRef = await addDoc(collection(db, 'leads'), {
        name: name || '',
        company: company || '',
        email: email || '',
        phone: phone || '',
        employeeCount: safeEmployeeCount,
        message: safeMessage,
        source: source || 'contact-form',
        role: role || '',
        status: 'new',
        createdAt: serverTimestamp()
      });

      // Send email via Resend
      if (process.env.RESEND_API_KEY) {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'beratung@gbg-consulting.de',
          to: process.env.NOTIFY_EMAIL || 'team@gbg-consulting.de',
          subject: `Neuer Lead von ${name} - GBG Consulting`,
          html: `<p><strong>Name:</strong> ${name}</p>
                 <p><strong>Unternehmen:</strong> ${company || 'N/A'}</p>
                 <p><strong>E-Mail:</strong> ${email}</p>
                 <p><strong>Telefon:</strong> ${phone || 'N/A'}</p>
                 <p><strong>Mitarbeiter/Größe:</strong> ${safeEmployeeCount || 'N/A'}</p>
                 <p><strong>Rolle:</strong> ${role || 'N/A'}</p>
                 <p><strong>Nachricht/Herausforderung:</strong><br/>${safeMessage}</p>
                 <p><strong>Quelle:</strong> ${source}</p>`
        });
      }

      res.status(200).json({ success: true, id: docRef.id });
    } catch (error: any) {
      console.error("Error in /api/kontakt:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // ─── ROUTE 2: Scanner Lead ────────────────────────────────────────
  app.post('/api/scanner-lead', async (req, res) => {
    try {
      const { name, company, email, score, status, answers } = req.body;
      if (!email) return res.status(400).json({ error: 'E-Mail fehlt' });

      await addDoc(collection(db, 'scanner_results'), {
        name: name || '', company: company || '', email,
        score, status, answers,
        source: 'bav-check',
        createdAt: serverTimestamp(),
      });

      if (process.env.RESEND_API_KEY) {
        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || 'noreply@gbg-consulting.de',
          to: process.env.NOTIFY_EMAIL || 'info@gbg-consulting.de',
          subject: `bAV-Check Ergebnis: ${status} — ${name || email}`,
          html: `<p>Score: ${score}/10 | Status: ${status}</p>
                 <p>E-Mail: ${email}</p>`,
        });
      }

      res.json({ success: true });
    } catch (err) {
      console.error('Scanner-API Fehler:', err);
      res.status(500).json({ error: 'Interner Fehler' });
    }
  });

  // bAV Live Rates API (Bundesbank Integration / GBG Database)
  app.get('/api/bav-rates', async (req, res) => {
    try {
      const ratesDoc = await getDoc(doc(db, 'bav_live_data', 'current'));
      if (!ratesDoc.exists()) {
        return res.json({
          rechnungszins_10y: 1.82, rechnungszins_10y_prev: 1.78,
          rechnungszins_7y: 1.74, rechnungszins_7y_prev: 1.46,
          bbg_dotierung_jahr: 7728, stichtag: 'Mai 2026',
          source: 'GBG Consulting (manuell)'
        });
      }
      res.json({ ...ratesDoc.data(), source: 'GBG Consulting' });
    } catch (err: any) {
      console.error("Error in /api/bav-rates:", err);
      res.status(500).json({ error: 'Datenbankfehler' });
    }
  });

  // ─── ROUTE 6: Live-Daten speichern (Admin) ───────────────────────
  app.post('/api/admin/bav-rates', async (req, res) => {
    try {
      await setDoc(doc(db, 'bav_live_data', 'current'), {
        ...req.body, updated_at: new Date().toISOString(),
      });
      res.json({ success: true });
    } catch (err) {
      console.error("Error in /api/admin/bav-rates:", err);
      res.status(500).json({ error: 'Speichern fehlgeschlagen' });
    }
  });

  app.post('/api/bav-calculator', async (req, res) => {
    try {
      const { grossSalary, employees, contribution, results, convertedToLead } = req.body;
      
      // Save log to Firestore
      const docRef = await addDoc(collection(db, 'calculator_events'), {
        grossSalary: grossSalary || 0,
        employees: employees || 0,
        contribution: contribution || 0,
        results: results || {},
        convertedToLead: convertedToLead || false,
        createdAt: serverTimestamp()
      });

      res.status(200).json({ success: true, id: docRef.id });
    } catch (error: any) {
      console.error("Error in /api/bav-calculator:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/ai-chat', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API Key missing." });
      }
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const { message, history } = req.body;

      // 1. Keine PII an Gemini senden (Regex-Bereinigung)
      const sanitizeMessage = (msg: string): string => {
        return msg
          .replace(/[\w.-]+@[\w.-]+\.\w+/g, '[E-Mail entfernt]')
          .replace(/(\+49|0)[0-9\s\-\/]{8,}/g, '[Tel. entfernt]')
          .trim();
      };

      const sanitizedMessage = sanitizeMessage(message || '');

      const systemInstruction = "Du bist ein erfahrener bAV-Berater von GBG Consulting GmbH Hamburg. Antworte ausschließlich auf Deutsch. Sei freundlich, professionell und verständlich — keine Fachjargon-Lawinen. Beantworte Fragen rund um betriebliche Altersversorgung, Pensionsrückstellungen und bAV-Durchführungswege. Bei Detailfragen zu konkreten Verträgen oder rechtlich bindenden Einschätzungen empfehle immer ein persönliches Erstgespräch. Mache keine rechtsverbindlichen Aussagen. Max 3 Sätze pro Antwort.";

      // Map history to GenAI shape
      const formattedHistory = (history || []).map((msg: any) => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: sanitizeMessage(msg.text || '') }]
      }));

      const responseStream = await ai.models.generateContentStream({
        model: 'gemini-3.5-flash',
        contents: [
            { role: 'user', parts: [{ text: `System Anweisung: ${systemInstruction}` }] },
            { role: 'model', parts: [{ text: "Verstanden." }] },
            ...formattedHistory,
            { role: 'user', parts: [{ text: sanitizedMessage }]}
        ],
      });

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      for await (const chunk of responseStream) {
        if (chunk.text) {
          res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
        }
      }
      res.write('data: [DONE]\n\n');
      res.end();
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post('/api/bav-calculator-insight', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.json({ text: "Ihre Angaben sind vielversprechend. Kontaktieren Sie uns für eine genaue Analyse." });
      }
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const { grossSalary, employees, results } = req.body;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Ein Unternehmen möchte eine bAV einführen.
          Durchschnittliches Gehalt: ${grossSalary} EUR
          Mitarbeiteranzahl: ${employees}
          Ersparnisse Berechnungsergebnis: ${JSON.stringify(results)}
          
          Schreibe einen personalisierten Insight-Text (2-3 Sätze):
          "Bei einem Gehalt von €X und Y Mitarbeitern könnten Ihr Unternehmen sowie die Belegschaft stark profitieren. Das entspricht..."
          Bitte schreibe etwas in diesem Stil. Halte es ermutigend, professionell und kurz. Keine langen Erklärungen.`
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Insight error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Sitemap & Robots
  app.get('/sitemap.xml', async (req, res) => {
    try {
      const baseUrl = 'https://gbg-consulting.de';
      const staticUrls = [
        '', '/leistungen', '/ueber-uns', '/kontakt', '/blog', '/bav-check', '/urteilsradar',
        '/branchen/logistik-transport', '/branchen/handel-einzelhandel',
        '/branchen/dienstleistung-beratung', '/branchen/gesundheitswesen', '/branchen/oeffentlicher-sektor'
      ];

      // Example of getting dynamic URLs (pseudo)
      // const blogDocs = await getDocs(collection(db, 'blog_posts'));
      // const dynamicUrls = blogDocs.docs.map(doc => `/blog/${doc.data().slug}`);

      const urls = [...staticUrls /*, ...dynamicUrls*/].map(p => `${baseUrl}${p}`);
      
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.map(url => `
  <url>
    <loc>${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  `).join('')}
</urlset>`;

      res.header('Content-Type', 'application/xml');
      res.send(xml);
    } catch (e) {
      console.error(e);
      res.status(500).end();
    }
  });

  app.get('/robots.txt', (req, res) => {
    res.type('text/plain');
    res.send(`User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\n\nSitemap: https://gbg-consulting.de/sitemap.xml`);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Note: express ^4.21.0 uses '*'
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
