import React, { useState } from 'react';
import { ArrowRight, Mail, ShieldCheck, User } from 'lucide-react';
import { UI_TRANSLATIONS, type AppLang } from '../data/i18n';

export interface MemberAccount {
  name: string;
  email: string;
}

interface LoginScreenProps {
  lang: AppLang;
  onChangeLang: (lang: AppLang) => void;
  onLogin: (account: MemberAccount) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const LoginScreen: React.FC<LoginScreenProps> = ({
  lang,
  onChangeLang,
  onLogin,
}) => {
  const t = UI_TRANSLATIONS[lang];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      setErrorMsg(t.loginErrorName);
      return;
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setErrorMsg(t.loginErrorEmail);
      return;
    }

    setErrorMsg(null);
    onLogin({ name: cleanName, email: cleanEmail });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f6f2ea] font-jakarta antialiased flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden">
      {/* Subtle radial sanctuary glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 15%, rgba(231,183,101,0.12), transparent 55%)',
        }}
      />

      {/* Top Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[rgba(231,183,101,0.2)] to-[rgba(231,183,101,0.05)] border border-[rgba(231,183,101,0.3)] flex items-center justify-center text-[#e7b765] shrink-0">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M12 2v4M10 4h4M4 22V12a8 8 0 0 1 16 0v10M9 22V15a3 3 0 0 1 6 0v7M12 9v3" />
            </svg>
          </div>
          <div>
            <div className="font-bold text-sm sm:text-base tracking-tight text-[#f6f2ea] leading-tight">
              Biblioteca da Fé 3D
            </div>
            <div className="text-[0.58rem] tracking-[0.2em] text-[#e7b765] uppercase font-bold">
              {t.tagline}
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="Idioma"
          className="inline-flex items-center rounded-xl bg-[#161418] border border-[rgba(231,183,101,0.25)] p-0.5 gap-0.5"
        >
          {(
            [
              { code: 'pt' as AppLang, label: 'PT' },
              { code: 'en' as AppLang, label: 'EN' },
              { code: 'es' as AppLang, label: 'ES' },
            ] as const
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => onChangeLang(item.code)}
              className={`rounded-lg font-bold transition-colors cursor-pointer px-2 py-1 text-[0.66rem] ${
                lang === item.code
                  ? 'bg-[#e7b765] text-[#17130c]'
                  : 'text-[#a39c92] hover:text-[#f6dd9b]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      {/* Center Login Card */}
      <main className="relative z-10 w-full max-w-md mx-auto my-8">
        <div className="bg-[#141217] border border-[rgba(231,183,101,0.28)] rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-1.5 text-[0.68rem] font-bold uppercase tracking-widest text-[#e7b765] bg-[rgba(231,183,101,0.1)] border border-[rgba(231,183,101,0.25)] px-3 py-1 rounded-full mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t.loginBadge}</span>
            </div>
            <h1 className="font-playfair font-bold text-2xl sm:text-3xl text-[#f6f2ea] leading-tight">
              {t.loginTitle}
            </h1>
            <p className="text-xs sm:text-sm text-[#a39c92] mt-2 leading-relaxed">
              {t.loginSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div>
              <label
                htmlFor="member-name"
                className="block text-xs font-semibold text-[#d9d3c9] mb-1.5"
              >
                {t.loginNameLabel}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8c857b] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="member-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={t.loginNamePlaceholder}
                  className="w-full bg-[#0e0e12] border border-[rgba(231,183,101,0.22)] focus:border-[#e7b765] rounded-xl py-2.5 pl-10 pr-3.5 text-sm text-[#f6f2ea] placeholder-[#6f6960] focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="member-email"
                className="block text-xs font-semibold text-[#d9d3c9] mb-1.5"
              >
                {t.loginEmailLabel}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8c857b] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="member-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder={t.loginEmailPlaceholder}
                  className="w-full bg-[#0e0e12] border border-[rgba(231,183,101,0.22)] focus:border-[#e7b765] rounded-xl py-2.5 pl-10 pr-3.5 text-sm text-[#f6f2ea] placeholder-[#6f6960] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="text-xs font-medium text-[#fca5a5] bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-xl px-3.5 py-2.5"
              >
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="mt-1 w-full py-3 px-4 rounded-xl text-sm font-extrabold text-[#17130c] shadow-lg transition-all hover:brightness-110 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))',
              }}
            >
              <span>{t.loginSubmit}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </main>

      <footer className="relative z-10 text-center text-[0.7rem] text-[#8c857b]">
        {t.loginFooter}
      </footer>
    </div>
  );
};
