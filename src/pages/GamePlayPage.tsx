import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Flag,
  History,
  RotateCcw,
  Save,
  Settings2,
  Trophy,
  WifiOff,
} from 'lucide-react';
import { CardGameTable, CARD_GAME_SLUGS } from '@/components/games/cards/CardGameTable';
import { CheckersBoard } from '@/components/games/CheckersBoard';
import { ChessBoard } from '@/components/games/ChessBoard';
import { ConnectFourBoard } from '@/components/games/ConnectFourBoard';
import { Game3DTable } from '@/components/games/Game3DTable';
import { DominoBoard } from '@/components/games/DominoBoard';
import { DotsAndBoxesBoard } from '@/components/games/DotsAndBoxesBoard';
import { GameRulesModal } from '@/components/games/GameRulesModal';
import { ReversiBoard } from '@/components/games/ReversiBoard';
import { TicTacToeBoard } from '@/components/games/TicTacToeBoard';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import {
  applyChessMove,
  createInitialChessState,
  pickAiChessMove,
  type ChessMove,
  type ChessState,
} from '@/games/chessEngine';
import {
  applyCheckersMove,
  createInitialCheckersState,
  pickAiCheckersMove,
  type CheckersMove,
  type CheckersState,
} from '@/games/checkersEngine';
import {
  applyConnectFourDrop,
  createConnectFourState,
  pickConnectFourAiMove,
  type ConnectFourState,
} from '@/games/connectFourEngine';
import { parseAiDifficulty } from '@/games/difficulty';
import {
  chooseAiDominoAction,
  createDominoMatch,
  drawFromBoneyard,
  passDominoTurn,
  playDominoTile,
  type DominoSide,
  type DominoState,
} from '@/games/dominoEngine';
import {
  applyDotsMove,
  createDotsAndBoxesState,
  pickDotsAiMove,
  type DotsAndBoxesState,
  type DotsMove,
} from '@/games/dotsAndBoxesEngine';
import {
  applyReversiMove,
  countReversiPieces,
  createInitialReversiState,
  pickReversiAiMove,
  type ReversiState,
} from '@/games/reversiEngine';
import {
  evaluateTicTacToe,
  pickBestTicTacToeMove,
  type TicTacToeMark,
} from '@/games/ticTacToeEngine';
import {
  clearOfflineMatch,
  getGameOfflineStats,
  loadOfflineMatch,
  recordOfflineMatchResult,
  saveOfflineMatch,
  type GameOfflineStats,
} from '@/offline/offlineStorage';
import { useApp } from '@/services/appContext';
import { GAMES_CATALOG, getTableTheme } from '@/services/demoData';

function formatTime(s: number): string {
  const safe = Math.max(0, s);
  const mins = Math.floor(safe / 60)
    .toString()
    .padStart(2, '0');
  const secs = (safe % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export function GamePlayPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, addCoins, addXp, notify, equippedTableThemeId } = useApp();

  const game = GAMES_CATALOG.find((g) => g.slug === slug) || GAMES_CATALOG[0];

  // A mesa 3D é o padrão do clube; temas comprados trocam só o acabamento
  // da visão do jogador deste aparelho. Os outros jogadores usam o tema deles.
  const tableTheme = getTableTheme(equippedTableThemeId);

  // Configuração escolhida na tela de opções do jogo (modo, jogadores e regras)
  const requestedMode: 'ai' | 'local' = searchParams.get('modo') === 'local' ? 'local' : 'ai';
  const rawRequestedPlayers = Number(searchParams.get('jogadores'));
  const requestedPlayers = Math.min(
    4,
    Math.max(
      1,
      Number.isFinite(rawRequestedPlayers) && rawRequestedPlayers >= 1 ? rawRequestedPlayers : 2
    )
  );
  const aiDifficulty = parseAiDifficulty(searchParams.get('nivel'));

  const setupValue = (id: string): string | null => {
    const option = game.setupOptions?.find((item) => item.id === id);
    const raw = searchParams.get(id);
    if (!option) return raw;
    return option.choices.some((choice) => choice.value === raw) ? raw : option.defaultValue;
  };

  const tttVariant: 'classic' | 'ultimate' =
    setupValue('variante') === 'super' ? 'ultimate' : 'classic';
  const dotsGridSize = Math.min(6, Math.max(3, Number(setupValue('grade')) || 4));
  const chessClockMode: '5+0' | '10+0' = setupValue('relogio') === '10+0' ? '10+0' : '5+0';
  const dominoTargetScore = Number(setupValue('meta')) === 100 ? 100 : 50;

  const [seconds, setSeconds] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const [stats, setStats] = useState<GameOfflineStats>(() => getGameOfflineStats(game.slug));
  const [resultModal, setResultModal] = useState<{
    open: boolean;
    title: string;
    summary: string;
  }>({ open: false, title: '', summary: '' });
  const [menuOpen, setMenuOpen] = useState(false);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [cardResetKey, setCardResetKey] = useState(0);

  // Modos definidos na preparação da partida (não mudam durante o jogo)
  const tttMode = requestedMode;
  const dotsMode = requestedMode;
  const chessMode = requestedMode;
  const checkersMode = requestedMode;
  const connectFourMode = requestedMode;
  const reversiMode = requestedMode;

  // Tic-Tac-Toe state
  const [tttBoard, setTttBoard] = useState<TicTacToeMark[]>(Array(9).fill(null));
  const [tttTurn, setTttTurn] = useState<'X' | 'O'>('X');
  const [boardResetKey, setBoardResetKey] = useState(0);

  // Dots & Boxes state
  const [dotsState, setDotsState] = useState<DotsAndBoxesState>(() =>
    createDotsAndBoxesState(dotsGridSize)
  );

  // Domino state
  const [dominoState, setDominoState] = useState<DominoState>(() =>
    createDominoMatch(requestedPlayers, dominoTargetScore)
  );

  // Chess state
  const [chessState, setChessState] = useState<ChessState>(() => createInitialChessState());
  const [chessTimers, setChessTimers] = useState(() => {
    const secs = chessClockMode === '5+0' ? 300 : 600;
    return { w: secs, b: secs };
  });

  // Checkers (Damas) state
  const [checkersState, setCheckersState] = useState<CheckersState>(() =>
    createInitialCheckersState()
  );

  // Ligar 4 state
  const [connectFourState, setConnectFourState] = useState<ConnectFourState>(() =>
    createConnectFourState()
  );

  // Reversi state
  const [reversiState, setReversiState] = useState<ReversiState>(() =>
    createInitialReversiState()
  );

  const aiTimeoutRef = useRef<number | null>(null);
  const recordedFinishRef = useRef(false);

  const tttEval = evaluateTicTacToe(tttBoard);

  const isMatchFinished =
    (game.slug === 'jogo-da-velha' && tttEval.winner !== null) ||
    (game.slug === 'pontos-e-quadrados' && dotsState.winner !== null) ||
    (game.slug === 'domino' && dominoState.winner !== null) ||
    (game.slug === 'xadrez' && chessState.winner !== null) ||
    (game.slug === 'damas' && checkersState.winner !== null) ||
    (game.slug === 'ligar-4' && connectFourState.winner !== null) ||
    (game.slug === 'reversi' && reversiState.winner !== null);

  // Load offline stats & check saved match on slug change
  useEffect(() => {
    setStats(getGameOfflineStats(game.slug));
    setSeconds(0);
    setHistory([]);
    recordedFinishRef.current = false;
    setRulesOpen(false);
    setCardResetKey((key) => key + 1);
    setResultModal({ open: false, title: '', summary: '' });

    const saved = loadOfflineMatch<Record<string, unknown>>(game.slug);
    if (saved) {
      if (game.slug === 'domino' && saved.state && 'seats' in saved.state) {
        setDominoState(saved.state as unknown as DominoState);
        setSeconds(saved.elapsedSeconds);
        notify('Partida offline retomada', 'Progresso local restaurado automaticamente.', 'info');
      } else if (game.slug === 'pontos-e-quadrados' && saved.state && 'hEdges' in saved.state) {
        setDotsState(saved.state as unknown as DotsAndBoxesState);
        setSeconds(saved.elapsedSeconds);
        notify('Partida offline retomada', 'Tabuleiro restaurado do armazenamento local.', 'info');
      } else if (game.slug === 'xadrez' && saved.state && 'board' in saved.state) {
        setChessState(saved.state as unknown as ChessState);
        setSeconds(saved.elapsedSeconds);
        notify('Partida offline retomada', 'Posição de xadrez restaurada.', 'info');
      } else if (game.slug === 'damas' && saved.state && 'board' in saved.state) {
        setCheckersState(saved.state as unknown as CheckersState);
        setSeconds(saved.elapsedSeconds);
        notify('Partida offline retomada', 'Tabuleiro de damas restaurado.', 'info');
      } else if (game.slug === 'ligar-4' && saved.state && 'winLine' in saved.state) {
        setConnectFourState(saved.state as unknown as ConnectFourState);
        setSeconds(saved.elapsedSeconds);
        notify('Partida offline retomada', 'Tabuleiro de Ligar 4 restaurado.', 'info');
      } else if (game.slug === 'reversi' && saved.state && 'passes' in saved.state) {
        setReversiState(saved.state as unknown as ReversiState);
        setSeconds(saved.elapsedSeconds);
        notify('Partida offline retomada', 'Tabuleiro de Reversi restaurado.', 'info');
      }
    }

    return () => {
      if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    };
  }, [game.slug, notify]);

  // Match timer + Chess clocks
  useEffect(() => {
    if (isMatchFinished) return;
    const id = window.setInterval(() => {
      setSeconds((s) => s + 1);
      if (game.slug === 'xadrez') {
        setChessTimers((prev) => {
          const nextVal = Math.max(0, prev[chessState.turn] - 1);
          return { ...prev, [chessState.turn]: nextVal };
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [game.slug, isMatchFinished, chessState.turn]);

  // Helper to conclude & record offline match
  const handleMatchConcluded = (
    outcome: 'win' | 'loss' | 'draw',
    title: string,
    summary: string
  ) => {
    if (recordedFinishRef.current) return;
    recordedFinishRef.current = true;
    clearOfflineMatch(game.slug);
    const updated = recordOfflineMatchResult(game.slug, outcome);
    setStats(updated);

    if (outcome === 'win') {
      addXp(60);
      addCoins(35, `Vitória em ${game.name}`);
    } else if (outcome === 'draw') {
      addXp(20);
    } else {
      addXp(10);
    }

    setResultModal({ open: true, title, summary });
  };

  // ---------------- TIC TAC TOE ----------------
  const resetTicTacToe = () => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    setTttBoard(Array(9).fill(null));
    setTttTurn('X');
    setBoardResetKey((key) => key + 1);
    setSeconds(0);
    setHistory([]);
    recordedFinishRef.current = false;
    setResultModal({ open: false, title: '', summary: '' });
  };

  const handleTttCell = (idx: number) => {
    if (tttBoard[idx] !== null || tttEval.winner !== null) return;
    if (tttMode === 'ai' && tttTurn === 'O') return;

    const next = [...tttBoard];
    next[idx] = tttTurn;
    setTttBoard(next);
    setHistory((prev) => [`${tttTurn} jogou na casa ${idx + 1}`, ...prev]);

    const res = evaluateTicTacToe(next);
    if (res.winner) {
      handleMatchConcluded(
        res.winner === 'X' ? 'win' : res.winner === 'DRAW' ? 'draw' : 'loss',
        res.winner === 'DRAW' ? 'Empate!' : res.winner === 'X' ? 'Vitória!' : 'Derrota',
        res.winner === 'X'
          ? 'Você venceu a partida e ganhou +60 XP e +35 moedas virtuais.'
          : 'Partida concluída e registrada nas suas estatísticas offline.'
      );
      return;
    }

    if (tttMode === 'local') {
      setTttTurn(tttTurn === 'X' ? 'O' : 'X');
      return;
    }

    setTttTurn('O');
    aiTimeoutRef.current = window.setTimeout(() => {
      const aiIdx = pickBestTicTacToeMove(next, 'O', aiDifficulty);
      if (aiIdx === -1) return;
      const afterAi = [...next];
      afterAi[aiIdx] = 'O';
      setTttBoard(afterAi);
      setHistory((prev) => [`IA (O) jogou na casa ${aiIdx + 1}`, ...prev]);
      const aiRes = evaluateTicTacToe(afterAi);
      if (aiRes.winner) {
        handleMatchConcluded(
          aiRes.winner === 'DRAW' ? 'draw' : 'loss',
          aiRes.winner === 'DRAW' ? 'Empate!' : 'Vitória da IA Starker',
          'Resultado salvo no histórico offline.'
        );
      } else {
        setTttTurn('X');
      }
    }, 240);
  };

  // ---------------- DOTS AND BOXES ----------------
  const resetDots = (gridSize = dotsState.gridSize) => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    setDotsState(createDotsAndBoxesState(gridSize));
    setSeconds(0);
    setHistory([]);
    clearOfflineMatch('pontos-e-quadrados');
    recordedFinishRef.current = false;
    setResultModal({ open: false, title: '', summary: '' });
  };

  useEffect(() => {
    if (game.slug !== 'pontos-e-quadrados') return;
    if (dotsState.winner !== null) {
      handleMatchConcluded(
        dotsState.winner === 1 ? 'win' : dotsState.winner === 'DRAW' ? 'draw' : 'loss',
        dotsState.winner === 1
          ? 'Você venceu em Pontos e Quadrados!'
          : dotsState.winner === 'DRAW'
            ? 'Empate estratégico!'
            : dotsMode === 'ai'
              ? 'Vitória da IA Starker'
              : 'Vitória do Jogador 2',
        `Placar final: Você ${dotsState.scores.p1} × ${dotsState.scores.p2} Rival.`
      );
      return;
    }

    if (dotsMode === 'ai' && dotsState.turn === 2) {
      aiTimeoutRef.current = window.setTimeout(() => {
        const move = pickDotsAiMove(dotsState, aiDifficulty);
        if (!move) return;
        const { nextState, capturedBoxes } = applyDotsMove(dotsState, move);
        setDotsState(nextState);
        setHistory((prev) => [
          `IA marcou ${move.orientation === 'h' ? 'horizontal' : 'vertical'}${
            capturedBoxes > 0 ? ` (+${capturedBoxes} quadrado)` : ''
          }`,
          ...prev,
        ]);
      }, 280);
    }
  }, [game.slug, dotsState, dotsMode]);

  const handleDotsMove = (move: DotsMove) => {
    const { nextState, capturedBoxes } = applyDotsMove(dotsState, move);
    if (nextState === dotsState) return;
    setDotsState(nextState);
    setHistory((prev) => [
      `P${dotsState.turn} fechou linha${capturedBoxes > 0 ? ` (+${capturedBoxes} quadrado!)` : ''}`,
      ...prev,
    ]);
  };

  // ---------------- DOMINO ----------------
  const resetDomino = (targetScore = dominoState.targetScore, keepPoints = false) => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    setDominoState(
      createDominoMatch(
        dominoState.seats.length,
        targetScore,
        keepPoints ? dominoState.seats.map((seat) => seat.points) : []
      )
    );
    setSeconds(0);
    setHistory([]);
    clearOfflineMatch('domino');
    recordedFinishRef.current = false;
    setResultModal({ open: false, title: '', summary: '' });
  };

  useEffect(() => {
    if (game.slug !== 'domino') return;
    if (dominoState.winner !== null) {
      const winnerSeat =
        dominoState.winner === 'DRAW' ? null : dominoState.seats[dominoState.winner];
      handleMatchConcluded(
        dominoState.winner === 0
          ? 'win'
          : dominoState.winner === 'DRAW'
            ? 'draw'
            : 'loss',
        dominoState.winner === 0
          ? 'Rodada vencida no Dominó!'
          : dominoState.winner === 'DRAW'
            ? 'Rodada empatada!'
            : `${winnerSeat?.name ?? 'IA'} venceu a rodada`,
        `${dominoState.reason} Placar acumulado: ${dominoState.seats
          .map((seat) => `${seat.name} ${seat.points}`)
          .join(' • ')}.`
      );
      return;
    }

    const aiSeatIndex = dominoState.turn;
    if (aiSeatIndex === 0) return;
    const aiName = dominoState.seats[aiSeatIndex]?.name ?? 'IA';

    aiTimeoutRef.current = window.setTimeout(() => {
      const action = chooseAiDominoAction(dominoState, aiSeatIndex, aiDifficulty);
      if (action.type === 'play') {
        const next = playDominoTile(dominoState, aiSeatIndex, action.tileId, action.side);
        if (next) {
          setDominoState(next);
          setHistory((prev) => [`${aiName} jogou pedra (${action.side})`, ...prev]);
        }
      } else if (action.type === 'draw') {
        setDominoState(drawFromBoneyard(dominoState, aiSeatIndex));
        setHistory((prev) => [`${aiName} comprou do monte`, ...prev]);
      } else {
        setDominoState(passDominoTurn(dominoState, aiSeatIndex));
        setHistory((prev) => [`${aiName} passou a vez`, ...prev]);
      }
    }, 420);
  }, [game.slug, dominoState]);

  // ---------------- CHESS ----------------
  const resetChess = (nextClock = chessClockMode) => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    const secs = nextClock === '5+0' ? 300 : 600;
    setChessTimers({ w: secs, b: secs });
    setChessState(createInitialChessState());
    setSeconds(0);
    setHistory([]);
    clearOfflineMatch('xadrez');
    recordedFinishRef.current = false;
    setResultModal({ open: false, title: '', summary: '' });
  };

  useEffect(() => {
    if (game.slug !== 'xadrez') return;
    if (chessState.winner !== null) {
      handleMatchConcluded(
        chessState.winner === 'w' ? 'win' : chessState.winner === 'DRAW' ? 'draw' : 'loss',
        chessState.winner === 'w'
          ? 'Xeque-mate! Vitória das Brancas'
          : chessState.winner === 'DRAW'
            ? 'Empate por afogamento'
            : 'Xeque-mate das Pretas',
        'Partida de xadrez concluída e registrada nas estatísticas locais.'
      );
      return;
    }

    if (chessMode === 'ai' && chessState.turn === 'b') {
      aiTimeoutRef.current = window.setTimeout(() => {
        const aiMove = pickAiChessMove(chessState, aiDifficulty);
        if (!aiMove) return;
        const next = applyChessMove(chessState, aiMove);
        setChessState(next);
        setHistory(next.moveHistory);
      }, 320);
    }
  }, [game.slug, chessState, chessMode]);

  const handleChessMove = (move: ChessMove) => {
    const next = applyChessMove(chessState, move);
    setChessState(next);
    setHistory(next.moveHistory);
  };

  // ---------------- CHECKERS (DAMAS) ----------------
  const resetCheckers = () => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    setCheckersState(createInitialCheckersState());
    setSeconds(0);
    setHistory([]);
    clearOfflineMatch('damas');
    recordedFinishRef.current = false;
    setResultModal({ open: false, title: '', summary: '' });
  };

  useEffect(() => {
    if (game.slug !== 'damas') return;
    if (checkersState.winner !== null) {
      handleMatchConcluded(
        checkersState.winner === 'ivory'
          ? 'win'
          : checkersState.winner === 'DRAW'
            ? 'draw'
            : 'loss',
        checkersState.winner === 'ivory'
          ? 'Vitória nas Damas!'
          : checkersState.winner === 'DRAW'
            ? 'Empate nas Damas'
            : 'IA venceu nas Damas',
        'Partida concluída e registrada nas estatísticas offline.'
      );
      return;
    }

    if (checkersMode === 'ai' && checkersState.turn === 'dark') {
      aiTimeoutRef.current = window.setTimeout(() => {
        const move = pickAiCheckersMove(checkersState, aiDifficulty);
        if (!move) return;
        const next = applyCheckersMove(checkersState, move);
        setCheckersState(next);
        setHistory(next.moveHistory);
      }, 360);
    }
  }, [game.slug, checkersState, checkersMode]);

  const handleCheckersMove = (move: CheckersMove) => {
    const next = applyCheckersMove(checkersState, move);
    setCheckersState(next);
    setHistory(next.moveHistory);
  };

  // ---------------- LIGAR 4 ----------------
  const resetConnectFour = () => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    setConnectFourState(createConnectFourState());
    setSeconds(0);
    setHistory([]);
    clearOfflineMatch('ligar-4');
    recordedFinishRef.current = false;
    setResultModal({ open: false, title: '', summary: '' });
  };

  useEffect(() => {
    if (game.slug !== 'ligar-4') return;

    if (connectFourState.winner !== null) {
      handleMatchConcluded(
        connectFourState.winner === 1
          ? 'win'
          : connectFourState.winner === 'DRAW'
            ? 'draw'
            : 'loss',
        connectFourState.winner === 1
          ? 'Quatro em linha! Vitória sua'
          : connectFourState.winner === 'DRAW'
            ? 'Empate no Ligar 4'
            : 'A IA fechou quatro em linha',
        'Partida concluída e registrada nas estatísticas offline.'
      );
      return;
    }

    if (connectFourMode === 'ai' && connectFourState.turn === 2) {
      aiTimeoutRef.current = window.setTimeout(() => {
        const col = pickConnectFourAiMove(connectFourState, aiDifficulty);
        if (col === null) return;
        const next = applyConnectFourDrop(connectFourState, col);
        setConnectFourState(next);
        setHistory(next.moveHistory);
      }, 340);
    }
  }, [game.slug, connectFourState, connectFourMode]);

  const handleConnectFourDrop = (col: number) => {
    const next = applyConnectFourDrop(connectFourState, col);
    if (next === connectFourState) return;
    setConnectFourState(next);
    setHistory(next.moveHistory);
  };

  // ---------------- REVERSI ----------------
  const resetReversi = () => {
    if (aiTimeoutRef.current) window.clearTimeout(aiTimeoutRef.current);
    setReversiState(createInitialReversiState());
    setSeconds(0);
    setHistory([]);
    clearOfflineMatch('reversi');
    recordedFinishRef.current = false;
    setResultModal({ open: false, title: '', summary: '' });
  };

  useEffect(() => {
    if (game.slug !== 'reversi') return;

    if (reversiState.winner !== null) {
      const counts = countReversiPieces(reversiState.board);
      handleMatchConcluded(
        reversiState.winner === 1
          ? 'win'
          : reversiState.winner === 'DRAW'
            ? 'draw'
            : 'loss',
        reversiState.winner === 1
          ? 'Vitória no Reversi!'
          : reversiState.winner === 'DRAW'
            ? 'Empate no Reversi'
            : 'A IA venceu no Reversi',
        `Placar final: Escuro ${counts.p1} × ${counts.p2} Claro. Resultado salvo nas estatísticas offline.`
      );
      return;
    }

    if (reversiMode === 'ai' && reversiState.turn === 2) {
      aiTimeoutRef.current = window.setTimeout(() => {
        const move = pickReversiAiMove(reversiState, aiDifficulty);
        if (!move) return;
        const next = applyReversiMove(reversiState, move.row, move.col);
        setReversiState(next);
        setHistory(next.moveHistory);
      }, 420);
    }
  }, [game.slug, reversiState, reversiMode]);

  const handleReversiMove = (row: number, col: number) => {
    const next = applyReversiMove(reversiState, row, col);
    if (next === reversiState) return;
    setReversiState(next);
    setHistory(next.moveHistory);
  };

  const handleSaveOffline = () => {
    if (game.slug === 'domino')
      saveOfflineMatch('domino', `ai-${dominoState.seats.length}p`, seconds, dominoState);
    else if (game.slug === 'pontos-e-quadrados')
      saveOfflineMatch('pontos-e-quadrados', dotsMode, seconds, dotsState);
    else if (game.slug === 'xadrez') saveOfflineMatch('xadrez', chessMode, seconds, chessState);
    else if (game.slug === 'damas') saveOfflineMatch('damas', checkersMode, seconds, checkersState);
    else if (game.slug === 'ligar-4')
      saveOfflineMatch('ligar-4', connectFourMode, seconds, connectFourState);
    else if (game.slug === 'reversi')
      saveOfflineMatch('reversi', reversiMode, seconds, reversiState);
    notify('Progresso salvo localmente', 'Você poderá retomar esta partida mesmo sem internet.', 'success');
  };

  const renderScoreBanner = () => {
    if (game.slug === 'pontos-e-quadrados') {
      const playerTurn = dotsState.turn === 1 && dotsState.winner === null;
      const rivalName = dotsMode === 'ai' ? 'IA Starker' : 'Jogador 2';
      const rivalTurn = dotsState.turn === 2 && dotsState.winner === null;
      return (
        <div className="mx-auto grid w-full max-w-[min(calc(100vw-8px),calc(100dvh-8.5rem),820px)] grid-cols-2 gap-2">
          <div
            className={`flex min-w-0 items-center gap-2 rounded-xl border px-2 py-1.5 transition-colors sm:px-2.5 ${
              playerTurn
                ? 'border-[#D4A94F]/70 bg-[#D4A94F]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <Avatar name={user.name} size="sm" online premiumFrame />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-white">{user.name}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                {playerTurn ? (
                  <span className="font-semibold text-[#F5D37A]">Sua vez</span>
                ) : (
                  'Você'
                )}
              </p>
            </div>
            <span
              className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg border font-display text-base font-extrabold tabular-nums ${
                playerTurn
                  ? 'border-[#D4A94F]/60 bg-[#D4A94F]/15 text-[#F5D37A]'
                  : 'border-[#A9B4C7]/15 bg-[#0F2A5A]/70 text-white'
              }`}
            >
              {dotsState.scores.p1}
            </span>
          </div>
          <div
            className={`flex min-w-0 items-center justify-end gap-2 rounded-xl border px-2 py-1.5 text-right transition-colors sm:px-2.5 ${
              rivalTurn
                ? 'border-[#38BDF8]/60 bg-[#38BDF8]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <span
              className={`flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg border font-display text-base font-extrabold tabular-nums ${
                rivalTurn
                  ? 'border-[#38BDF8]/60 bg-[#38BDF8]/15 text-[#38BDF8]'
                  : 'border-[#A9B4C7]/15 bg-[#0F2A5A]/70 text-white'
              }`}
            >
              {dotsState.scores.p2}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-white">{rivalName}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                {rivalTurn ? (
                  <span className="font-semibold text-[#38BDF8]">
                    {dotsMode === 'ai' ? 'Vez da IA' : 'Vez do rival'}
                  </span>
                ) : (
                  'Rival'
                )}
              </p>
            </div>
            <Avatar
              name={rivalName}
              size="sm"
              online={rivalTurn}
              colorSeed="from-[#0F2A5A] to-[#081331]"
            />
          </div>
        </div>
      );
    }

    if (game.slug === 'domino') {
      return (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-2.5 py-2 sm:gap-3 sm:p-3.5">
          <div className="flex items-center gap-2.5">
            <Avatar name={user.name} size="sm" online premiumFrame />
            <div>
              <p className="text-xs font-bold text-white">{user.name}</p>
              <p className="text-[11px] text-[#F5D37A]">
                Pontos: {dominoState.seats[0]?.points ?? 0}
              </p>
            </div>
          </div>
          <Badge variant={dominoState.turn === 0 ? 'gold' : 'navy'}>
            {dominoState.turn === 0
              ? 'Sua vez'
              : `Vez de ${dominoState.seats[dominoState.turn]?.name ?? 'IA'}...`}
          </Badge>
          <div className="flex flex-wrap gap-3 text-right">
            {dominoState.seats.slice(1).map((seat) => (
              <div key={seat.id}>
                <p className="text-xs font-bold text-white">{seat.name}</p>
                <p className="text-[11px] text-[#A9B4C7]">Pontos: {seat.points}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (game.slug === 'damas') {
      const rivalName = checkersMode === 'ai' ? 'IA Starker' : 'Jogador 2';
      return (
        <div className="grid grid-cols-2 gap-2">
          <div
            className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-2 transition-colors ${
              checkersState.turn === 'ivory'
                ? 'border-[#D4A94F]/60 bg-[#D4A94F]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <Avatar name={user.name} size="sm" online premiumFrame />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold text-white">{user.name}</p>
              <p className="text-[10px] text-[#A9B4C7]">Marfim</p>
            </div>
          </div>
          <div
            className={`flex min-w-0 items-center justify-end gap-2 rounded-xl border px-2.5 py-2 text-right transition-colors ${
              checkersState.turn === 'dark'
                ? 'border-[#D4A94F]/60 bg-[#D4A94F]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold text-white">{rivalName}</p>
              <p className="text-[10px] text-[#A9B4C7]">Preto</p>
            </div>
            <Avatar
              name={rivalName}
              size="sm"
              colorSeed="from-[#0F2A5A] to-[#081331]"
            />
          </div>
        </div>
      );
    }

    if (game.slug === 'xadrez') {
      const rivalName = chessMode === 'ai' ? 'IA Starker' : 'Jogador 2';
      return (
        <div className="grid grid-cols-2 gap-2">
          <div
            className={`flex min-w-0 items-center gap-2 rounded-xl border px-2.5 py-2 transition-colors ${
              chessState.turn === 'w'
                ? 'border-[#D4A94F]/60 bg-[#D4A94F]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <Avatar name={user.name} size="sm" online premiumFrame />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold text-white">{user.name}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                Brancas ·{' '}
                <span
                  className={`font-display text-xs font-extrabold tabular-nums ${
                    chessState.turn === 'w' ? 'text-[#F5D37A]' : 'text-[#A9B4C7]'
                  }`}
                >
                  {formatTime(chessTimers.w)}
                </span>
              </p>
            </div>
          </div>
          <div
            className={`flex min-w-0 items-center justify-end gap-2 rounded-xl border px-2.5 py-2 text-right transition-colors ${
              chessState.turn === 'b'
                ? 'border-[#D4A94F]/60 bg-[#D4A94F]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold text-white">{rivalName}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                Pretas ·{' '}
                <span
                  className={`font-display text-xs font-extrabold tabular-nums ${
                    chessState.turn === 'b' ? 'text-[#F5D37A]' : 'text-[#A9B4C7]'
                  }`}
                >
                  {formatTime(chessTimers.b)}
                </span>
              </p>
            </div>
            <Avatar
              name={rivalName}
              size="sm"
              colorSeed="from-[#0F2A5A] to-[#081331]"
            />
          </div>
        </div>
      );
    }

    if (game.slug === 'ligar-4') {
      const playerTurn = connectFourState.turn === 1 && connectFourState.winner === null;
      const rivalTurn = connectFourState.turn === 2 && connectFourState.winner === null;
      const rivalName = connectFourMode === 'ai' ? 'IA Starker' : 'Jogador 2';
      return (
        <div className="mx-auto grid w-full max-w-[min(calc(100vw-8px),calc(100dvh-8.5rem),820px)] grid-cols-2 gap-2">
          <div
            className={`flex min-w-0 items-center gap-2 rounded-xl border px-2 py-1.5 transition-colors sm:px-2.5 ${
              playerTurn
                ? 'border-[#D4A94F]/70 bg-[#D4A94F]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <Avatar name={user.name} size="sm" online premiumFrame />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-white">{user.name}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                {playerTurn ? (
                  <span className="font-semibold text-[#F5D37A]">Sua vez</span>
                ) : (
                  'Você · Dourado'
                )}
              </p>
            </div>
            <span className="h-5 w-5 shrink-0 rounded-full border border-[#FBF0B9] bg-gradient-to-br from-[#F5D37A] via-[#D4A94F] to-[#A97C25]" />
          </div>
          <div
            className={`flex min-w-0 items-center justify-end gap-2 rounded-xl border px-2 py-1.5 text-right transition-colors sm:px-2.5 ${
              rivalTurn
                ? 'border-[#38BDF8]/70 bg-[#38BDF8]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-white">{rivalName}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                {rivalTurn ? (
                  <span className="font-semibold text-[#38BDF8]">
                    {connectFourMode === 'ai' ? 'Vez da IA' : 'Vez do rival'}
                  </span>
                ) : (
                  'Azul'
                )}
              </p>
            </div>
            <span className="h-5 w-5 shrink-0 rounded-full border border-[#BAE6FD] bg-gradient-to-br from-[#7DD3FC] via-[#38BDF8] to-[#0369A1]" />
            <Avatar
              name={rivalName}
              size="sm"
              colorSeed="from-[#0F2A5A] to-[#081331]"
            />
          </div>
        </div>
      );
    }

    if (game.slug === 'reversi') {
      const counts = countReversiPieces(reversiState.board);
      const playerTurn = reversiState.turn === 1 && reversiState.winner === null;
      const rivalTurn = reversiState.turn === 2 && reversiState.winner === null;
      const rivalName = reversiMode === 'ai' ? 'IA Starker' : 'Jogador 2';
      return (
        <div className="mx-auto grid w-full max-w-[min(calc(100vw-8px),calc(100dvh-8.5rem),820px)] grid-cols-2 gap-2">
          <div
            className={`flex min-w-0 items-center gap-2 rounded-xl border px-2 py-1.5 transition-colors sm:px-2.5 ${
              playerTurn
                ? 'border-[#D4A94F]/70 bg-[#D4A94F]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <Avatar name={user.name} size="sm" online premiumFrame />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-white">{user.name}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                {playerTurn ? (
                  <span className="font-semibold text-[#F5D37A]">Sua vez · Escuro</span>
                ) : (
                  'Escuro'
                )}
              </p>
            </div>
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4A94F]/50 bg-[#D4A94F]/10 px-1.5 font-display text-base font-extrabold tabular-nums text-[#F5D37A]">
              {counts.p1}
            </span>
          </div>
          <div
            className={`flex min-w-0 items-center justify-end gap-2 rounded-xl border px-2 py-1.5 text-right transition-colors sm:px-2.5 ${
              rivalTurn
                ? 'border-[#38BDF8]/70 bg-[#38BDF8]/10'
                : 'border-[#A9B4C7]/15 bg-[#0A183D]/70'
            }`}
          >
            <span className="flex h-8 min-w-8 shrink-0 items-center justify-center rounded-lg border border-[#A9B4C7]/40 bg-[#0F2A5A]/70 px-1.5 font-display text-base font-extrabold tabular-nums text-white">
              {counts.p2}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11px] font-bold text-white">{rivalName}</p>
              <p className="text-[10px] text-[#A9B4C7]">
                {rivalTurn ? (
                  <span className="font-semibold text-[#38BDF8]">
                    {reversiMode === 'ai' ? 'Vez da IA · Claro' : 'Vez do rival · Claro'}
                  </span>
                ) : (
                  'Claro'
                )}
              </p>
            </div>
            <Avatar
              name={rivalName}
              size="sm"
              colorSeed="from-[#0F2A5A] to-[#081331]"
            />
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D]/70 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Avatar name={user.name} size="sm" online premiumFrame />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-white">{user.name} (X)</p>
            <p className="text-[10px] text-[#A9B4C7]">
              {tttTurn === 'X' ? 'Sua vez' : 'Aguardando'}
            </p>
          </div>
        </div>
        <div className="flex min-w-0 items-center gap-2 text-right">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-white">
              {tttMode === 'ai' ? 'IA Starker' : 'Jogador 2'} (O)
            </p>
            <p className="text-[10px] text-[#A9B4C7]">
              {tttTurn === 'O' ? 'Vez do rival' : 'Rival'}
            </p>
          </div>
          <Avatar
            name={tttMode === 'ai' ? 'IA Starker' : 'Jogador 2'}
            size="sm"
            colorSeed="from-[#0F2A5A] to-[#081331]"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-dvh w-full flex-col bg-[#050D24] text-white overflow-hidden select-none">
      {/* HUD Top Bar — Estilo Jogo Mobile Nativo */}
      <header className="flex h-12 sm:h-16 shrink-0 items-center justify-between border-b border-[#A9B4C7]/15 bg-[#081331]/95 px-2 sm:px-6 backdrop-blur-md z-20">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setExitConfirmOpen(true)}
            className="flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/80 px-2.5 text-xs font-semibold text-white transition hover:border-[#D4A94F] hover:bg-[#0F2A5A] sm:px-3"
            title="Sair do jogo"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Sair</span>
          </button>

          <div className="flex items-center gap-2">
            <h1 className="font-display text-sm sm:text-base font-extrabold text-white whitespace-nowrap">
              {game.name}
            </h1>
            <span className="hidden min-[390px]:inline-flex">
              <Badge variant="gold" icon={<WifiOff className="h-3 w-3" />}>
                Offline
              </Badge>
            </span>
            <span className="hidden md:inline-flex">
              <Badge variant="gold">Mesa 3D</Badge>
            </span>
          </div>
        </div>

        {/* Center HUD: Cronômetro */}
        <div className="flex items-center gap-2">
          <Badge variant="navy" icon={<Clock className="h-3.5 w-3.5" />}>
            {formatTime(seconds)}
          </Badge>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {!['jogo-da-velha', ...CARD_GAME_SLUGS].includes(game.slug) ? (
            <button
              type="button"
              onClick={handleSaveOffline}
              title="Salvar partida localmente"
              className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/80 text-[#F5D37A] transition hover:border-[#D4A94F] sm:flex"
            >
              <Save className="h-5 w-5" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => setRulesOpen(true)}
            title="Ver regras do jogo"
            aria-label="Ver regras do jogo"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/80 text-[#F5D37A] transition hover:border-[#D4A94F]"
          >
            <BookOpen className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            title="Menu e Opções da partida"
            className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#A9B4C7]/20 bg-[#0F2A5A]/80 px-3 text-xs font-semibold text-white transition hover:border-[#D4A94F]"
          >
            <Settings2 className="h-5 w-5 text-[#F5D37A]" />
            <span className="hidden sm:inline">Opções</span>
          </button>
        </div>
      </header>

      {/* Main Arena — Ocupa 100% da tela útil sem rolagem */}
      <main className="flex-1 min-h-0 w-full overflow-hidden p-0 sm:p-3 flex flex-col items-center justify-center max-w-none sm:max-w-6xl mx-auto">
        {/* Score Banner HUD (apenas para jogos que precisam dele, Domino tem mesa completa nativa) */}
        {!['domino', ...CARD_GAME_SLUGS].includes(game.slug) ? (
          <div className="w-full mb-1 shrink-0 px-1.5 sm:px-0 sm:mb-3">
            {renderScoreBanner()}
          </div>
        ) : null}

        {/* Game Board Real Estate */}
        <div className="w-full flex-1 min-h-0 flex flex-col items-center justify-center overflow-hidden">
          <Game3DTable variant={tableTheme.variant}>
          {game.slug === 'jogo-da-velha' ? (
            <TicTacToeBoard
              key={boardResetKey}
              board={tttBoard}
              mode={tttMode}
              variant={tttVariant}
              difficulty={aiDifficulty}
              theme="3d"
              onCellClick={handleTttCell}
            />
          ) : game.slug === 'pontos-e-quadrados' ? (
            <DotsAndBoxesBoard
              state={dotsState}
              onMove={handleDotsMove}
              theme="3d"
            />
          ) : game.slug === 'domino' ? (
            <DominoBoard
              state={dominoState}
              onPlayTile={(tileId, side: DominoSide) => {
                const next = playDominoTile(dominoState, 0, tileId, side);
                if (next) {
                  setDominoState(next);
                  setHistory((prev) => [`Você jogou pedra (${side})`, ...prev]);
                }
              }}
              onDraw={() => {
                setDominoState(drawFromBoneyard(dominoState, 0));
                setHistory((prev) => ['Você comprou do monte', ...prev]);
              }}
              onPass={() => {
                setDominoState(passDominoTurn(dominoState, 0));
                setHistory((prev) => ['Você passou a vez', ...prev]);
              }}
            />
          ) : game.slug === 'damas' ? (
            <CheckersBoard
              state={checkersState}
              mode={checkersMode}
              onMove={handleCheckersMove}
            />
          ) : game.slug === 'xadrez' ? (
            <ChessBoard
              state={chessState}
              mode={chessMode}
              theme="3d"
              onMove={handleChessMove}
            />
          ) : game.slug === 'ligar-4' ? (
            <ConnectFourBoard
              state={connectFourState}
              mode={connectFourMode}
              onDrop={handleConnectFourDrop}
            />
          ) : game.slug === 'reversi' ? (
            <ReversiBoard
              state={reversiState}
              mode={reversiMode}
              onMove={handleReversiMove}
            />
          ) : CARD_GAME_SLUGS.includes(game.slug) ? (
            <CardGameTable
              key={`${game.slug}-${cardResetKey}`}
              slug={game.slug}
              difficulty={aiDifficulty}
              mode={requestedMode}
            />
          ) : (
            <div className="mx-auto max-w-md rounded-2xl border border-[#D4A94F]/30 bg-[#0A183D]/80 p-6 text-center sm:p-8">
              <Trophy className="mx-auto h-10 w-10 text-[#D4A94F]" />
              <h2 className="mt-3 font-display text-lg font-bold text-white">
                {game.name} — Em desenvolvimento
              </h2>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#A9B4C7]">
                Vários jogos já estão jogáveis em tela cheia. Enquanto este título é preparado,
                confira as regras e volte ao catálogo para ver o status de cada jogo.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<BookOpen className="h-4 w-4" />}
                  onClick={() => setRulesOpen(true)}
                >
                  Ver regras
                </Button>
                <Button variant="ghost" size="sm" onClick={() => navigate('/jogos')}>
                  Voltar ao catálogo
                </Button>
              </div>
            </div>
          )}
          </Game3DTable>
        </div>
      </main>

      {/* Modal de Menu e Opções da Partida */}
      <Modal
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        title={`Opções — ${game.name}`}
        subtitle="Estatísticas, histórico e controles"
        footer={
          <Button variant="secondary" onClick={() => setMenuOpen(false)}>
            Voltar à Partida
          </Button>
        }
      >
        <div className="space-y-4">
          {/* Estatísticas */}
          <div>
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider mb-2">
              Suas Estatísticas Offline
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-2.5">
                <p className="font-display text-lg font-extrabold text-[#F5D37A]">{stats.wins}</p>
                <p className="text-[10px] text-[#A9B4C7]">Vitórias</p>
              </div>
              <div className="rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-2.5">
                <p className="font-display text-lg font-extrabold text-white">{stats.played}</p>
                <p className="text-[10px] text-[#A9B4C7]">Partidas</p>
              </div>
              <div className="rounded-xl border border-[#A9B4C7]/15 bg-[#0A183D] p-2.5">
                <p className="font-display text-lg font-extrabold text-[#A9B4C7]">{stats.draws}</p>
                <p className="text-[10px] text-[#A9B4C7]">Empates</p>
              </div>
            </div>
          </div>

          {/* Ações da Partida */}
          <div className="space-y-2 pt-2 border-t border-[#A9B4C7]/15">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider">
              Ações
            </h3>
            <div className="flex flex-col gap-2">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<BookOpen className="h-4 w-4" />}
                onClick={() => {
                  setMenuOpen(false);
                  setRulesOpen(true);
                }}
              >
                Ver regras do jogo
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={() => {
                  setMenuOpen(false);
                  if (CARD_GAME_SLUGS.includes(game.slug)) setCardResetKey((key) => key + 1);
                  else if (game.slug === 'jogo-da-velha') resetTicTacToe();
                  else if (game.slug === 'pontos-e-quadrados') resetDots();
                  else if (game.slug === 'domino') resetDomino();
                  else if (game.slug === 'xadrez') resetChess();
                  else if (game.slug === 'damas') resetCheckers();
                  else if (game.slug === 'ligar-4') resetConnectFour();
                  else if (game.slug === 'reversi') resetReversi();
                }}
              >
                Reiniciar esta partida
              </Button>
              {!['jogo-da-velha', ...CARD_GAME_SLUGS].includes(game.slug) ? (
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<Save className="h-4 w-4" />}
                  onClick={() => {
                    handleSaveOffline();
                    setMenuOpen(false);
                  }}
                >
                  Salvar progresso offline
                </Button>
              ) : null}
              <Button
                variant="danger"
                size="sm"
                leftIcon={<Flag className="h-4 w-4" />}
                onClick={() => {
                  setMenuOpen(false);
                  notify('Denúncia demonstrativa', 'Incidente registrado no histórico.', 'info');
                }}
              >
                Denunciar mesa / conduta
              </Button>
            </div>
          </div>

          {/* Histórico de lances */}
          <div className="pt-2 border-t border-[#A9B4C7]/15">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <History className="h-3.5 w-3.5 text-[#F5D37A]" />
              Histórico de Lances ({history.length})
            </h3>
            {history.length === 0 ? (
              <p className="text-xs text-[#A9B4C7]">Nenhum movimento registrado ainda.</p>
            ) : (
              <ul className="max-h-40 space-y-1.5 overflow-y-auto text-xs pr-1">
                {history.map((entry, idx) => (
                  <li
                    key={`${entry}-${idx}`}
                    className="rounded-lg border border-[#A9B4C7]/15 bg-[#0A183D] px-2.5 py-1.5 text-[#A9B4C7]"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Modal>

      {/* Regras do jogo */}
      <GameRulesModal
        slug={game.slug}
        open={rulesOpen}
        onClose={() => setRulesOpen(false)}
      />

      {/* Modal de Confirmação de Saída */}
      <Modal
        open={exitConfirmOpen}
        onClose={() => setExitConfirmOpen(false)}
        title="Deseja sair da mesa?"
        subtitle={game.name}
        footer={
          <>
            <Button variant="ghost" onClick={() => setExitConfirmOpen(false)}>
              Continuar Jogando
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setExitConfirmOpen(false);
                navigate('/jogos');
              }}
            >
              Sair sem salvar
            </Button>
            <Button
              variant="premium"
              onClick={() => {
                handleSaveOffline();
                setExitConfirmOpen(false);
                navigate('/jogos');
              }}
            >
              Salvar e Sair
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-[#A9B4C7]">
          Você pode salvar sua partida localmente agora mesmo para continuar de onde parou quando quiser, inclusive sem conexão de internet.
        </p>
      </Modal>

      {/* Match Result Modal */}
      <Modal
        open={resultModal.open}
        onClose={() => setResultModal((prev) => ({ ...prev, open: false }))}
        title={resultModal.title}
        subtitle={`Duração: ${formatTime(seconds)}`}
        footer={
          <>
            <Button variant="ghost" onClick={() => navigate('/jogos')}>
              Voltar ao catálogo
            </Button>
            <Button
              variant="premium"
              onClick={() => {
                if (CARD_GAME_SLUGS.includes(game.slug)) setCardResetKey((key) => key + 1);
                else if (game.slug === 'jogo-da-velha') resetTicTacToe();
                else if (game.slug === 'pontos-e-quadrados') resetDots();
                else if (game.slug === 'domino') resetDomino(dominoState.targetScore, true);
                else if (game.slug === 'xadrez') resetChess();
                else if (game.slug === 'damas') resetCheckers();
                else if (game.slug === 'ligar-4') resetConnectFour();
                else if (game.slug === 'reversi') resetReversi();
              }}
            >
              {game.slug === 'domino' ? 'Próxima rodada' : 'Jogar novamente'}
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-[#A9B4C7]">{resultModal.summary}</p>
      </Modal>
    </div>
  );
}
