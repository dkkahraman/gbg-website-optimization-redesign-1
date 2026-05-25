import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';
import { motion } from 'framer-motion';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.endsWith('@gbg-consulting.de')) {
      setError('Zugriff nur mit einer @gbg-consulting.de E-Mail-Adresse erlaubt.');
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin');
    } catch (err: any) {
      setError('Anmeldung fehlgeschlagen. Bitte prüfen Sie Ihre Zugangsdaten.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gbg-navy flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 w-full max-w-md border-t-8 border-gbg-magenta"
      >
        <div className="text-center mb-8">
          <div className="font-display font-bold text-2xl text-gbg-navy mb-2 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-6 bg-gbg-magenta rounded-sm" />
              <span>GBG Consulting</span>
            </div>
          </div>
          <h1 className="text-xl font-medium text-gbg-gray uppercase tracking-widest text-sm">Admin-Bereich</h1>
        </div>

        {error && (
          <div className="bg-red-50 text-red-500 p-4 rounded-lg text-sm mb-6 border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gbg-navy mb-2">E-Mail</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-gbg-magenta transition-colors"
              placeholder="vorname.nachname@gbg-consulting.de"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gbg-navy mb-2">Passwort</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-gbg-magenta transition-colors"
              placeholder="••••••••"
              required
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gbg-magenta text-white font-bold py-4 rounded-lg hover:bg-opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? 'Wird angemeldet...' : 'Anmelden'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
