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
import { createTimeoutResult, scoreAnswerLocally } from './utils/localScorer';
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
  const [lastGain, setLastGain] = useState<number | null>(null);
  const [lastRarity, setLastRarity] = useState<RarityKey | null>(null);
  const [boostKey, setBoostKey] = useState(0);
  const [muted, setMuted] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);

  // Refs for standard setInterval timer & safe timeout access
  const timerIntervalRef = useRef<number | null>(null);
  const questionsRef = useRef<QuestionItem[]>(questions);
  const questionIndexRef = useRef<number>(questionIndex);
  const mutedRef = useRef<boolean>(muted);
  const submittingRef = useRef<boolean>(false);

  useEffect(() => {
    questionsRef.current = questions;
  }, [questions]);

  useEffect(() => {
    questionIndexRef.current = questionIndex;
  }, [questionIndex]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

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

    const missResult = createTimeoutResult();
    setScoreResult(missResult);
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
    (timedOut = false, overrideAnswer?: string) => {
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

      const result = scoreAnswerLocally(activeQuestion, finalAnswer);
      const capturedTime = Math.max(0, timeRemaining);

      setScoreResult(result);
      setLastGain(result.altitudeGain);
      setLastRarity(result.rarity);
      setBoostKey((k) => k + 1);
      setTotalScore((prev) => prev + result.points);
      setAltitude((prev) => prev + result.altitudeGain);
      setRounds((prev) => [
        ...prev,
        {
          question: activeQuestion,
          answer: finalAnswer,
          timeRemaining: capturedTime,
          result,
        },
      ]);

      setPhase('ROUND_RESULT');
      playRaritySound(result.rarity, muted);
      submittingRef.current = false;
    },
    [answer, clearTimer, handleTimeout, muted, questionIndex, questions, timeRemaining]
  );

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

  const startNewGame = useCallback(() => {
    clearTimer();
    submittingRef.current = false;

    // Feature the Christmas jumper prompt on a player's very first run, then pick unseen questions each replay
    const isFirstEver = stats.gamesPlayed === 0;
    const chosen = selectGameQuestions(
      stats.seenQuestionIds,
      TOTAL_QUESTIONS,
      isFirstEver ? 'jumper-motif' : undefined
    );

    const updatedStats = recordSeenQuestions(stats, chosen);
    setStats(updatedStats);

    setQuestions(chosen);
    setQuestionIndex(0);
    setRounds([]);
    setTotalScore(0);
    setAltitude(0);
    setAnswer('');
    setScoreResult(null);
    setLastGain(null);
    setLastRarity(null);
    setBoostKey(0);
    setIsNewBest(false);
    setTimeRemaining(QUESTION_SECONDS);
    setPhase('PLAYING');
    playLaunchSound(muted);
  }, [clearTimer, muted, stats]);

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
    setTimeRemaining(QUESTION_SECONDS);
    setPhase('PLAYING');
  }, [altitude, muted, questionIndex, rounds, stats.bestScore, totalScore]);

  const activeQuestion = questions[questionIndex];

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Persistent full-screen animated sky + embedded SVG snowy village + Santa sleigh */}
      <SantaSkyCanvas
        altitude={altitude}
        phase={phase}
        lastGain={lastGain}
        lastRarity={lastRarity}
        boostKey={boostKey}
      />

      {/* Krillion-style vertical altitude rail during play & summary (desktop only) */}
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
          onStart={startNewGame}
        />
      )}

      {(phase === 'PLAYING' || phase === 'ROUND_RESULT') && activeQuestion && (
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
          onNextQuestion={handleNextQuestion}
          scoreResult={scoreResult}
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
          onExitToTitle={() => {
            clearTimer();
            setPhase('TITLE');
          }}
        />
      )}

      {phase === 'SUMMARY' && (
        <SummaryScreen
          rounds={rounds}
          totalScore={totalScore}
          altitude={altitude}
          stats={stats}
          isNewBest={isNewBest}
          onPlayAgain={startNewGame}
          onReturnTitle={() => setPhase('TITLE')}
        />
      )}
    </div>
  );
}
