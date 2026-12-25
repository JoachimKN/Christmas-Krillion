import { useCallback, useEffect, useRef, useState } from 'react';
import { AltitudeMeter } from './components/AltitudeMeter';
import { GameScreen } from './components/GameScreen';
import { SantaSkyCanvas } from './components/SantaSkyCanvas';
import { SummaryScreen } from './components/SummaryScreen';
import { TitleScreen } from './components/TitleScreen';
import {
  QUESTION_SECONDS,
  selectGameQuestions,
  TOTAL_QUESTIONS,
} from './data/christmasQuestions';
import type {
  GamePhase,
  QuestionItem,
  RarityKey,
  RoundRecord,
  ScoreResponse,
  StoredGameStats,
} from './types/game';
import { playLaunchSound, playRaritySound, playSummaryFanfare, playTick } from './utils/sound';
import {
  loadGameStats,
  recordCompletedGame,
  recordSeenQuestions,
} from './utils/storage';

export default function App() {
  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [stats, setStats] = useState<StoredGameStats>(() => loadGameStats());
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [rounds, setRounds] = useState<RoundRecord[]>([]);
  const [totalScore, setTotalScore] = useState(0);
  const [altitude, setAltitude] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(QUESTION_SECONDS);
  const [answer, setAnswer] = useState('');
  const [scoreResult, setScoreResult] = useState<ScoreResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastGain, setLastGain] = useState<number | null>(null);
  const [lastRarity, setLastRarity] = useState<RarityKey | null>(null);
  const [boostKey, setBoostKey] = useState(0);
  const [muted, setMuted] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);
  const [loadingFreshQuestions, setLoadingFreshQuestions] = useState(false);

  // Refs for setInterval timer & fresh question deck
  const timerIntervalRef = useRef<number | null>(null);
  const questionsRef = useRef<QuestionItem[]>(questions);
  const questionIndexRef = useRef<number>(questionIndex);
  const mutedRef = useRef<boolean>(muted);
  const submittingRef = useRef<boolean>(false);
  const pendingSubmissionRef = useRef<{ answer: string; timedOut: boolean } | null>(null);
  const prefetchedDeckRef = useRef<QuestionItem[] | null>(null);
  const prefetchingRef = useRef<boolean>(false);

  useEffect(() => {
    questionsRef.current = questions;
  }, [questions]);

  useEffect(() => {
    questionIndexRef.current = questionIndex;
  }, [questionIndex]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const prefetchFreshQuestions = useCallback(async (seenPrompts: string[]) => {
    if (prefetchingRef.current) return;
    prefetchingRef.current = true;
    try {
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seen: seenPrompts }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as { questions?: QuestionItem[] };
      if (Array.isArray(data.questions) && data.questions.length === TOTAL_QUESTIONS) {
        prefetchedDeckRef.current = data.questions.map((q) => ({
          ...q,
          placeholder: 'Type your rarest valid answer...',
        }));
      }
    } catch {
      // Silently fall back to curated unseen question bank
    } finally {
      prefetchingRef.current = false;
    }
  }, []);

  // Clear any active countdown interval immediately
  const clearTimer = useCallback(() => {
    if (timerIntervalRef.current !== null) {
      window.clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
  }, []);

  const handleTimeout = useCallback(() => {
    if (submittingRef.current) return;
    const activeQuestion = questionsRef.current[questionIndexRef.current];
    if (!activeQuestion) return;

    clearTimer();
    submittingRef.current = true;

    const missResult: ScoreResponse = {
      valid: false,
      rarity: 'MISS',
      rarityLabel: 'Miss',
      points: 0,
      altitudeGain: 0,
      popularityNote: 'Time ran out before takeoff.',
      reason: 'The 20-second sleigh bell rang before you locked in an answer.',
      commonExample: '',
      trillionExample: '',
      sources: [],
      timedOut: true,
    };

    setScoreResult(missResult);
    setErrorMessage(null);
    setLastGain(0);
    setLastRarity('MISS');
    setBoostKey((k) => k + 1);
    setRounds((prev) => [
      ...prev,
      {
        question: activeQuestion,
        answer: '',
        timeRemaining: 0,
        result: missResult,
      },
    ]);
    setPhase('ROUND_RESULT');
    playRaritySound('MISS', mutedRef.current);
    submittingRef.current = false;
  }, [clearTimer]);

  const submitAnswer = useCallback(
    async (timedOut = false, overrideAnswer?: string) => {
      if (timedOut) {
        handleTimeout();
        return;
      }
      if (submittingRef.current) return;
      const activeQuestion = questions[questionIndex];
      if (!activeQuestion) return;

      const finalAnswer = (overrideAnswer ?? answer).trim();
      if (!finalAnswer) return;

      clearTimer();
      submittingRef.current = true;
      pendingSubmissionRef.current = { answer: finalAnswer, timedOut: false };
      setPhase('SCORING');
      setErrorMessage(null);
      setScoreResult(null);

      try {
        const res = await fetch('/api/score-answer', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            question: activeQuestion.prompt,
            category: activeQuestion.category,
            hint: activeQuestion.hint ?? '',
            answer: finalAnswer,
            timedOut: false,
          }),
        });

        const data = (await res.json()) as ScoreResponse & { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Could not judge your answer.');
        }

        const capturedTime = Math.max(0, timeRemaining);
        setScoreResult(data);
        setLastGain(data.altitudeGain);
        setLastRarity(data.rarity);
        setBoostKey((k) => k + 1);

        const nextScore = totalScore + data.points;
        const nextAltitude = altitude + data.altitudeGain;
        setTotalScore(nextScore);
        setAltitude(nextAltitude);
        setRounds((prev) => [
          ...prev,
          {
            question: activeQuestion,
            answer: finalAnswer,
            timeRemaining: capturedTime,
            result: data,
          },
        ]);

        setPhase('ROUND_RESULT');
        playRaritySound(data.rarity, muted);
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Unable to score your answer right now. Please try again.'
        );
      } finally {
        submittingRef.current = false;
      }
    },
    [answer, altitude, clearTimer, handleTimeout, muted, questionIndex, questions, timeRemaining, totalScore]
  );

  const handleRetryScore = useCallback(() => {
    const pending = pendingSubmissionRef.current;
    if (!pending) return;
    submitAnswer(pending.timedOut, pending.answer);
  }, [submitAnswer]);

  // Standard 20-second setInterval countdown: ticks visibly every second from 20 down to 0
  useEffect(() => {
    if (phase !== 'PLAYING') {
      clearTimer();
      return;
    }

    clearTimer();
    setTimeRemaining(QUESTION_SECONDS);

    let secondsLeft = QUESTION_SECONDS;
    timerIntervalRef.current = window.setInterval(() => {
      secondsLeft -= 1;

      if (secondsLeft <= 0) {
        setTimeRemaining(0);
        clearTimer();
        handleTimeout();
        return;
      }

      setTimeRemaining(secondsLeft);
      if (secondsLeft <= 5) {
        playTick(mutedRef.current, secondsLeft <= 3);
      }
    }, 1000);

    return () => {
      clearTimer();
    };
  }, [phase, questionIndex, clearTimer, handleTimeout]);

  const startNewGame = useCallback(
    async (preferFresh = false) => {
      let chosen: QuestionItem[] | null = null;

      if (preferFresh && prefetchedDeckRef.current) {
        chosen = prefetchedDeckRef.current;
        prefetchedDeckRef.current = null;
      } else if (preferFresh) {
        setLoadingFreshQuestions(true);
        try {
          const res = await fetch('/api/questions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ seen: stats.seenPrompts }),
          });
          if (res.ok) {
            const data = (await res.json()) as { questions?: QuestionItem[] };
            if (Array.isArray(data.questions) && data.questions.length === TOTAL_QUESTIONS) {
              chosen = data.questions.map((q) => ({
                ...q,
                placeholder: 'Type your rarest valid answer...',
              }));
            }
          }
        } catch {
          // Fall back to curated unseen pool below
        } finally {
          setLoadingFreshQuestions(false);
        }
      }

      if (!chosen) {
        // Feature the Christmas jumper example on a player's very first run!
        const isFirstEver = stats.gamesPlayed === 0;
        chosen = selectGameQuestions(
          stats.seenQuestionIds,
          TOTAL_QUESTIONS,
          isFirstEver ? 'jumper-motif' : undefined
        );
      }

      const updatedStats = recordSeenQuestions(stats, chosen);
      setStats(updatedStats);

      // Immediately prepare the next replay deck in the background
      prefetchFreshQuestions(updatedStats.seenPrompts);

      setQuestions(chosen);
      setQuestionIndex(0);
      setRounds([]);
      setTotalScore(0);
      setAltitude(0);
      setAnswer('');
      setScoreResult(null);
      setErrorMessage(null);
      setLastGain(null);
      setLastRarity(null);
      setBoostKey(0);
      setIsNewBest(false);
      setTimeRemaining(QUESTION_SECONDS);
      setPhase('PLAYING');
      playLaunchSound(muted);
    },
    [muted, prefetchFreshQuestions, stats]
  );

  const handleNextQuestion = useCallback(() => {
    if (questionIndex + 1 >= TOTAL_QUESTIONS) {
      const trillions = rounds.filter((r) => r.result.rarity === 'ONE_IN_A_TRILLION').length;
      const beatBest = totalScore > stats.bestScore;
      setIsNewBest(beatBest);
      setStats((prev) => recordCompletedGame(prev, totalScore, altitude, trillions));
      setPhase('SUMMARY');
      playSummaryFanfare(muted);
      return;
    }
    setQuestionIndex((idx) => idx + 1);
    setAnswer('');
    setScoreResult(null);
    setErrorMessage(null);
    setTimeRemaining(QUESTION_SECONDS);
    setPhase('PLAYING');
  }, [altitude, muted, questionIndex, rounds, stats.bestScore, totalScore]);

  const activeQuestion = questions[questionIndex];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Persistent full-screen animated sky + user's Christmas village + Santa sleigh */}
      <SantaSkyCanvas
        altitude={altitude}
        phase={phase}
        lastGain={lastGain}
        lastRarity={lastRarity}
        boostKey={boostKey}
      />

      {/* Krillion-style vertical altitude rail during play & summary (desktop only, fixed position) */}
      {phase !== 'TITLE' && (
        <AltitudeMeter
          altitude={altitude}
          rounds={rounds}
          activeRoundIndex={questionIndex}
          variant="desktop"
        />
      )}

      {phase === 'TITLE' && (
        <TitleScreen
          stats={stats}
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
          onStart={() => startNewGame(false)}
        />
      )}

      {(phase === 'PLAYING' || phase === 'SCORING' || phase === 'ROUND_RESULT') && activeQuestion && (
        <GameScreen
          phase={phase}
          questionIndex={questionIndex}
          question={activeQuestion}
          totalScore={totalScore}
          altitude={altitude}
          rounds={rounds}
          timeRemaining={timeRemaining}
          answer={answer}
          onAnswerChange={setAnswer}
          onSubmitAnswer={submitAnswer}
          onRetryScore={handleRetryScore}
          onNextQuestion={handleNextQuestion}
          scoreResult={scoreResult}
          errorMessage={errorMessage}
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
          onExitToTitle={() => setPhase('TITLE')}
        />
      )}

      {phase === 'SUMMARY' && (
        <SummaryScreen
          rounds={rounds}
          totalScore={totalScore}
          altitude={altitude}
          stats={stats}
          isNewBest={isNewBest}
          onPlayAgain={() => startNewGame(true)}
          onReturnTitle={() => setPhase('TITLE')}
          loadingFreshQuestions={loadingFreshQuestions}
        />
      )}
    </div>
  );
}
