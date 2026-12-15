import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  StorageService,
  isValidMalawiPhone,
} from '../services/storageService';
import { PrototypeSessionState } from '../types/pocket5';

interface AuthViewProps {
  mode: 'register' | 'signin';
  onSwitchMode: (mode: 'register' | 'signin') => void;
  onBackToLanding: () => void;
  onAuthenticated: (session: PrototypeSessionState) => void;
  onTryDemo: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({
  mode,
  onSwitchMode,
  onBackToLanding,
  onAuthenticated,
  onTryDemo,
}) => {
  const [fullName, setFullName] = useState('');
  const [phoneDigits, setPhoneDigits] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [signInIdentifier, setSignInIdentifier] = useState('');
  const [signInPassword, setSignInPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (!isValidMalawiPhone(phoneDigits)) {
      setError(
        'Please enter a valid 9-digit Malawi phone number after +265 (e.g. 991234567 or 881234567).'
      );
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }

    if (password.length < 6) {
      setError('Please choose a password of at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please check and try again.');
      return;
    }

    if (!acceptedTerms) {
      setError('Please accept the Terms and Privacy Policy to continue.');
      return;
    }

    const session = StorageService.registerAccount({
      fullName,
      phoneNumber: phoneDigits,
      email: email.trim() || undefined,
      password,
    });
    onAuthenticated(session);
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!signInIdentifier.trim() || !signInPassword) {
      setError('Enter your phone number (or email) and password.');
      return;
    }

    const session = StorageService.signIn(signInIdentifier, signInPassword);
    if (!session) {
      setError(
        'No matching prototype account found on this device. You can create a new account or try the preloaded demo account below.'
      );
      return;
    }

    onAuthenticated(session);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F7] flex flex-col">
      <header className="px-4 sm:px-6 h-16 max-w-5xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={onBackToLanding}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#3D4A45] hover:text-[#111816] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pocket5
        </button>
        <BrandMark />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-white border border-[#DCE3DF] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-[#0D5C46]">
              Development prototype · Local session
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111816]">
              {mode === 'register'
                ? 'Create your Pocket5 account'
                : 'Welcome back'}
            </h1>
            <p className="text-sm text-[#54635D]">
              {mode === 'register'
                ? 'Start setting aside small amounts toward what matters.'
                : 'Sign in with your Malawi phone number or email.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
            >
              {error}
            </div>
          )}

          {mode === 'register' ? (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="reg-fullname"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Full name
                </label>
                <input
                  id="reg-fullname"
                  type="text"
                  required
                  placeholder="e.g. Thandiwe Phiri"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="reg-phone"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Phone number (Malawi)
                </label>
                <div className="flex items-stretch">
                  <span className="inline-flex items-center gap-1.5 px-3 bg-[#EFF3F1] border border-r-0 border-[#DCE3DF] rounded-l-lg text-sm font-mono font-medium text-[#111816]">
                    <Phone className="w-3.5 h-3.5 text-[#0D5C46]" />
                    +265
                  </span>
                  <input
                    id="reg-phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    placeholder="991 234 567"
                    value={phoneDigits}
                    onChange={(e) => setPhoneDigits(e.target.value)}
                    className="flex-1 min-w-0 px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-r-lg font-mono text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                  />
                </div>
                <p className="text-xs text-[#54635D]">
                  Used for Airtel Money deposit requests and account access.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="reg-email"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Email address{' '}
                  <span className="text-[#54635D] font-normal">(optional)</span>
                </label>
                <input
                  id="reg-email"
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-password"
                    className="block text-sm font-medium text-[#111816]"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="reg-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      placeholder="Min 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3.5 py-2.5 pr-10 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#54635D] hover:text-[#111816] cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="reg-confirm-password"
                    className="block text-sm font-medium text-[#111816]"
                  >
                    Confirm password
                  </label>
                  <input
                    id="reg-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="Repeat password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3D4A45] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-[#DCE3DF] text-[#0D5C46] focus:ring-[#0D5C46]"
                />
                <span>
                  I accept the Pocket5 prototype Terms &amp; Conditions and Privacy
                  Policy, and understand there are no compulsory monthly deposits.
                </span>
              </label>

              <button
                type="submit"
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors cursor-pointer"
              >
                Continue to guided setup
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignInSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="signin-id"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Phone number (+265...) or email
                </label>
                <input
                  id="signin-id"
                  type="text"
                  required
                  placeholder="e.g. 991234567 or name@example.com"
                  value={signInIdentifier}
                  onChange={(e) => setSignInIdentifier(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="signin-pw"
                  className="block text-sm font-medium text-[#111816]"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="signin-pw"
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter your password"
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 pr-10 bg-[#F7F8F7] border border-[#DCE3DF] rounded-lg text-sm text-[#111816] focus:outline-none focus:ring-2 focus:ring-[#0D5C46]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#54635D] hover:text-[#111816] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0D5C46] hover:bg-[#094735] rounded-lg transition-colors cursor-pointer"
              >
                Sign in
              </button>
            </form>
          )}

          {/* Switch Mode + Demo Shortcut */}
          <div className="border-t border-[#DCE3DF] pt-4 space-y-3 text-center">
            <p className="text-sm text-[#3D4A45]">
              {mode === 'register' ? (
                <>
                  Already have a prototype account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      onSwitchMode('signin');
                    }}
                    className="font-semibold text-[#0D5C46] hover:underline cursor-pointer"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  New to Pocket5?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setError(null);
                      onSwitchMode('register');
                    }}
                    className="font-semibold text-[#0D5C46] hover:underline cursor-pointer"
                  >
                    Create account
                  </button>
                </>
              )}
            </p>

            <button
              type="button"
              onClick={onTryDemo}
              className="w-full py-2.5 px-4 text-xs sm:text-sm font-medium text-[#0D5C46] bg-[#EFF3F1] hover:bg-[#E1EAE5] rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              Try pre-populated demo account (Chisomo Banda)
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
