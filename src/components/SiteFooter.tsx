'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';
import { UI_TRANSLATIONS } from '@/data/ui-translations';

export function SiteFooter() {
  const { language } = useLanguage();
  const ui = UI_TRANSLATIONS[language];

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <span>{ui.footerNote}</span>
        <nav className="site-footer__links" aria-label="Footer navigation">
          <Link href="/quizz/catalogue">{ui.directoryTitle}</Link>
          <Link href="/quizz/statistiques">{ui.statsLink}</Link>
        </nav>
      </div>
    </footer>
  );
}
