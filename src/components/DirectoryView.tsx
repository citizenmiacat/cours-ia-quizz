'use client';

import Link from 'next/link';
import { ArrowRight, Clock, HelpCircle, Sparkles } from 'lucide-react';
import { TopBar } from '@/components/TopBar';
import { SiteFooter } from '@/components/SiteFooter';
import { useLanguage } from '@/components/LanguageProvider';
import { UI_TRANSLATIONS } from '@/data/ui-translations';
import type { Questionnaire } from '@/types/questionnaire';

interface DirectoryViewProps {
  questionnaires: Questionnaire[];
}

export function DirectoryView({ questionnaires }: DirectoryViewProps) {
  const { language } = useLanguage();
  const ui = UI_TRANSLATIONS[language];

  return (
    <div className="page-shell">
      <div className="ambient-orb ambient-orb--coral" aria-hidden="true" />
      <div className="ambient-orb ambient-orb--blue" aria-hidden="true" />

      <TopBar />

      <main className="wide-main">
        <div className="eyebrow-badge">
          <Sparkles size={14} aria-hidden="true" />
          <span>cours-ia.milieme.ch/quizz</span>
        </div>

        <h1 className="question-h1">{ui.directoryTitle}</h1>
        <p className="question-subtitle">{ui.directorySubtitle}</p>

        <div className="directory-grid">
          {questionnaires.map((q) => {
            const meta = q.translations[language] || q.translations.fr;
            return (
              <article key={q.slug} className="directory-card">
                <div>
                  <div className="meta-strip" style={{ marginBottom: 14 }}>
                    <span className="meta-chip">
                      <HelpCircle size={14} aria-hidden="true" />
                      {ui.questionsCount(q.questions.length)}
                    </span>
                    <span className="meta-chip">
                      <Clock size={14} aria-hidden="true" />
                      {ui.minutesEstimate(meta.estimatedMinutes)}
                    </span>
                  </div>
                  <h2>{meta.title}</h2>
                  <p>{meta.subtitle}</p>
                </div>

                <Link href={`/quizz/${q.slug}`} className="btn-primary">
                  <span>{ui.openQuestionnaire}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
