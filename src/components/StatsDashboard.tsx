'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  BarChart3,
  ChevronDown,
  ChevronUp,
  Database,
  Download,
  MousePointerClick,
} from 'lucide-react';
import { TopBar } from '@/components/TopBar';
import { SiteFooter } from '@/components/SiteFooter';
import { useLanguage } from '@/components/LanguageProvider';
import { UI_TRANSLATIONS } from '@/data/ui-translations';
import type {
  LinkClickSummary,
  QuestionStat,
  Questionnaire,
  SubmissionRecord,
  TrackedLinkKey,
} from '@/types/questionnaire';

interface StatsDashboardProps {
  mode: 'supabase' | 'preview';
  initialSlug?: string;
  questionnaires: Questionnaire[];
  submissions: SubmissionRecord[];
  linkClicks?: LinkClickSummary[];
}

const TRACKED_LINKS_META: Array<{
  key: TrackedLinkKey;
  category: 'resource' | 'share';
  domainHint?: string;
}> = [
  { key: 'rts_article', category: 'resource', domainHint: 'rts.ch' },
  { key: 'ofcs_guide', category: 'resource', domainHint: 'bacs.admin.ch' },
  { key: 'upcge_site', category: 'resource', domainHint: 'upcge.ch' },
  { key: 'share_email', category: 'share' },
  { key: 'share_whatsapp', category: 'share' },
  { key: 'share_copy_link', category: 'share' },
];

export function StatsDashboard({
  mode,
  initialSlug,
  questionnaires,
  submissions,
  linkClicks = [],
}: StatsDashboardProps) {
  const { language } = useLanguage();
  const ui = UI_TRANSLATIONS[language];

  const [selectedSlug, setSelectedSlug] = useState(
    (initialSlug && questionnaires.some((q) => q.slug === initialSlug) && initialSlug) ||
      questionnaires[0]?.slug ||
      'securite-ia'
  );
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);

  const activeQuestionnaire = useMemo(
    () => questionnaires.find((q) => q.slug === selectedSlug) || questionnaires[0],
    [questionnaires, selectedSlug]
  );

  const filteredSubmissions = useMemo(
    () => submissions.filter((s) => s.questionnaireSlug === selectedSlug),
    [submissions, selectedSlug]
  );

  const totalCompletions = filteredSubmissions.length;
  const totalQuestions = activeQuestionnaire?.questions.length || 15;

  const avgScore = useMemo(() => {
    if (totalCompletions === 0) return 0;
    const sum = filteredSubmissions.reduce((acc, s) => acc + s.score, 0);
    return sum / totalCompletions;
  }, [filteredSubmissions, totalCompletions]);

  const avgPercent = Math.round((avgScore / Math.max(totalQuestions, 1)) * 100);

  const languageCounts = useMemo(() => {
    const counts: Record<string, number> = { fr: 0, en: 0, es: 0, it: 0 };
    for (const s of filteredSubmissions) {
      counts[s.language] = (counts[s.language] || 0) + 1;
    }
    return counts;
  }, [filteredSubmissions]);

  const questionStats: QuestionStat[] = useMemo(() => {
    if (!activeQuestionnaire) return [];
    return activeQuestionnaire.questions.map((q) => {
      let attempts = 0;
      let correctCount = 0;
      const dist: Record<string, number> = {};

      for (const sub of filteredSubmissions) {
        const match = sub.answers.find((a) => a.questionCode === q.code);
        if (match) {
          attempts += 1;
          if (match.isCorrect) correctCount += 1;
          dist[match.selected] = (dist[match.selected] || 0) + 1;
        }
      }

      const accuracyPercent = attempts > 0 ? Math.round((correctCount / attempts) * 100) : 0;
      const localized = q.translations[language] || q.translations.fr;
      return {
        code: q.code,
        orderIndex: q.orderIndex,
        theme: localized.theme,
        prompt: localized.prompt,
        correctOption: q.correctOption,
        attempts,
        correctCount,
        accuracyPercent,
        choiceDistribution: dist,
      };
    });
  }, [activeQuestionnaire, filteredSubmissions, language]);

  const needsReviewCodes = useMemo(() => {
    return new Set(
      questionStats
        .filter((s) => s.attempts > 0 && s.accuracyPercent < 75)
        .map((s) => s.code)
    );
  }, [questionStats]);

  const linkClickStats = useMemo(() => {
    const countMap = new Map<TrackedLinkKey, number>();
    for (const row of linkClicks) {
      if (row.questionnaireSlug === selectedSlug) {
        countMap.set(row.linkKey, (countMap.get(row.linkKey) || 0) + row.clickCount);
      }
    }
    const items = TRACKED_LINKS_META.map((item) => ({
      ...item,
      count: countMap.get(item.key) || 0,
    }));
    const maxCount = Math.max(...items.map((i) => i.count), 1);
    const totalCount = items.reduce((acc, i) => acc + i.count, 0);
    return { items, maxCount, totalCount };
  }, [linkClicks, selectedSlug]);

  const activeTitle =
    activeQuestionnaire?.translations[language]?.shortTitle ||
    activeQuestionnaire?.translations.fr.shortTitle ||
    ui.statsLink;

  const localeMap: Record<string, string> = {
    fr: 'fr-CH',
    en: 'en-GB',
    es: 'es-ES',
    it: 'it-CH',
  };
  const dateLocale = localeMap[language] || 'fr-CH';

  return (
    <div className="page-shell">
      <div className="ambient-orb ambient-orb--coral" aria-hidden="true" />
      <div className="ambient-orb ambient-orb--blue" aria-hidden="true" />

      <TopBar title={activeTitle} showLanguageSwitcher={true} />

      <main className="wide-main">
        {/* Top Bar */}
        <div className="admin-header-bar">
          <div>
            <div className="mode-badge" style={{ marginBottom: 10 }}>
              <Database size={13} aria-hidden="true" />
              <span>
                {mode === 'supabase' ? ui.statsModeSupabase : ui.statsModeLocal}
              </span>
            </div>
            <h1 className="question-h1" style={{ marginBottom: 6 }}>
              {ui.statsPageTitle}
            </h1>
            <p className="question-subtitle" style={{ marginBottom: 0, fontSize: '0.94rem' }}>
              {ui.statsPageSubtitle}
            </p>
          </div>

          <div className="actions-row" style={{ alignItems: 'center' }}>
            {questionnaires.length > 1 && (
              <select
                aria-label="Quiz"
                className="form-select"
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
              >
                {questionnaires.map((q) => (
                  <option key={q.slug} value={q.slug}>
                    {(q.translations[language] || q.translations.fr).shortTitle}
                  </option>
                ))}
              </select>
            )}

            <Link href={`/quizz/${selectedSlug}`} className="btn-secondary">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{ui.statsBackToQuiz}</span>
            </Link>

            <a
              href={`/api/stats/export?slug=${encodeURIComponent(selectedSlug)}`}
              className="btn-primary"
              id="stats-export-csv"
            >
              <Download size={15} aria-hidden="true" />
              <span>{ui.statsExportCsv}</span>
            </a>
          </div>
        </div>

        {/* 3 KPI Cards (Comments are strictly private and emailed to hello@milieme.ch) */}
        <section className="kpi-grid" aria-label="KPIs">
          <div className="kpi-card">
            <div className="kpi-card__label">{ui.statsKpiTotal}</div>
            <div className="kpi-card__value" id="kpi-total-submissions">
              {totalCompletions}
            </div>
            <div className="kpi-card__sub">{ui.statsKpiTotalSub}</div>
          </div>

          <div className="kpi-card">
            <div className="kpi-card__label">{ui.statsKpiAvg}</div>
            <div className="kpi-card__value">
              {totalCompletions > 0 ? `${avgScore.toFixed(1)} / ${totalQuestions}` : '—'}
            </div>
            <div className="kpi-card__sub">
              {totalCompletions > 0 ? ui.statsKpiAvgSub(avgPercent) : ui.statsKpiWaiting}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-card__label">{ui.statsKpiLanguages}</div>
            <div className="kpi-card__value" style={{ fontSize: '1.15rem', lineHeight: 1.5 }}>
              FR {languageCounts.fr} • EN {languageCounts.en}
              <br />
              ES {languageCounts.es} • IT {languageCounts.it}
            </div>
            <div className="kpi-card__sub">{ui.statsKpiLanguagesSub}</div>
          </div>
        </section>

        {/* Clicked Links & Shares */}
        <section className="admin-section" aria-labelledby="links-section-title">
          <h2 id="links-section-title" className="admin-section__title">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <MousePointerClick size={19} aria-hidden="true" />
              {ui.statsLinksTitle}
            </span>
            <span className="meta-chip" style={{ marginLeft: 'auto', fontSize: '0.82rem' }}>
              {ui.statsLinksClicksCount(linkClickStats.totalCount)}
            </span>
          </h2>
          <p className="admin-section__subtitle">{ui.statsLinksSub}</p>

          <div className="accuracy-list">
            {linkClickStats.items.map((item) => {
              const widthPct =
                item.count > 0 ? Math.max(6, Math.round((item.count / linkClickStats.maxCount) * 100)) : 0;
              return (
                <div key={item.key} className="accuracy-row">
                  <div className="accuracy-row__top">
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <span className="accuracy-code">
                        {item.category === 'resource'
                          ? ui.statsLinkCategoryResource
                          : ui.statsLinkCategoryShare}
                      </span>
                      <strong style={{ fontSize: '0.94rem' }}>{ui.statsLinkLabels[item.key]}</strong>
                      {item.domainHint && (
                        <span
                          style={{
                            marginLeft: 8,
                            fontSize: '0.8rem',
                            color: 'var(--text-muted)',
                          }}
                        >
                          ({item.domainHint})
                        </span>
                      )}
                    </div>

                    <strong style={{ fontSize: '0.95rem', whiteSpace: 'nowrap' }}>
                      {ui.statsLinksClicksCount(item.count)}
                    </strong>
                  </div>

                  <div className="accuracy-bar-track" aria-hidden="true">
                    <div
                      className="accuracy-bar-fill"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Per-Question Accuracy */}
        <section className="admin-section" aria-labelledby="accuracy-section-title">
          <h2 id="accuracy-section-title" className="admin-section__title">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <BarChart3 size={19} aria-hidden="true" />
              {ui.statsAccuracyTitle}
            </span>
          </h2>
          <p className="admin-section__subtitle">{ui.statsAccuracySub}</p>

          <div className="accuracy-list">
            {questionStats.map((stat) => {
              const isWatch = needsReviewCodes.has(stat.code);
              return (
                <div key={stat.code} className="accuracy-row">
                  <div className="accuracy-row__top">
                    <div style={{ flex: 1, minWidth: 220 }}>
                      <span className="accuracy-code">Q{stat.code}</span>
                      <strong style={{ fontSize: '0.94rem' }}>{stat.prompt}</strong>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {isWatch && (
                        <span
                          className="answer-status-pill answer-status-pill--wrong"
                          style={{ fontSize: '0.74rem' }}
                        >
                          <AlertCircle size={13} aria-hidden="true" />
                          <span>{ui.statsNeedsReview}</span>
                        </span>
                      )}
                      <strong style={{ fontSize: '0.95rem', whiteSpace: 'nowrap' }}>
                        {stat.attempts > 0
                          ? `${stat.accuracyPercent} % (${stat.correctCount}/${stat.attempts})`
                          : '—'}
                      </strong>
                    </div>
                  </div>

                  <div className="accuracy-bar-track" aria-hidden="true">
                    <div
                      className={`accuracy-bar-fill ${isWatch ? 'accuracy-bar-fill--watch' : ''}`}
                      style={{ width: `${stat.accuracyPercent}%` }}
                    />
                  </div>

                  {stat.attempts > 0 && (
                    <div
                      style={{
                        marginTop: 8,
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        display: 'flex',
                        gap: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span>
                        {ui.statsRightAnswer} : {stat.correctOption}
                      </span>
                      <span>
                        {ui.statsChoices} :{' '}
                        {Object.entries(stat.choiceDistribution)
                          .sort(([a], [b]) => a.localeCompare(b))
                          .map(([opt, count]) => `${opt} (${count})`)
                          .join(' · ')}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Anonymous Submissions Table (No comments column, no reset button) */}
        <section className="admin-section" aria-labelledby="table-section-title">
          <h2 id="table-section-title" className="admin-section__title">
            {ui.statsHistoryTitle(totalCompletions)}
          </h2>
          <p className="admin-section__subtitle">{ui.statsHistorySub}</p>

          <div className="table-scroll">
            <table className="results-table">
              <thead>
                <tr>
                  <th>{ui.statsColDate}</th>
                  <th>{ui.statsColLanguage}</th>
                  <th>{ui.statsColScore}</th>
                  <th>{ui.statsColDetail}</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map((sub) => {
                  const isOpen = expandedRowId === sub.id;
                  const pct = Math.round((sub.score / Math.max(sub.totalQuestions, 1)) * 100);
                  return (
                    <tr key={sub.id}>
                      <td style={{ whiteSpace: 'nowrap' }}>
                        {new Date(sub.completedAt).toLocaleString(dateLocale, {
                          dateStyle: 'short',
                          timeStyle: 'short',
                        })}
                      </td>
                      <td>{sub.language.toUpperCase()}</td>
                      <td>
                        <strong>
                          {sub.score}/{sub.totalQuestions}
                        </strong>{' '}
                        <span style={{ color: 'var(--text-muted)' }}>({pct} %)</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => setExpandedRowId(isOpen ? null : sub.id)}
                          aria-expanded={isOpen}
                        >
                          {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                          <span>{isOpen ? ui.statsHide : ui.statsShow}</span>
                        </button>
                        {isOpen && (
                          <div
                            style={{
                              marginTop: 8,
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: 6,
                              maxWidth: 420,
                            }}
                          >
                            {sub.answers.map((ans) => (
                              <span
                                key={ans.questionCode}
                                className="accuracy-code"
                                style={{
                                  borderColor: ans.isCorrect
                                    ? 'var(--status-success)'
                                    : 'var(--status-error)',
                                  color: ans.isCorrect
                                    ? 'var(--status-success)'
                                    : 'var(--status-error)',
                                }}
                              >
                                {ans.questionCode}: {ans.selected} {ans.isCorrect ? '✓' : '✕'}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
