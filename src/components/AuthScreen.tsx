import { FormEvent, useState } from 'react';
import { Languages, Loader2, LockKeyhole, LogIn, Mail, UserPlus } from 'lucide-react';
import { supabase } from '../lib/supabase';

type AuthMode = 'signin' | 'signup';

function friendlyAuthError(mode: AuthMode): string {
  return mode === 'signin'
    ? 'We could not sign you in. Check your email and password and try again.'
    : 'We could not create your account. Check your details and try again.';
}

export function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setMessage(null);

    try {
      const response =
        mode === 'signin'
          ? await supabase.auth.signInWithPassword({ email: email.trim(), password })
          : await supabase.auth.signUp({ email: email.trim(), password });

      if (response.error) {
        setError(friendlyAuthError(mode));
      } else if (mode === 'signup' && !response.data.session) {
        setMessage('Your account was created. Check your email if confirmation is required.');
      }
    } catch {
      setError('We could not reach WorldLingo right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const switchMode = () => {
    setMode((current) => (current === 'signin' ? 'signup' : 'signin'));
    setError(null);
    setMessage(null);
  };

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <div className="auth-brand-mark">
          <Languages size={28} strokeWidth={2.2} aria-hidden="true" />
        </div>
        <p className="auth-kicker">WorldLingo</p>
        <h1 id="auth-title">{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h1>
        <p className="auth-intro">
          {mode === 'signin'
            ? 'Sign in to access your private translation history.'
            : 'Create an account so your translation history stays yours.'}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="auth-email">
            Email address
            <span className="auth-input-wrap">
              <Mail size={17} aria-hidden="true" />
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </span>
          </label>

          <label htmlFor="auth-password">
            Password
            <span className="auth-input-wrap">
              <LockKeyhole size={17} aria-hidden="true" />
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 6 characters"
                minLength={6}
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                required
              />
            </span>
          </label>

          {error && <p className="auth-message error" role="alert">{error}</p>}
          {message && <p className="auth-message success" role="status">{message}</p>}

          <button className="auth-submit" type="submit" disabled={submitting}>
            {submitting ? <Loader2 size={17} className="spin" /> : mode === 'signin' ? <LogIn size={17} /> : <UserPlus size={17} />}
            {submitting ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">
          {mode === 'signin' ? 'New to WorldLingo?' : 'Already have an account?'}{' '}
          <button onClick={switchMode}>{mode === 'signin' ? 'Create an account' : 'Sign in'}</button>
        </p>
      </section>
    </main>
  );
}
