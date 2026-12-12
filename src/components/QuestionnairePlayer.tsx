'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  HelpCircle,
  Mail,
  MessageCircle,
  MessageSquarePlus,
  RotateCcw,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { TopBar } from '@/components/TopBar';
import { SiteFooter } from '@/components/SiteFooter';
import { useLanguage } from '@/components/LanguageProvider';
import { LANGUAGE_NAMES, UI_TRANSLATIONS } from '@/data/ui-translations';
import type { Language, Questionnaire, TrackedLinkKey } from '@/types/questionnaire';

interface QuestionnairePlayerProps {
  questionnaire: Questionnaire;
  publicBaseUrl: string;
}

type Stage = 'welcome' | 'question' | 'post-quiz' | 'results';

const LANGUAGES: Language[] = ['fr', 'en', 'es', 'it'];

export function QuestionnairePlayer({
  questionnaire,
  publicBaseUrl,
}: QuestionnairePlayerProps) {
  const { language, setLanguage } = useLanguage();
  const ui = UI_TRANSLATIONS[language];
  const meta = questionnaire.translations[language] || questionnaire.translations.fr;

  const [stage, setStage] = useState<Stage>('welcome');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Submission & comment state
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [submissionId, setSubmissionId] = useState<string | null>(null);
  const [commentToken, setCommentToken] = useState<string | null>(null);
  const hasSavedRef = useRef(false);

  const [commentText, setCommentText] = useState('');
  const [commentState, setCommentState] = useState<'idle' | 'submitting' | 'saved' | 'error'>(
    'idle'
  );

  // Share panel state
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const explanationRef = useRef<HTMLDivElement | null>(null);

  const totalQuestions = questionnaire.questions.length;
  const currentQuestion = questionnaire.questions[currentIndex];
  const currentQuestionContent = currentQuestion
    ? currentQuestion.translations[language] || currentQuestion.translations.fr
    : null;
  const currentSelected = currentQuestion ? answers[currentQuestion.code] : undefined;
  const isAnswered = Boolean(currentSelected);
  const isCurrentCorrect =
    Boolean(currentQuestion) && currentSelected === currentQuestion.correctOption;

  // Progress bar percentage
  const progressPercent = useMemo(() => {
    if (stage === 'welcome') return 0;
    if (stage === 'post-quiz' || stage === 'results') return 100;
    const answeredCount = Object.keys(answers).length;
    return Math.round((answeredCount / Math.max(totalQuestions, 1)) * 100);
  }, [stage, answers, totalQuestions]);

  // Final score computation
  const score = useMemo(() => {
    return questionnaire.questions.reduce((acc, q) => {
      return acc + (answers[q.code] === q.correctOption ? 1 : 0);
    }, 0);
  }, [questionnaire.questions, answers]);

  const scorePercent = Math.round((score / Math.max(totalQuestions, 1)) * 100);

  const scoreBand = useMemo(() => {
    const sorted = [...meta.scoreBands].sort((a, b) => b.minPercent - a.minPercent);
    return sorted.find((band) => scorePercent >= band.minPercent) || sorted[sorted.length - 1];
  }, [meta.scoreBands, scorePercent]);

  // Direct link to share
  const shareUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location.origin) {
      return `${window.location.origin}/quizz/${questionnaire.slug}`;
    }
    return `${publicBaseUrl.replace(/\/$/, '')}/quizz/${questionnaire.slug}`;
  }, [publicBaseUrl, questionnaire.slug]);

  // Automatically save anonymous responses ONCE when completing the final question
  useEffect(() => {
    if ((stage !== 'post-quiz' && stage !== 'results') || hasSavedRef.current) return;
    hasSavedRef.current = true;
    setSaveState('saving');

    fetch('/api/submissions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        questionnaireSlug: questionnaire.slug,
        language,
        answers,
      }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('Save failed');
        const data = (await res.json()) as { id: string; commentToken: string };
        setSubmissionId(data.id);
        setCommentToken(data.commentToken);
        setSaveState('saved');
      })
      .catch(() => {
        setSaveState('error');
      });
  }, [stage, questionnaire.slug, language, answers]);

  const handleSelectOption = (optionKey: string) => {
    if (!currentQuestion || answers[currentQuestion.code]) {
      // Answer is locked once selected!
      return;
    }

    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.code]: optionKey,
    }));

    // Smoothly bring explanation into view on small screens
    window.setTimeout(() => {
      explanationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

  const handleNext = () => {
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStage('post-quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRedo = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSaveState('idle');
    setSubmissionId(null);
    setCommentToken(null);
    hasSavedRef.current = false;
    setCommentText('');
    setCommentState('idle');
    setShareOpen(false);
    setCopied(false);
    setStage('question');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed || !submissionId || !commentToken) return;

    setCommentState('submitting');
    try {
      const res = await fetch(`/api/submissions/${submissionId}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: commentToken,
          comment: trimmed,
          questionnaireSlug: questionnaire.slug,
          language,
          score,
          totalQuestions,
        }),
      });
      if (!res.ok) throw new Error('Comment save failed');
      setCommentState('saved');
    } catch {
      setCommentState('error');
    }
  };

  const trackLinkClick = (linkKey: TrackedLinkKey, linkUrl: string) => {
    try {
      const payload = JSON.stringify({
        questionnaireSlug: questionnaire.slug,
        linkKey,
        linkUrl,
        language,
      });
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([payload], { type: 'application/json' });
        if (navigator.sendBeacon('/api/link-clicks', blob)) {
          return;
        }
      }
      void fetch('/api/link-clicks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      });
    } catch {
      // Never block link navigation if analytics fails
    }
  };

  const handleCopyLink = async () => {
    trackLinkClick('share_copy_link', shareUrl);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      window.prompt(ui.shareCopyLink, shareUrl);
    }
  };

  const shareText = ui.shareMessageTemplate(meta.title, shareUrl);
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const emailHref = `mailto:?subject=${encodeURIComponent(
    ui.shareEmailSubject(meta.title)
  )}&body=${encodeURIComponent(shareText)}`;

  // Score wheel color progression: Red -> Orange -> Yellow -> Green
  const scoreDeg = Math.max(0, Math.min(360, (score / Math.max(totalQuestions, 1)) * 360));
  const ringStops: Array<{ deg: number; rgb: [number, number, number] }> = [
    { deg: 0, rgb: [220, 38, 38] }, // Red (#dc2626)
    { deg: 105, rgb: [249, 115, 22] }, // Orange (#f97316)
    { deg: 205, rgb: [234, 179, 8] }, // Yellow (#eab308)
    { deg: 300, rgb: [22, 163, 74] }, // Green (#16a34a)
    { deg: 360, rgb: [21, 128, 61] }, // Deep Green (#15803d)
  ];

  const getColorAtDeg = (deg: number): string => {
    for (let i = 0; i < ringStops.length - 1; i++) {
      const a = ringStops[i];
      const b = ringStops[i + 1];
      if (deg >= a.deg && deg <= b.deg) {
        const t = b.deg === a.deg ? 0 : (deg - a.deg) / (b.deg - a.deg);
        const r = Math.round(a.rgb[0] + (b.rgb[0] - a.rgb[0]) * t);
        const g = Math.round(a.rgb[1] + (b.rgb[1] - a.rgb[1]) * t);
        const bl = Math.round(a.rgb[2] + (b.rgb[2] - a.rgb[2]) * t);
        return `rgb(${r}, ${g}, ${bl})`;
      }
    }
    return 'rgb(22, 163, 74)';
  };

  const endCapColor = getColorAtDeg(scoreDeg);
  const scoreConicBackground = (() => {
    if (scoreDeg <= 0) return 'none';
    const activeStops = ringStops
      .filter((s) => s.deg < scoreDeg)
      .map((s) => `rgb(${s.rgb[0]}, ${s.rgb[1]}, ${s.rgb[2]}) ${s.deg}deg`);
    activeStops.push(`${endCapColor} ${scoreDeg.toFixed(2)}deg`);
    if (scoreDeg < 360) {
      activeStops.push(`transparent ${scoreDeg.toFixed(2)}deg 360deg`);
    }
    return `conic-gradient(from 0deg, ${activeStops.join(', ')})`;
  })();

  const endAngleRad = (scoreDeg * Math.PI) / 180;
  const endCapLeft = 56 + 46 * Math.sin(endAngleRad) - 5;
  const endCapTop = 56 - 46 * Math.cos(endAngleRad) - 5;

  return (
    <div className="page-shell">
      <div className="ambient-orb ambient-orb--coral" aria-hidden="true" />
      <div className="ambient-orb ambient-orb--blue" aria-hidden="true" />

      <TopBar title={meta.shortTitle} progressPercent={progressPercent} />

      <main className="quiz-main">
        {/* ======================== WELCOME SCREEN ======================== */}
        {stage === 'welcome' && (
          <section className="welcome-card" aria-labelledby="welcome-heading">
            <div className="eyebrow-badge">
              <Sparkles size={14} aria-hidden="true" />
              <span>{ui.welcomeEyebrow}</span>
            </div>

            <h1 id="welcome-heading" className="question-h1">
              {meta.title}
            </h1>
            <p className="question-subtitle">{meta.subtitle}</p>

            <div className="meta-strip">
              <span className="meta-chip">
                <HelpCircle size={15} aria-hidden="true" />
                {ui.questionsCount(totalQuestions)}
              </span>
              <span className="meta-chip">
                <Clock size={15} aria-hidden="true" />
                {ui.minutesEstimate(meta.estimatedMinutes)}
              </span>
              <span className="meta-chip">
                <ShieldCheck size={15} aria-hidden="true" />
                {ui.anonymousBadge}
              </span>
            </div>

            <div className="language-welcome-box">
              <div className="language-welcome-box__label">
                <Globe size={15} aria-hidden="true" />
                <span>{ui.languageLabel}</span>
              </div>
              <div className="language-grid">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    id={`welcome-lang-${lang}`}
                    onClick={() => setLanguage(lang)}
                    aria-pressed={language === lang}
                    className={`lang-option-btn ${
                      language === lang ? 'lang-option-btn--active' : ''
                    }`}
                  >
                    <span>{LANGUAGE_NAMES[lang].native}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="question-subtitle" style={{ fontSize: '0.94rem', marginBottom: 24 }}>
              {meta.introNote}
            </p>

            <button
              type="button"
              id="start-quiz-button"
              className="btn-primary"
              onClick={() => {
                setStage('question');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>{ui.startButton}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </section>
        )}

        {/* ======================== QUESTION SCREEN ======================== */}
        {stage === 'question' && currentQuestion && currentQuestionContent && (
          <article aria-labelledby="question-headline">
            <div className="question-header">
              <div className="eyebrow-badge">
                <span>
                  {ui.questionCounter(currentIndex + 1, totalQuestions)} •{' '}
                  {currentQuestionContent.theme}
                </span>
              </div>

              {currentQuestionContent.context && (
                <div className="question-context-tag">{currentQuestionContent.context}</div>
              )}

              <h1 id="question-headline" className="question-h1">
                {currentQuestionContent.prompt}
              </h1>
            </div>

            <div className="answers-stack" role="group" aria-labelledby="question-headline">
              {currentQuestionContent.options.map((option) => {
                const isSelected = currentSelected === option.key;
                const isRightOption = option.key === currentQuestion.correctOption;

                let cardClass = 'answer-card';
                if (isAnswered) {
                  if (isRightOption) {
                    cardClass += ' answer-card--correct';
                  } else if (isSelected && !isRightOption) {
                    cardClass += ' answer-card--wrong';
                  } else {
                    cardClass += ' answer-card--dimmed';
                  }
                }

                return (
                  <button
                    key={option.key}
                    type="button"
                    id={`answer-option-${option.key}`}
                    disabled={isAnswered}
                    onClick={() => handleSelectOption(option.key)}
                    className={cardClass}
                  >
                    <span className="answer-card__left">
                      <span className="answer-letter" aria-hidden="true">
                        {option.key}
                      </span>
                      <span>{option.label}</span>
                    </span>

                    {isAnswered && isRightOption && (
                      <span className="answer-status-pill answer-status-pill--correct">
                        <Check size={14} aria-hidden="true" />
                        <span>{ui.correctBadge}</span>
                      </span>
                    )}

                    {isAnswered && isSelected && !isRightOption && (
                      <span className="answer-status-pill answer-status-pill--wrong">
                        <X size={14} aria-hidden="true" />
                        <span>{ui.yourChoiceBadge}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Bottom Right-Answer & Explanation Panel */}
            {isAnswered && (
              <div
                ref={explanationRef}
                id="explanation-panel"
                role="region"
                aria-live="polite"
                className={`explanation-panel ${
                  isCurrentCorrect ? '' : 'explanation-panel--wrong'
                }`}
              >
                <h2
                  className={`explanation-panel__header ${
                    isCurrentCorrect
                      ? 'explanation-panel__header--correct'
                      : 'explanation-panel__header--wrong'
                  }`}
                >
                  {isCurrentCorrect ? (
                    <CheckCircle2 size={22} aria-hidden="true" />
                  ) : (
                    <XCircle size={22} aria-hidden="true" />
                  )}
                  <span>{isCurrentCorrect ? ui.correctHeading : ui.incorrectHeading}</span>
                </h2>

                {!isCurrentCorrect && (
                  <div className="explanation-panel__correct-summary">
                    {ui.rightAnswerPrefix}{' '}
                    <strong>
                      {currentQuestion.correctOption}){' '}
                      {
                        currentQuestionContent.options.find(
                          (o) => o.key === currentQuestion.correctOption
                        )?.label
                      }
                    </strong>
                  </div>
                )}

                <div className="explanation-panel__body">
                  {currentQuestionContent.explanationParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {currentQuestionContent.links && currentQuestionContent.links.length > 0 && (
                  <div className="explanation-links">
                    {currentQuestionContent.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="external-resource-link"
                        onClick={() => trackLinkClick('rts_article', link.url)}
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>{link.label}</span>
                      </a>
                    ))}
                  </div>
                )}

                <div className="explanation-panel__footer">
                  <button
                    type="button"
                    id="next-question-button"
                    className="btn-primary"
                    onClick={handleNext}
                  >
                    <span>
                      {currentIndex + 1 < totalQuestions
                        ? ui.nextQuestion
                        : ui.finishQuestionnaire}
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </article>
        )}

        {/* ======================== POST-QUIZ THANK YOU & REMINDERS ======================== */}
        {stage === 'post-quiz' && (
          <div className="results-stack">
            <section className="welcome-card" aria-labelledby="post-quiz-heading">
              <div className="eyebrow-badge">
                <Sparkles size={14} aria-hidden="true" />
                <span>{ui.postQuizEyebrow}</span>
              </div>

              <h1 id="post-quiz-heading" className="question-h1">
                {ui.postQuizTitle}
              </h1>
              <p className="question-subtitle" style={{ marginBottom: 18 }}>
                {ui.postQuizSubtitle}
              </p>

              {/* Anonymous save indicator */}
              {saveState === 'saving' && (
                <div className="save-status-pill save-status-pill--pending">
                  <Clock size={15} aria-hidden="true" />
                  <span>{ui.savingSubmission}</span>
                </div>
              )}
              {saveState === 'saved' && (
                <div className="save-status-pill" id="submission-saved-badge">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{ui.savedAnonymously}</span>
                </div>
              )}
              {saveState === 'error' && (
                <div className="alert-banner alert-banner--error">{ui.saveError}</div>
              )}
            </section>

            {/* Closing Reminder Card */}
            <section className="info-card" aria-labelledby="closing-reminder-heading">
              <h2 id="closing-reminder-heading" className="info-card__heading">
                <ShieldAlert size={20} aria-hidden="true" />
                <span>{meta.closingReminder.title}</span>
              </h2>
              <p>{meta.closingReminder.body}</p>
            </section>

            {/* OFCS Hacked Account Checklist */}
            <section className="info-card" aria-labelledby="ofcs-guide-heading">
              <h2 id="ofcs-guide-heading" className="info-card__heading">
                <AlertTriangle size={20} aria-hidden="true" />
                <span>{meta.ofcsGuide.title}</span>
              </h2>
              <p>{meta.ofcsGuide.intro}</p>
              <ol className="checklist-ol">
                {meta.ofcsGuide.steps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
              <a
                href={meta.ofcsGuide.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="external-resource-link"
                onClick={() => trackLinkClick('ofcs_guide', meta.ofcsGuide.linkUrl)}
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>{meta.ofcsGuide.linkLabel}</span>
              </a>
            </section>

            {/* UPCGe Course Announcement */}
            <section className="info-card" aria-labelledby="announcement-heading">
              <h2 id="announcement-heading" className="info-card__heading">
                <Calendar size={20} aria-hidden="true" />
                <span>{meta.announcement.title}</span>
              </h2>
              {meta.announcement.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <a
                href={meta.announcement.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="external-resource-link"
                onClick={() => trackLinkClick('upcge_site', meta.announcement.linkUrl)}
              >
                <ExternalLink size={15} aria-hidden="true" />
                <span>{meta.announcement.linkLabel}</span>
              </a>
            </section>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
              <button
                type="button"
                id="see-results-button"
                className="btn-primary"
                onClick={() => {
                  setStage('results');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <span>{ui.seeResults}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* ======================== RESULTS SCREEN (COMMENT -> YOUR SUMMARY) ======================== */}
        {stage === 'results' && (
          <div className="results-stack">
            {/* Optional Anonymous Comment / Question Box FIRST */}
            <section className="info-card" aria-labelledby="comment-heading">
              <h2 id="comment-heading" className="info-card__heading">
                <MessageSquarePlus size={20} aria-hidden="true" />
                <span>{ui.commentTitle}</span>
              </h2>
              <p>{ui.commentSubtitle}</p>

              {commentState === 'saved' ? (
                <div className="save-status-pill" id="comment-saved-badge">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{ui.commentSaved}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmitComment}>
                  <textarea
                    id="anonymous-comment-input"
                    className="comment-textarea"
                    placeholder={ui.commentPlaceholder}
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    maxLength={2000}
                    disabled={commentState === 'submitting' || saveState !== 'saved'}
                  />

                  {commentState === 'error' && (
                    <div className="alert-banner alert-banner--error">{ui.commentError}</div>
                  )}

                  <button
                    type="submit"
                    id="submit-comment-button"
                    className="btn-secondary"
                    disabled={
                      !commentText.trim() ||
                      commentState === 'submitting' ||
                      saveState !== 'saved'
                    }
                  >
                    <span>
                      {commentState === 'submitting' ? ui.commentSubmitting : ui.commentSubmit}
                    </span>
                  </button>
                </form>
              )}
            </section>

            {/* Your Summary Box AT THE END */}
            <section className="score-hero-card" aria-labelledby="results-score-heading">
              <div className="eyebrow-badge" style={{ marginBottom: 0 }}>
                <Sparkles size={14} aria-hidden="true" />
                <span>{ui.resultsTitle}</span>
              </div>

              <div className="score-hero-top">
                <div className="score-ring-wrap" aria-label={`${score} / ${totalQuestions}`}>
                  <div className="score-ring-track" aria-hidden="true" />
                  {scoreDeg > 0 && (
                    <>
                      <div
                        className="score-ring-arc"
                        aria-hidden="true"
                        style={{ background: scoreConicBackground }}
                      />
                      {scoreDeg < 360 && (
                        <>
                          <div
                            className="score-ring-cap"
                            aria-hidden="true"
                            style={{ left: 51, top: 5, backgroundColor: '#dc2626' }}
                          />
                          <div
                            className="score-ring-cap"
                            aria-hidden="true"
                            style={{
                              left: `${endCapLeft.toFixed(2)}px`,
                              top: `${endCapTop.toFixed(2)}px`,
                              backgroundColor: endCapColor,
                            }}
                          />
                        </>
                      )}
                    </>
                  )}
                  <div className="score-ring-value">
                    <strong>
                      {score}/{totalQuestions}
                    </strong>
                    <span>{scorePercent} %</span>
                  </div>
                </div>

                <div className="score-copy">
                  <h1 id="results-score-heading">{scoreBand.title}</h1>
                  <p>{scoreBand.message}</p>
                </div>
              </div>

              {/* End Actions: Redo, Share, Group Statistics */}
              <div className="actions-row">
                <button
                  type="button"
                  id="redo-quiz-button"
                  className="btn-secondary"
                  onClick={handleRedo}
                >
                  <RotateCcw size={16} aria-hidden="true" />
                  <span>{ui.redoButton}</span>
                </button>

                <button
                  type="button"
                  id="share-quiz-button"
                  className="btn-secondary"
                  aria-expanded={shareOpen}
                  onClick={() => setShareOpen((prev) => !prev)}
                >
                  <Share2 size={16} aria-hidden="true" />
                  <span>{ui.shareButton}</span>
                </button>

                <Link
                  href={`/quizz/statistiques?slug=${encodeURIComponent(questionnaire.slug)}`}
                  id="view-stats-link"
                  className="btn-primary"
                >
                  <BarChart3 size={16} aria-hidden="true" />
                  <span>{ui.viewStatsButton}</span>
                </Link>
              </div>

              {/* Share Options Drawer: E-mail, WhatsApp, Copy Link */}
              {shareOpen && (
                <div className="share-panel" id="share-options-panel">
                  <p className="share-panel__title">{ui.shareTitle}</p>
                  <div className="share-options-grid">
                    <a
                      href={emailHref}
                      className="btn-secondary"
                      id="share-email-link"
                      onClick={() => trackLinkClick('share_email', 'mailto:')}
                    >
                      <Mail size={16} aria-hidden="true" />
                      <span>{ui.shareEmail}</span>
                    </a>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      id="share-whatsapp-link"
                      onClick={() => trackLinkClick('share_whatsapp', 'https://wa.me/')}
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      <span>{ui.shareWhatsApp}</span>
                    </a>

                    <button
                      type="button"
                      id="share-copy-link-button"
                      className="btn-secondary"
                      onClick={handleCopyLink}
                    >
                      {copied ? (
                        <Check size={16} aria-hidden="true" />
                      ) : (
                        <Copy size={16} aria-hidden="true" />
                      )}
                      <span>{copied ? ui.shareCopied : ui.shareCopyLink}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Warm Thank You & Goodbye closing note right inside the summary box */}
              <div
                style={{
                  borderTop: 'var(--border-width) solid var(--border-subtle)',
                  paddingTop: 18,
                }}
              >
                <p
                  style={{
                    margin: '0 0 4px',
                    fontWeight: 700,
                    color: 'var(--text-primary)',
                    fontSize: '0.98rem',
                  }}
                >
                  {ui.closingGoodbyeTitle}
                </p>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {ui.closingGoodbyeBody}
                </p>
              </div>
            </section>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
