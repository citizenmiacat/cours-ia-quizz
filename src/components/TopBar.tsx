'use client';

import Link from 'next/link';
import { Eye, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import { useLanguage } from '@/components/LanguageProvider';
import { LANGUAGE_NAMES, UI_TRANSLATIONS } from '@/data/ui-translations';
import type { Language, ThemeMode } from '@/types/questionnaire';

function FriendlyRobotHeadIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="12" y1="3" x2="12" y2="6" />
      <circle cx="12" cy="2.5" r="1.2" fill="currentColor" stroke="none" />
      <rect x="4" y="6" width="16" height="13" rx="4" />
      <line x1="2" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <circle cx="9.2" cy="11.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="11.5" r="1.3" fill="currentColor" stroke="none" />
      <path d="M9.4 15.2c.8.85 1.65 1.25 2.6 1.25s1.8-.4 2.6-1.25" />
    </svg>
  );
}

interface TopBarProps {
  title?: string;
  progressPercent?: number;
  showLanguageSwitcher?: boolean;
}

const LANGUAGES: Language[] = ['fr', 'en', 'es', 'it'];

export function TopBar({
  title,
  progressPercent = 0,
  showLanguageSwitcher = true,
}: TopBarProps) {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const ui = UI_TRANSLATIONS[language];

  const themeOptions: { mode: ThemeMode; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { mode: 'light', label: ui.themeLight, shortLabel: ui.themeShortLight, icon: <Sun size={14} aria-hidden="true" /> },
    { mode: 'dark', label: ui.themeDark, shortLabel: ui.themeShortDark, icon: <Moon size={14} aria-hidden="true" /> },
    {
      mode: 'high-contrast',
      label: ui.themeHighContrast,
      shortLabel: ui.themeShortHC,
      icon: <Eye size={14} aria-hidden="true" />,
    },
  ];

  return (
    <>
      <div className="top-progress-track" aria-hidden="true">
        <div
          className="top-progress-fill"
          style={{ width: `${Math.min(100, Math.max(0, progressPercent))}%` }}
        />
      </div>

      <header className="top-header">
        <div className="top-header__inner">
          <Link href="/" className="brand-mark" id="brand-home-link">
            <span className="brand-mark__dot" aria-hidden="true">
              <FriendlyRobotHeadIcon />
            </span>
            <span>{title || ui.brandName}</span>
          </Link>

          <div className="top-controls">
            {showLanguageSwitcher && (
              <div className="segmented-pill" role="group" aria-label={ui.languageLabel}>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    id={`lang-switch-${lang}`}
                    onClick={() => setLanguage(lang)}
                    aria-pressed={language === lang}
                    title={LANGUAGE_NAMES[lang].native}
                    className={`segmented-pill__btn ${
                      language === lang ? 'segmented-pill__btn--active' : ''
                    }`}
                  >
                    {LANGUAGE_NAMES[lang].code}
                  </button>
                ))}
              </div>
            )}

            <div className="segmented-pill" role="group" aria-label="Theme">
              {themeOptions.map((item) => (
                <button
                  key={item.mode}
                  type="button"
                  id={`theme-switch-${item.mode}`}
                  onClick={() => setTheme(item.mode)}
                  aria-pressed={theme === item.mode}
                  title={item.label}
                  className={`segmented-pill__btn ${
                    theme === item.mode ? 'segmented-pill__btn--active' : ''
                  }`}
                >
                  {item.icon}
                  <span className="hide-on-mobile">{item.shortLabel}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
