// Next, React
import { FC, useCallback, useEffect, useRef, useState } from "react";
import pkg from "../../../package.json";

// ❌ DO NOT EDIT ANYTHING ABOVE THIS LINE

export const HomeView: FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      {/* HEADER – fake Scrolly feed tabs */}
      <header className="flex items-center justify-center border-b border-white/10 py-3">
        <div className="flex items-center gap-2 rounded-full bg-white/5 px-2 py-1 text-[11px]">
          <button className="rounded-full bg-slate-900 px-3 py-1 font-semibold text-white">
            Feed
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Casino
          </button>
          <button className="rounded-full px-3 py-1 text-slate-400">
            Kids
          </button>
        </div>
      </header>

      {/* MAIN – central game area (phone frame) */}
      <main className="flex flex-1 items-center justify-center px-4 py-3">
        <div className="relative aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 shadow-[0_0_40px_rgba(56,189,248,0.35)]">
          {/* Fake “feed card” top bar inside the phone */}
          <div className="flex items-center justify-between px-3 py-2 text-[10px] text-slate-400">
            <span className="rounded-full bg-white/5 px-2 py-1 text-[9px] uppercase tracking-wide">
              Scrolly Game
            </span>
            <span className="text-[9px] opacity-70">#NoCodeJam</span>
          </div>

          {/* The game lives INSIDE this phone frame */}
          <div className="flex h-[calc(100%-26px)] flex-col items-center justify-start px-3 pb-3 pt-1">
            <GameSandbox />
          </div>
        </div>
      </main>

      {/* FOOTER – tiny version text */}
      <footer className="flex h-5 items-center justify-center border-t border-white/10 px-2 text-[9px] text-slate-500">
        <span>Scrolly · v{pkg.version}</span>
      </footer>
    </div>
  );
};

// ✅ THIS IS THE ONLY PART YOU EDIT FOR THE JAM
// Replace this entire GameSandbox component with the one AI generates.
// Keep the name `GameSandbox` and the `FC` type.

// GameSandbox component: Abyss Diver - Deep sea submarine game
const GameSandbox: FC = () => {
  type GameState =
    | "menu"
    | "tutorial"
    | "playing"
    | "paused"
    | "gameover"
    | "win"
    | "levelComplete"
    | "bossIntro";

  interface Bullet {
    id: number;
    x: number;
    y: number;
    isEnemy?: boolean;
    angle?: number;
  }

  interface Obstacle {
    id: number;
    x: number;
    y: number;
    type: "mine" | "jellyfish" | "shark" | "rock" | "anglerfish" | "eel";
    size: number;
    phase: number;
    hp: number;
  }

  interface Boss {
    x: number;
    y: number;
    hp: number;
    maxHp: number;
    phase: number;
    attackTimer: number;
    invulnerable: boolean;
    invulnerableTimer: number;
    type:
      | "kraken"
      | "leviathan"
      | "megalodon"
      | "siren"
      | "abyssKing"
      | "poseidon";
  }

  interface Collectible {
    id: number;
    x: number;
    y: number;
    type: "coin" | "oxygen" | "gem" | "chest" | "torpedo";
  }

  interface Particle {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    color: string;
    size: number;
  }

  interface Bubble {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    wobble: number;
  }

  interface Fish {
    id: number;
    x: number;
    y: number;
    speed: number;
    size: number;
    color: string;
    direction: number;
  }

  interface Seaweed {
    id: number;
    x: number;
    height: number;
    phase: number;
  }

  interface LightRay {
    id: number;
    x: number;
    width: number;
    opacity: number;
    speed: number;
  }

  const LEVELS = [
    {
      name: "Shallow Waters",
      depth: 300,
      boss: "kraken" as const,
      bossHpMultiplier: 1,
      story: "Begin your descent into the unknown...",
      bgFrom: "#0891b2",
      bgVia: "#0369a1",
      bgTo: "#1e3a5f",
      lightIntensity: 0.8,
    },
    {
      name: "Coral Caverns",
      depth: 350,
      boss: "megalodon" as const,
      bossHpMultiplier: 1.2,
      story: "Ancient predators lurk in the coral maze...",
      bgFrom: "#0d9488",
      bgVia: "#047857",
      bgTo: "#134e4a",
      lightIntensity: 0.6,
    },
    {
      name: "Twilight Zone",
      depth: 400,
      boss: "siren" as const,
      bossHpMultiplier: 1.5,
      story: "Where light fades and songs lure the lost...",
      bgFrom: "#1e40af",
      bgVia: "#312e81",
      bgTo: "#1e1b4b",
      lightIntensity: 0.3,
    },
    {
      name: "The Dark Deep",
      depth: 450,
      boss: "leviathan" as const,
      bossHpMultiplier: 1.8,
      story: "Colossal shadows move in the darkness...",
      bgFrom: "#312e81",
      bgVia: "#1e1b4b",
      bgTo: "#0c0a1d",
      lightIntensity: 0.15,
    },
    {
      name: "Abyssal Trench",
      depth: 500,
      boss: "abyssKing" as const,
      bossHpMultiplier: 2,
      story: "The ocean's darkest secret awaits...",
      bgFrom: "#1c1917",
      bgVia: "#0c0a09",
      bgTo: "#000000",
      lightIntensity: 0.05,
    },
    {
      name: "Poseidon's Realm",
      depth: 600,
      boss: "poseidon" as const,
      bossHpMultiplier: 2.5,
      story: "Face the god of the seas himself!",
      bgFrom: "#b45309",
      bgVia: "#0e7490",
      bgTo: "#0c0a09",
      lightIntensity: 0.4,
    },
  ];

  const BACKGROUND_MUSIC_PATH = "/background-music.mp3";

  const [gameState, setGameState] = useState<GameState>("menu");
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [level, setLevel] = useState(0);
  const [levelProgress, setLevelProgress] = useState(0);
  const [subY, setSubY] = useState(50);
  const [targetY, setTargetY] = useState(50);
  const [subTilt, setSubTilt] = useState(0);
  const [oxygen, setOxygen] = useState(100);
  const [torpedoes, setTorpedoes] = useState(5);
  const [bullets, setBullets] = useState<Bullet[]>([]);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [collectibles, setCollectibles] = useState<Collectible[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [fish, setFish] = useState<Fish[]>([]);
  const [seaweed, setSeaweed] = useState<Seaweed[]>([]);
  const [lightRays, setLightRays] = useState<LightRay[]>([]);
  const [boss, setBoss] = useState<Boss | null>(null);
  const [bossActive, setBossActive] = useState(false);
  const [combo, setCombo] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const [shake, setShake] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showShootHint, setShowShootHint] = useState(true);
  const [isGameOver, setIsGameOver] = useState(false);
  const [bossHitFlash, setBossHitFlash] = useState(false);
  const [damageNumbers, setDamageNumbers] = useState<
    { id: number; x: number; y: number; value: number }[]
  >([]);
  const [musicStarted, setMusicStarted] = useState(false);

  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const gameRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const gameSpeedRef = useRef(1);
  const lastTapRef = useRef(0);
  const subYRef = useRef(50);
  const targetYRef = useRef(50);

  // Initialize background music
  useEffect(() => {
    bgMusicRef.current = new Audio(BACKGROUND_MUSIC_PATH);
    bgMusicRef.current.loop = true;
    bgMusicRef.current.volume = 0.3;

    return () => {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current = null;
      }
    };
  }, []);

  // Keep refs in sync
  useEffect(() => {
    subYRef.current = subY;
  }, [subY]);

  useEffect(() => {
    targetYRef.current = targetY;
  }, [targetY]);

  // Initialize environment elements
  useEffect(() => {
    // Initialize seaweed
    const newSeaweed: Seaweed[] = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: 10 + i * 12,
      height: 30 + Math.random() * 40,
      phase: Math.random() * Math.PI * 2,
    }));
    setSeaweed(newSeaweed);

    // Initialize light rays
    const newRays: LightRay[] = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      width: 8 + Math.random() * 15,
      opacity: 0.03 + Math.random() * 0.05,
      speed: 0.02 + Math.random() * 0.03,
    }));
    setLightRays(newRays);
  }, []);

  // Start music on first user interaction
  const startMusic = useCallback(() => {
    if (!musicStarted && bgMusicRef.current) {
      bgMusicRef.current.play().catch(() => {});
      setMusicStarted(true);
    }
  }, [musicStarted]);

  const getAudioCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext ||
        (window as typeof window & { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext)();
    }
    return audioCtxRef.current;
  }, []);

  const playSound = useCallback(
    (
      type:
        | "shoot"
        | "hit"
        | "collect"
        | "oxygen"
        | "gem"
        | "damage"
        | "explosion"
        | "boss"
        | "levelup"
        | "win"
        | "lose"
        | "click"
        | "bossHit"
    ) => {
      if (!soundEnabled) return;
      try {
        const ctx = getAudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        const t = ctx.currentTime;

        switch (type) {
          case "shoot":
            osc.type = "square";
            osc.frequency.setValueAtTime(400, t);
            osc.frequency.exponentialRampToValueAtTime(200, t + 0.1);
            gain.gain.setValueAtTime(0.08, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
            osc.start(t);
            osc.stop(t + 0.1);
            break;
          case "hit":
            osc.type = "square";
            osc.frequency.setValueAtTime(150, t);
            osc.frequency.exponentialRampToValueAtTime(80, t + 0.15);
            gain.gain.setValueAtTime(0.12, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
            osc.start(t);
            osc.stop(t + 0.15);
            break;
          case "bossHit":
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(300, t);
            osc.frequency.exponentialRampToValueAtTime(100, t + 0.2);
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
            osc.start(t);
            osc.stop(t + 0.2);
            break;
          case "collect":
            osc.type = "sine";
            osc.frequency.setValueAtTime(587, t);
            osc.frequency.exponentialRampToValueAtTime(1175, t + 0.12);
            gain.gain.setValueAtTime(0.1, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
            osc.start(t);
            osc.stop(t + 0.15);
            break;
          case "oxygen":
            osc.type = "sine";
            osc.frequency.setValueAtTime(440, t);
            osc.frequency.exponentialRampToValueAtTime(880, t + 0.2);
            gain.gain.setValueAtTime(0.08, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
            osc.start(t);
            osc.stop(t + 0.25);
            break;
          case "gem":
            osc.type = "triangle";
            osc.frequency.setValueAtTime(880, t);
            osc.frequency.exponentialRampToValueAtTime(1760, t + 0.15);
            gain.gain.setValueAtTime(0.12, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
            osc.start(t);
            osc.stop(t + 0.3);
            break;
          case "damage":
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(200, t);
            osc.frequency.exponentialRampToValueAtTime(50, t + 0.3);
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
            osc.start(t);
            osc.stop(t + 0.3);
            break;
          case "explosion":
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(100, t);
            osc.frequency.exponentialRampToValueAtTime(30, t + 0.4);
            gain.gain.setValueAtTime(0.2, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
            osc.start(t);
            osc.stop(t + 0.4);
            break;
          case "boss":
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(80, t);
            osc.frequency.exponentialRampToValueAtTime(120, t + 0.3);
            osc.frequency.exponentialRampToValueAtTime(60, t + 0.6);
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
            osc.start(t);
            osc.stop(t + 0.6);
            break;
          case "levelup":
            osc.type = "sine";
            [523, 659, 784, 1047].forEach((f, i) =>
              osc.frequency.setValueAtTime(f, t + i * 0.1)
            );
            gain.gain.setValueAtTime(0.12, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
            osc.start(t);
            osc.stop(t + 0.5);
            break;
          case "win":
            osc.type = "sine";
            [523, 659, 784, 1047, 1318].forEach((f, i) =>
              osc.frequency.setValueAtTime(f, t + i * 0.12)
            );
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
            osc.start(t);
            osc.stop(t + 0.8);
            break;
          case "lose":
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(200, t);
            osc.frequency.exponentialRampToValueAtTime(60, t + 0.5);
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
            osc.start(t);
            osc.stop(t + 0.5);
            break;
          case "click":
            osc.type = "sine";
            osc.frequency.setValueAtTime(600, t);
            gain.gain.setValueAtTime(0.06, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
            osc.start(t);
            osc.stop(t + 0.04);
            break;
        }
      } catch {}
    },
    [soundEnabled, getAudioCtx]
  );

  const spawnParticles = useCallback(
    (x: number, y: number, color: string, count: number) => {
      const newP: Particle[] = [];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
        newP.push({
          id: Date.now() + i + Math.random(),
          x,
          y,
          vx: Math.cos(angle) * (2 + Math.random() * 3),
          vy: Math.sin(angle) * (2 + Math.random() * 3),
          life: 1,
          color,
          size: 3 + Math.random() * 4,
        });
      }
      setParticles((prev) => [...prev.slice(-30), ...newP]);
    },
    []
  );

  const torpedoesRef = useRef(torpedoes);
  useEffect(() => {
    torpedoesRef.current = torpedoes;
  }, [torpedoes]);

  const shootTorpedo = useCallback(() => {
    // Unlimited bullets - no ammo check needed
    if (gameState !== "playing") return;
    setBullets((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), x: 22, y: subYRef.current },
    ]);
    playSound("shoot");
    setShowShootHint(false);
  }, [gameState, playSound]);

  const triggerGameOver = useCallback(() => {
    if (isGameOver) return;
    setIsGameOver(true);
    playSound("lose");
    setShake(15);
    setFlash("red");
    setGameState("gameover");
  }, [isGameOver, playSound]);

  const startGame = useCallback(() => {
    startMusic();
    setGameState("playing");
    setScore(0);
    setLevel(0);
    setLevelProgress(0);
    setSubY(50);
    setTargetY(50);
    subYRef.current = 50;
    targetYRef.current = 50;
    setSubTilt(0);
    setOxygen(100);
    setTorpedoes(5);
    setBullets([]);
    setObstacles([]);
    setCollectibles([]);
    setParticles([]);
    setBubbles([]);
    setFish([]);
    setBoss(null);
    setBossActive(false);
    setCombo(0);
    setShake(0);
    setShowShootHint(true);
    setIsGameOver(false);
    setDamageNumbers([]);
    gameSpeedRef.current = 1;
    lastTimeRef.current = performance.now();
    playSound("click");
  }, [playSound]);

  const startBossFight = useCallback(() => {
    const bossType = LEVELS[level].boss;
    const baseBossHp = 150; // Much higher base HP
    const bossHp = Math.floor(baseBossHp * LEVELS[level].bossHpMultiplier);
    setBoss({
      x: 85,
      y: 50,
      hp: bossHp,
      maxHp: bossHp,
      phase: 0,
      attackTimer: 0,
      invulnerable: false,
      invulnerableTimer: 0,
      type: bossType,
    });
    setBossActive(true);
    setObstacles([]);
    setGameState("playing");
    playSound("boss");
  }, [level, playSound]);

  const nextLevel = useCallback(() => {
    if (level >= LEVELS.length - 1) {
      playSound("win");
      setGameState("win");
      return;
    }
    setLevel((l) => l + 1);
    setLevelProgress(0);
    setBoss(null);
    setBossActive(false);
    // Reset to full oxygen and clear all projectiles for fresh start
    setOxygen(100);
    setTorpedoes(5);
    setBullets([]); // Clear all bullets/projectiles
    setObstacles([]);
    setCollectibles([]);
    setParticles([]); // Clear particles
    setDamageNumbers([]); // Clear damage numbers
    gameSpeedRef.current = 1 + (level + 1) * 0.15;
    setGameState("playing");
    playSound("levelup");
  }, [level, playSound]);

  const handlePointer = useCallback(
    (e: React.PointerEvent | React.TouchEvent) => {
      if (gameState !== "playing") return;
      const rect = gameRef.current?.getBoundingClientRect();
      if (!rect) return;
      const clientY = "touches" in e ? e.touches[0]?.clientY : e.clientY;
      if (clientY === undefined) return;
      const relY = ((clientY - rect.top) / rect.height) * 100;
      const clampedY = Math.max(8, Math.min(92, relY));
      setTargetY(clampedY);
      targetYRef.current = clampedY;
    },
    [gameState]
  );

  const handleTap = useCallback(() => {
    const now = Date.now();
    if (gameState === "playing" && now - lastTapRef.current > 120) {
      lastTapRef.current = now;
      shootTorpedo();
    }
  }, [gameState, shootTorpedo]);

  // Main game loop
  useEffect(() => {
    if (gameState !== "playing") return;

    let localSubY = subYRef.current;
    let localTilt = 0;

    const gameLoop = (timestamp: number) => {
      const rawDelta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;
      const deltaTime = Math.min(rawDelta / 16.67, 2);
      const speed = gameSpeedRef.current;

      // SMOOTH PHYSICS
      const target = targetYRef.current;
      const lerpSpeed = 0.15 * deltaTime;
      const diff = target - localSubY;

      if (Math.abs(diff) > 0.1) {
        localSubY += diff * lerpSpeed;
      } else {
        localSubY = target;
      }
      localSubY = Math.max(8, Math.min(92, localSubY));
      subYRef.current = localSubY;
      setSubY(localSubY);

      // Smooth tilt
      const tiltTarget = Math.max(-25, Math.min(25, diff * 1.5));
      localTilt += (tiltTarget - localTilt) * 0.1 * deltaTime;
      setSubTilt(localTilt);

      // Reduce shake
      setShake((s) => s * 0.85);

      // Oxygen drain
      setOxygen((o) => {
        const newO = o - 0.035 * speed * deltaTime;
        if (newO <= 0) {
          triggerGameOver();
          return 0;
        }
        return newO;
      });

      // Level progress
      if (!bossActive) {
        setLevelProgress((prev) => {
          const newProgress = prev + 0.35 * speed * deltaTime;
          if (newProgress >= LEVELS[level].depth) {
            setGameState("bossIntro");
            return LEVELS[level].depth;
          }
          return newProgress;
        });
      }

      // Spawn obstacles
      if (!bossActive && Math.random() < 0.012 * speed * deltaTime) {
        const types: Obstacle["type"][] =
          level >= 3
            ? ["mine", "jellyfish", "shark", "eel", "anglerfish"]
            : level >= 1
            ? ["mine", "jellyfish", "shark", "rock"]
            : ["mine", "jellyfish", "rock"];
        setObstacles((prev) => [
          ...prev.slice(-10),
          {
            id: Date.now() + Math.random(),
            x: 105,
            y: 10 + Math.random() * 80,
            type: types[Math.floor(Math.random() * types.length)],
            size: 24 + Math.random() * 10,
            phase: Math.random() * Math.PI * 2,
            hp: 1,
          },
        ]);
      }

      // Spawn collectibles
      if (Math.random() < 0.02 * deltaTime) {
        const rand = Math.random();
        const type: Collectible["type"] =
          rand < 0.08
            ? "torpedo"
            : rand < 0.18
            ? "gem"
            : rand < 0.4
            ? "oxygen"
            : "coin";
        setCollectibles((prev) => [
          ...prev.slice(-10),
          {
            id: Date.now() + Math.random(),
            x: 105,
            y: 15 + Math.random() * 70,
            type,
          },
        ]);
      }

      // Spawn bubbles - more realistic
      if (Math.random() < 0.12 * deltaTime) {
        setBubbles((prev) => [
          ...prev.slice(-20),
          {
            id: Date.now() + Math.random(),
            x: Math.random() * 100,
            y: 105,
            size: 2 + Math.random() * 6,
            speed: 0.3 + Math.random() * 0.4,
            wobble: Math.random() * Math.PI * 2,
          },
        ]);
      }

      // Spawn fish schools
      if (Math.random() < 0.008 * deltaTime) {
        const fishColors = [
          "#f97316",
          "#eab308",
          "#22d3ee",
          "#a855f7",
          "#f472b6",
        ];
        const baseY = 20 + Math.random() * 60;
        const schoolSize = 3 + Math.floor(Math.random() * 5);
        const color = fishColors[Math.floor(Math.random() * fishColors.length)];
        const direction = Math.random() > 0.5 ? 1 : -1;

        setFish((prev) => [
          ...prev.slice(-25),
          ...Array.from({ length: schoolSize }, (_, i) => ({
            id: Date.now() + i + Math.random(),
            x: direction === 1 ? -5 : 105,
            y: baseY + (Math.random() - 0.5) * 15,
            speed: (0.5 + Math.random() * 0.3) * direction,
            size: 8 + Math.random() * 6,
            color,
            direction,
          })),
        ]);
      }

      // Update bubbles with wobble
      setBubbles((prev) =>
        prev
          .map((b) => ({
            ...b,
            y: b.y - b.speed * deltaTime,
            x: b.x + Math.sin(timestamp * 0.003 + b.wobble) * 0.1,
          }))
          .filter((b) => b.y > -5)
      );

      // Update fish
      setFish((prev) =>
        prev
          .map((f) => ({
            ...f,
            x: f.x + f.speed * deltaTime,
            y: f.y + Math.sin(timestamp * 0.002 + f.id) * 0.05,
          }))
          .filter((f) => f.x > -10 && f.x < 110)
      );

      // Update light rays
      setLightRays((prev) =>
        prev.map((ray) => ({
          ...ray,
          x: ((ray.x + ray.speed * deltaTime) % 120) - 10,
        }))
      );

      // Update damage numbers
      setDamageNumbers((prev) =>
        prev
          .map((d) => ({ ...d, y: d.y - 0.5 * deltaTime }))
          .filter((d) => d.y > 0)
      );

      // Update particles
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx * deltaTime * 0.4,
            y: p.y + p.vy * deltaTime * 0.4,
            life: p.life - 0.05 * deltaTime,
            size: Math.max(0.5, p.size * 0.94),
          }))
          .filter((p) => p.life > 0.05 && p.size > 0.5)
      );

      // Update bullets
      setBullets((prev) =>
        prev
          .map((b) => ({
            ...b,
            x: b.isEnemy ? b.x - 2 * deltaTime : b.x + 3.5 * deltaTime,
            y: b.isEnemy ? b.y + (Math.random() - 0.5) * 0.3 : b.y,
          }))
          .filter((b) => b.x > -5 && b.x < 110)
      );

      // Update obstacles and check collisions
      const subX = 15;
      const currentSubY = subYRef.current;

      setObstacles((prev) => {
        const updated = prev
          .map((o) => ({
            ...o,
            x: o.x - speed * 0.9 * deltaTime,
            y:
              o.type === "jellyfish"
                ? o.y + Math.sin(timestamp * 0.003 + o.phase) * 0.25
                : o.y,
          }))
          .filter((o) => o.x > -10 && o.hp > 0);

        // Check bullet-obstacle collisions
        setBullets((bPrev) => {
          const remainingBullets: Bullet[] = [];
          for (const bullet of bPrev) {
            if (bullet.isEnemy) {
              const dist = Math.hypot(bullet.x - subX, bullet.y - currentSubY);
              if (dist < 10) {
                setOxygen((o) => Math.max(0, o - 12));
                playSound("damage");
                setShake(6);
                setFlash("red");
                setTimeout(() => setFlash(null), 80);
                spawnParticles(subX, currentSubY, "#ef4444", 5);
              } else {
                remainingBullets.push(bullet);
              }
            } else {
              let hitSomething = false;
              for (const obs of updated) {
                const dist = Math.hypot(bullet.x - obs.x, bullet.y - obs.y);
                if (dist < obs.size * 0.45) {
                  obs.hp--;
                  hitSomething = true;
                  playSound("hit");
                  spawnParticles(obs.x, obs.y, "#fbbf24", 6);
                  setScore((s) => s + 25);
                  break;
                }
              }
              if (!hitSomething) remainingBullets.push(bullet);
            }
          }
          return remainingBullets;
        });

        // Check sub-obstacle collisions
        for (const obs of updated) {
          if (obs.hp <= 0) continue;
          const dist = Math.hypot(subX - obs.x, currentSubY - obs.y);
          const hitRadius = obs.size * 0.35;
          if (dist < hitRadius) {
            triggerGameOver();
            return updated;
          }
        }

        return updated.filter((o) => o.hp > 0);
      });

      // Collectibles
      setCollectibles((prev) => {
        const remaining: Collectible[] = [];
        for (const col of prev) {
          const newX = col.x - speed * 0.8 * deltaTime;
          const dist = Math.hypot(newX - subX, col.y - currentSubY);
          const collectRadius = 22;

          if (dist < collectRadius) {
            const mult = Math.floor(combo / 3) + 1;
            switch (col.type) {
              case "coin":
                setScore((s) => s + 10 * mult);
                setCombo((c) => c + 1);
                playSound("collect");
                spawnParticles(col.x, col.y, "#fbbf24", 6);
                break;
              case "oxygen":
                setOxygen((o) => Math.min(100, o + 25));
                playSound("oxygen");
                spawnParticles(col.x, col.y, "#22d3ee", 7);
                break;
              case "gem":
                setScore((s) => s + 50 * mult);
                setCombo((c) => c + 2);
                playSound("gem");
                spawnParticles(col.x, col.y, "#a855f7", 8);
                break;
              case "torpedo":
                setTorpedoes((t) => Math.min(10, t + 2));
                playSound("collect");
                spawnParticles(col.x, col.y, "#ef4444", 5);
                break;
            }
            setFlash(col.type === "oxygen" ? "cyan" : "gold");
            setTimeout(() => setFlash(null), 60);
          } else if (newX > -10) {
            remaining.push({ ...col, x: newX });
          } else {
            if (col.type === "coin") setCombo(0);
          }
        }
        return remaining;
      });

      // Boss logic - IMPROVED with more realistic mechanics
      if (bossActive) {
        setBoss((prev) => {
          if (!prev) return null;
          const newBoss = { ...prev };

          // More dynamic boss movement based on phase
          const phaseMultiplier = 1 + (1 - newBoss.hp / newBoss.maxHp) * 0.5;
          newBoss.y = 50 + Math.sin(timestamp * 0.002 * phaseMultiplier) * 25;
          newBoss.x = 80 + Math.sin(timestamp * 0.001) * 8;
          newBoss.phase = timestamp * 0.001;

          // Handle invulnerability frames
          if (newBoss.invulnerable) {
            newBoss.invulnerableTimer -= deltaTime;
            if (newBoss.invulnerableTimer <= 0) {
              newBoss.invulnerable = false;
            }
          }

          newBoss.attackTimer += deltaTime;

          // Boss attacks - more complex patterns based on HP
          const attackInterval =
            newBoss.hp < newBoss.maxHp * 0.3
              ? 35
              : newBoss.hp < newBoss.maxHp * 0.6
              ? 45
              : 55;

          if (newBoss.attackTimer > attackInterval) {
            newBoss.attackTimer = 0;
            const bossY = newBoss.y;
            const bossX = newBoss.x;

            // Different attack patterns based on HP
            const bulletCount =
              newBoss.hp < newBoss.maxHp * 0.3
                ? 5
                : newBoss.hp < newBoss.maxHp * 0.6
                ? 4
                : 3;
            const spread = 25;

            const newBullets: Bullet[] = [];
            for (let i = 0; i < bulletCount; i++) {
              const offset =
                (i - (bulletCount - 1) / 2) * (spread / (bulletCount - 1 || 1));
              newBullets.push({
                id: Date.now() + Math.random() + i,
                x: bossX - 5,
                y: bossY + offset,
                isEnemy: true,
              });
            }

            setBullets((b) => [...b, ...newBullets]);
          }

          return newBoss;
        });

        // Boss damage from torpedoes - with realistic hit detection
        setBullets((bPrev) => {
          const remaining: Bullet[] = [];

          for (const bullet of bPrev) {
            if (bullet.isEnemy) {
              remaining.push(bullet);
              continue;
            }

            setBoss((currentBoss) => {
              if (!currentBoss || currentBoss.invulnerable) return currentBoss;

              const dist = Math.hypot(
                bullet.x - currentBoss.x,
                bullet.y - currentBoss.y
              );

              if (dist < 28) {
                const damage = 8; // Each hit does 8 damage, so need many hits
                const newHp = currentBoss.hp - damage;

                playSound("bossHit");
                setBossHitFlash(true);
                setTimeout(() => setBossHitFlash(false), 100);

                // Show damage number
                setDamageNumbers((prev) => [
                  ...prev.slice(-5),
                  {
                    id: Date.now(),
                    x: currentBoss.x,
                    y: currentBoss.y - 10,
                    value: damage,
                  },
                ]);

                spawnParticles(currentBoss.x, currentBoss.y, "#ef4444", 8);
                setScore((s) => s + 15);
                setShake(3);

                if (newHp <= 0) {
                  playSound("explosion");
                  spawnParticles(currentBoss.x, currentBoss.y, "#fbbf24", 25);
                  spawnParticles(currentBoss.x, currentBoss.y, "#ef4444", 20);
                  setScore((s) => s + 500 + level * 100);
                  setGameState("levelComplete");
                  setBossActive(false);
                  return null;
                }

                return {
                  ...currentBoss,
                  hp: newHp,
                  invulnerable: true,
                  invulnerableTimer: 8, // Brief invulnerability after hit
                };
              }
              return currentBoss;
            });

            // Check if bullet should be removed (hit boss)
            let hitBoss = false;
            setBoss((currentBoss) => {
              if (currentBoss) {
                const dist = Math.hypot(
                  bullet.x - currentBoss.x,
                  bullet.y - currentBoss.y
                );
                if (dist < 28) hitBoss = true;
              }
              return currentBoss;
            });

            if (!hitBoss) {
              remaining.push(bullet);
            }
          }
          return remaining;
        });
      }

      animFrameRef.current = requestAnimationFrame(gameLoop);
    };

    lastTimeRef.current = performance.now();
    animFrameRef.current = requestAnimationFrame(gameLoop);

    return () => cancelAnimationFrame(animFrameRef.current);
  }, [
    gameState,
    level,
    bossActive,
    playSound,
    spawnParticles,
    triggerGameOver,
  ]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  const currentLevel = LEVELS[level] || LEVELS[0];

  // Menu Screen
  if (gameState === "menu") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cyan-600 via-blue-800 to-slate-950">
        {/* Animated water caustics */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 30% 20%, rgba(34, 211, 238, 0.3) 0%, transparent 50%),
                         radial-gradient(ellipse at 70% 60%, rgba(34, 211, 238, 0.2) 0%, transparent 40%),
                         radial-gradient(ellipse at 50% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%)`,
              animation: "caustics 8s ease-in-out infinite",
            }}
          />
        </div>

        {/* Bubbles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 30 }, (_, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: 3 + Math.random() * 8,
                height: 3 + Math.random() * 8,
                left: `${Math.random() * 100}%`,
                background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), rgba(255,255,255,0.1))`,
                boxShadow: "inset 0 0 3px rgba(255,255,255,0.5)",
                animation: `rise ${5 + Math.random() * 5}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Light rays */}
        <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
          {Array.from({ length: 5 }, (_, i) => (
            <div
              key={i}
              className="absolute top-0 h-full"
              style={{
                left: `${10 + i * 20}%`,
                width: `${10 + Math.random() * 10}%`,
                background: `linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 70%)`,
                transform: `rotate(${-15 + Math.random() * 30}deg)`,
                transformOrigin: "top center",
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 px-8 text-center">
          {/* Submarine icon */}
          <div
            className="relative w-24 h-12"
            style={{ animation: "subFloat 4s ease-in-out infinite" }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-700 shadow-[0_4px_20px_rgba(251,191,36,0.4)]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-b from-amber-200 to-yellow-400 border-2 border-amber-600 shadow-inner" />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-3 rounded-full bg-gradient-to-br from-cyan-200 to-cyan-400 border border-cyan-500 shadow-[inset_0_0_4px_rgba(255,255,255,0.5)]" />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]" />
            <div
              className="absolute -left-3 top-1/2 -translate-y-1/2 flex flex-col gap-0.5"
              style={{ animation: "propeller 0.1s linear infinite" }}
            >
              <div className="w-3 h-0.5 bg-slate-500 rounded-full" />
              <div className="w-3 h-0.5 bg-slate-500 rounded-full" />
              <div className="w-3 h-0.5 bg-slate-500 rounded-full" />
            </div>
            {/* Bubbles from propeller */}
            <div className="absolute -left-6 top-1/2 -translate-y-1/2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-white/40"
                  style={{
                    animation: `bubbleTrail 1s linear infinite`,
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              ))}
            </div>
          </div>

          <h1 className="text-4xl font-black text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] tracking-tight">
            ABYSS DIVER
          </h1>
          <p className="text-sm text-cyan-100/90 max-w-[280px] leading-relaxed">
            Descend into the ocean depths, battle legendary creatures, and
            become a legend of the deep.
          </p>

          {highScore > 0 && (
            <div className="rounded-2xl bg-white/10 backdrop-blur-md px-6 py-3 border border-white/20">
              <p className="text-xs text-cyan-200 uppercase tracking-wider">
                High Score
              </p>
              <p className="text-2xl font-black text-white">{highScore}</p>
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setGameState("tutorial");
              playSound("click");
            }}
            className="w-full max-w-xs rounded-2xl bg-gradient-to-r from-cyan-400 via-cyan-500 to-blue-500 py-4 text-lg font-bold text-white shadow-[0_4px_20px_rgba(34,211,238,0.4)] hover:shadow-[0_4px_30px_rgba(34,211,238,0.6)] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            START ADVENTURE
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors cursor-pointer"
          >
            <span className="text-lg">{soundEnabled ? "🔊" : "🔇"}</span>
            Sound {soundEnabled ? "ON" : "OFF"}
          </button>
        </div>

        <style>{`
          @keyframes rise { 
            from { transform: translateY(100vh) translateX(0); opacity: 0; } 
            10% { opacity: 0.8; } 
            90% { opacity: 0.6; } 
            to { transform: translateY(-10vh) translateX(20px); opacity: 0; } 
          }
          @keyframes subFloat { 
            0%, 100% { transform: translateY(0) rotate(-3deg); } 
            50% { transform: translateY(-10px) rotate(3deg); } 
          }
          @keyframes propeller { 
            from { transform: translateY(-50%); } 
            to { transform: translateY(-50%); } 
          }
          @keyframes caustics {
            0%, 100% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.1) rotate(3deg); }
          }
          @keyframes bubbleTrail {
            0% { transform: translateX(0); opacity: 0.6; }
            100% { transform: translateX(-15px); opacity: 0; }
          }
        `}</style>
      </div>
    );
  }

  // Tutorial Screen
  if (gameState === "tutorial") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-cyan-600 via-blue-800 to-slate-950 p-6">
        <div className="absolute inset-0 overflow-hidden opacity-15 pointer-events-none">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/50"
              style={{
                width: 3 + Math.random() * 5,
                height: 3 + Math.random() * 5,
                left: `${Math.random() * 100}%`,
                animation: `rise ${5 + Math.random() * 5}s linear infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex flex-col items-center w-full">
          <h1 className="text-2xl font-black text-white mb-6 drop-shadow-lg">
            HOW TO PLAY
          </h1>

          <div className="w-full max-w-sm space-y-3 mb-6">
            {[
              {
                icon: "👆",
                title: "NAVIGATE",
                desc: "Drag anywhere to steer your submarine through the depths",
              },
              {
                icon: "🚀",
                title: "FIRE",
                desc: "Tap to launch torpedoes at enemies and bosses",
              },
              {
                icon: "💎",
                title: "COLLECT",
                desc: "Grab coins, gems & oxygen tanks to survive",
              },
              {
                icon: "🦑",
                title: "DEFEAT BOSSES",
                desc: "Hit bosses many times to defeat them and advance",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-2xl bg-white/10 backdrop-blur-sm px-4 py-3 border border-white/10"
                style={{
                  animation: `fadeSlide 0.3s ease-out ${i * 0.1}s both`,
                }}
              >
                <span className="text-2xl w-10 text-center">{step.icon}</span>
                <div>
                  <p className="text-sm font-bold text-cyan-100">
                    {step.title}
                  </p>
                  <p className="text-xs text-white/70">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => startGame()}
            className="w-full max-w-sm rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 py-4 text-lg font-bold text-white shadow-lg active:scale-95 transition-transform cursor-pointer"
          >
            BEGIN DIVE
          </button>

          <button
            type="button"
            onClick={() => {
              setGameState("menu");
              playSound("click");
            }}
            className="mt-4 text-sm text-white/50 hover:text-white/80 transition-colors cursor-pointer"
          >
            ← Back to Menu
          </button>
        </div>

        <style>{`
          @keyframes rise { from { transform: translateY(100vh); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } to { transform: translateY(-10vh); opacity: 0; } }
          @keyframes fadeSlide { from { opacity: 0; transform: translateX(-20px); } to { opacity: 1; transform: translateX(0); } }
        `}</style>
      </div>
    );
  }

  // Boss Intro
  if (gameState === "bossIntro") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-red-950 via-slate-950 to-black">
        <div className="absolute inset-0 bg-red-500/5 animate-pulse" />

        {/* Warning stripes */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse" />
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse" />

        <div className="relative z-10 flex flex-col items-center gap-4 text-center px-6">
          <p className="text-xs text-red-400 uppercase tracking-[0.3em] animate-pulse">
            ⚠ Warning ⚠
          </p>
          <h1 className="text-3xl font-black text-white drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]">
            BOSS APPROACHING
          </h1>
          <div
            className="text-6xl my-4"
            style={{ animation: "bossAppear 1s ease-out" }}
          >
            {currentLevel.boss === "kraken" && "🦑"}
            {currentLevel.boss === "megalodon" && "🦈"}
            {currentLevel.boss === "siren" && "🧜‍♀️"}
            {currentLevel.boss === "leviathan" && "🐉"}
            {currentLevel.boss === "abyssKing" && "👑"}
            {currentLevel.boss === "poseidon" && "🔱"}
          </div>
          <p className="text-xl text-white capitalize font-bold">
            {currentLevel.boss}
          </p>
          <p className="text-sm text-red-200/60 italic max-w-[250px]">
            &quot;{currentLevel.story}&quot;
          </p>
          <div className="mt-2 text-xs text-slate-400">
            HP: {Math.floor(150 * currentLevel.bossHpMultiplier)} • Requires
            many hits to defeat
          </div>
          <button
            onClick={startBossFight}
            className="mt-6 rounded-2xl bg-gradient-to-r from-red-500 via-red-600 to-orange-500 px-10 py-4 text-lg font-bold text-white shadow-[0_0_30px_rgba(239,68,68,0.4)] active:scale-95 transition-transform"
          >
            FIGHT
          </button>
        </div>

        <style>{`
          @keyframes bossAppear { 
            0% { transform: scale(0) rotate(-180deg); opacity: 0; } 
            100% { transform: scale(1) rotate(0deg); opacity: 1; } 
          }
        `}</style>
      </div>
    );
  }

  // Level Complete
  if (gameState === "levelComplete") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-500 via-teal-600 to-cyan-900">
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="absolute text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${
                  2 + Math.random() * 2
                }s ease-in-out infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            >
              {["✨", "⭐", "💎", "🌟"][i % 4]}
            </div>
          ))}
        </div>
        <div className="relative z-10 flex flex-col items-center gap-4 text-center px-6">
          <div
            className="text-6xl"
            style={{ animation: "victoryBounce 0.5s ease-out" }}
          >
            🎉
          </div>
          <h1 className="text-2xl font-black text-white drop-shadow-lg">
            LEVEL COMPLETE!
          </h1>
          <p className="text-sm text-emerald-100">
            {currentLevel.boss} defeated!
          </p>
          <div className="rounded-2xl bg-white/20 backdrop-blur-sm px-8 py-4">
            <p className="text-3xl font-black text-white">{score}</p>
            <p className="text-xs text-emerald-200">Score</p>
          </div>
          <button
            onClick={nextLevel}
            className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-500 px-10 py-4 text-lg font-bold text-white shadow-lg active:scale-95 transition-transform"
          >
            {level >= LEVELS.length - 1 ? "VICTORY!" : "NEXT LEVEL"}
          </button>
        </div>
        <style>{`
          @keyframes victoryBounce { 0% { transform: scale(0); } 50% { transform: scale(1.3); } 100% { transform: scale(1); } }
          @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        `}</style>
      </div>
    );
  }

  // Paused
  if (gameState === "paused") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950">
        <div className="relative z-10 flex flex-col items-center gap-6 text-center px-6">
          <div className="text-5xl">⏸</div>
          <h1 className="text-2xl font-black text-white">PAUSED</h1>
          <div className="space-y-3 w-full max-w-xs">
            <button
              onClick={() => {
                setGameState("playing");
                lastTimeRef.current = performance.now();
                playSound("click");
              }}
              className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-4 text-lg font-bold text-white shadow-lg active:scale-95 transition-transform"
            >
              RESUME
            </button>
            <button
              onClick={() => {
                setGameState("menu");
                playSound("click");
              }}
              className="w-full rounded-xl bg-white/10 py-3 text-sm text-white/70 active:scale-95 transition-transform"
            >
              Quit to Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Win Screen
  if (gameState === "win") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-amber-400 via-yellow-500 to-orange-600">
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 40 }, (_, i) => (
            <div
              key={i}
              className="absolute text-xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `sparkle ${1 + Math.random()}s ease-in-out infinite`,
                animationDelay: `${Math.random()}s`,
              }}
            >
              {["✨", "⭐", "🌟", "💫"][i % 4]}
            </div>
          ))}
        </div>
        <div className="relative z-10 flex flex-col items-center gap-4 text-center px-6">
          <div className="text-7xl" style={{ animation: "trophy 1s ease-out" }}>
            🏆
          </div>
          <h1 className="text-3xl font-black text-white drop-shadow-lg">
            VICTORY!
          </h1>
          <p className="text-sm text-amber-100">You conquered all 6 levels!</p>
          <div className="rounded-2xl bg-white/30 backdrop-blur-sm px-10 py-5">
            <p className="text-4xl font-black text-white">{score}</p>
            <p className="text-xs text-amber-200">Final Score</p>
          </div>
          <button
            onClick={startGame}
            className="mt-4 rounded-2xl bg-white px-10 py-4 text-lg font-bold text-orange-600 shadow-lg active:scale-95 transition-transform"
          >
            PLAY AGAIN
          </button>
        </div>
        <style>{`
          @keyframes sparkle { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.3); opacity: 1; } }
          @keyframes trophy { 0% { transform: scale(0) rotate(-20deg); } 50% { transform: scale(1.2) rotate(10deg); } 100% { transform: scale(1) rotate(0deg); } }
        `}</style>
      </div>
    );
  }

  // Game Over
  if (gameState === "gameover") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-red-900 via-slate-950 to-black">
        <div className="relative z-10 flex flex-col items-center gap-4 text-center px-6">
          <div className="text-6xl" style={{ animation: "sink 1s ease-out" }}>
            💀
          </div>
          <h1 className="text-2xl font-black text-white">GAME OVER</h1>
          <p className="text-sm text-slate-400">
            Level {level + 1} - {currentLevel.name}
          </p>
          <div className="rounded-xl bg-white/10 px-8 py-4 backdrop-blur-sm">
            <p className="text-3xl font-black text-white">{score}</p>
            <p className="text-xs text-slate-500">Score</p>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={startGame}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3 text-sm font-bold text-white shadow-lg active:scale-95 transition-transform"
            >
              RETRY
            </button>
            <button
              onClick={() => {
                setGameState("menu");
                playSound("click");
              }}
              className="rounded-xl bg-white/10 px-6 py-3 text-sm text-white/80 border border-white/20 active:scale-95 transition-transform"
            >
              MENU
            </button>
          </div>
        </div>
        <style>{`
          @keyframes sink { 0% { transform: translateY(-50px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
        `}</style>
      </div>
    );
  }

  // Main Game View - Enhanced realistic underwater
  return (
    <div
      ref={gameRef}
      className="relative flex h-full w-full flex-col overflow-hidden touch-none select-none"
      style={{
        background: `linear-gradient(to bottom, ${currentLevel.bgFrom}, ${currentLevel.bgVia}, ${currentLevel.bgTo})`,
        transform:
          shake > 0.5
            ? `translate(${(Math.random() - 0.5) * shake}px, ${
                (Math.random() - 0.5) * shake
              }px)`
            : undefined,
      }}
      onPointerMove={handlePointer}
      onPointerDown={(e) => {
        e.preventDefault();
        handlePointer(e);
        handleTap();
      }}
      onTouchMove={handlePointer}
      onTouchStart={(e) => {
        e.preventDefault();
        handlePointer(e);
        handleTap();
      }}
    >
      {/* Deep water caustic light effect */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, rgba(255,255,255,${currentLevel.lightIntensity}) 0%, transparent 60%)`,
        }}
      />

      {/* Light rays from surface */}
      {lightRays.map((ray) => (
        <div
          key={ray.id}
          className="absolute top-0 h-full pointer-events-none"
          style={{
            left: `${ray.x}%`,
            width: `${ray.width}%`,
            background: `linear-gradient(180deg, rgba(255,255,255,${
              ray.opacity * currentLevel.lightIntensity
            }) 0%, transparent 70%)`,
            transform: `skewX(-10deg)`,
          }}
        />
      ))}

      {/* Depth fog at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: `linear-gradient(to top, ${currentLevel.bgTo}, transparent)`,
        }}
      />

      {flash && (
        <div
          className={`absolute inset-0 z-50 pointer-events-none transition-opacity duration-75 ${
            flash === "red"
              ? "bg-red-500/40"
              : flash === "cyan"
              ? "bg-cyan-400/30"
              : "bg-amber-400/30"
          }`}
        />
      )}

      {/* HUD */}
      <div className="relative z-30 flex items-center justify-between px-3 py-2 bg-gradient-to-b from-black/30 to-transparent">
        <button
          onClick={() => {
            setGameState("paused");
            playSound("click");
          }}
          className="w-10 h-10 rounded-xl bg-black/40 backdrop-blur-md border border-white/20 text-white flex items-center justify-center active:scale-90 transition-transform"
        >
          <span className="text-lg">⏸</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="text-sm">💨</span>
          <div className="h-4 w-20 rounded-full bg-black/40 backdrop-blur-md border border-white/20 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-150 ${
                oxygen > 50
                  ? "bg-gradient-to-r from-cyan-400 to-cyan-300"
                  : oxygen > 25
                  ? "bg-gradient-to-r from-yellow-400 to-amber-400"
                  : "bg-gradient-to-r from-red-500 to-red-400 animate-pulse"
              }`}
              style={{ width: `${oxygen}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-black/40 backdrop-blur-md px-3 py-2 border border-white/20">
          <span className="text-xs text-red-400">🚀 {torpedoes}</span>
          <span className="text-lg font-black text-white">{score}</span>
        </div>
      </div>

      {/* Level Progress */}
      <div className="relative z-30 mx-3 mt-1">
        <div className="flex items-center justify-between text-[10px] text-white/80 mb-1">
          <span className="font-medium">
            Lv.{level + 1} {currentLevel.name}
          </span>
          <span>
            {Math.floor(levelProgress)}/{currentLevel.depth}m
          </span>
        </div>
        <div className="h-2 rounded-full bg-black/30 backdrop-blur-sm overflow-hidden border border-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 transition-all duration-100"
            style={{ width: `${(levelProgress / currentLevel.depth) * 100}%` }}
          />
        </div>
      </div>

      {/* Boss HP Bar */}
      {bossActive && boss && (
        <div className="relative z-30 mx-3 mt-2">
          <div className="flex items-center justify-between text-[10px] text-red-300 mb-1">
            <span className="uppercase font-bold">{currentLevel.boss}</span>
            <span>
              {boss.hp}/{boss.maxHp} HP
            </span>
          </div>
          <div className="h-3 rounded-full bg-black/50 border border-red-500/50 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-100 ${
                bossHitFlash
                  ? "bg-white"
                  : "bg-gradient-to-r from-red-600 via-red-500 to-orange-500"
              }`}
              style={{ width: `${(boss.hp / boss.maxHp) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Combo indicator */}
      {combo >= 3 && (
        <div className="absolute top-32 left-1/2 -translate-x-1/2 z-30 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-4 py-1.5 text-sm font-bold text-white shadow-lg animate-bounce">
          {Math.floor(combo / 3) + 1}x COMBO!
        </div>
      )}

      {/* Shoot hint */}
      {showShootHint && torpedoes > 0 && !bossActive && (
        <div className="absolute top-36 left-1/2 -translate-x-1/2 z-30 text-xs text-white/60 animate-pulse">
          👆 Tap to shoot!
        </div>
      )}

      {/* Game area */}
      <div className="relative flex-1">
        {/* Seaweed at bottom */}
        {seaweed.map((sw) => (
          <div
            key={sw.id}
            className="absolute bottom-0 pointer-events-none"
            style={{
              left: `${sw.x}%`,
              height: `${sw.height}%`,
              width: 8,
              background: `linear-gradient(to top, #064e3b, #047857, #10b981)`,
              borderRadius: "50% 50% 0 0",
              transformOrigin: "bottom center",
              transform: `skewX(${
                Math.sin(Date.now() * 0.002 + sw.phase) * 8
              }deg)`,
              opacity: 0.6,
            }}
          />
        ))}

        {/* Background fish schools */}
        {fish.map((f) => (
          <div
            key={f.id}
            className="absolute pointer-events-none"
            style={{
              left: `${f.x}%`,
              top: `${f.y}%`,
              width: f.size,
              height: f.size * 0.5,
              transform: `scaleX(${f.direction})`,
            }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: `radial-gradient(ellipse at 30% 50%, ${f.color}, ${f.color}88)`,
                boxShadow: `0 0 ${f.size / 2}px ${f.color}40`,
              }}
            />
            <div
              className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0"
              style={{
                borderTop: `${f.size * 0.2}px solid transparent`,
                borderBottom: `${f.size * 0.2}px solid transparent`,
                borderLeft: `${f.size * 0.3}px solid ${f.color}`,
              }}
            />
          </div>
        ))}

        {/* Bubbles - realistic with refraction */}
        {bubbles.map((b) => (
          <div
            key={b.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: b.size,
              height: b.size,
              left: `${b.x}%`,
              top: `${b.y}%`,
              background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), rgba(255,255,255,0.1))`,
              boxShadow: `inset 0 0 ${
                b.size / 3
              }px rgba(255,255,255,0.3), 0 0 ${
                b.size / 2
              }px rgba(255,255,255,0.1)`,
              border: "0.5px solid rgba(255,255,255,0.3)",
            }}
          />
        ))}

        {/* Particles */}
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              backgroundColor: p.color,
              opacity: p.life,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            }}
          />
        ))}

        {/* Damage numbers */}
        {damageNumbers.map((d) => (
          <div
            key={d.id}
            className="absolute pointer-events-none text-lg font-black text-red-400 animate-bounce"
            style={{
              left: `${d.x}%`,
              top: `${d.y}%`,
              textShadow: "0 0 10px #ef4444",
            }}
          >
            -{d.value}
          </div>
        ))}

        {/* Submarine - Enhanced design */}
        <div
          className="absolute z-20"
          style={{
            left: "12%",
            top: `${subY}%`,
            transform: `translateY(-50%) rotate(${subTilt}deg)`,
            transition: "transform 0.05s ease-out",
          }}
        >
          {/* Submarine glow */}
          <div className="absolute -inset-6 rounded-full bg-cyan-400/20 blur-xl animate-pulse" />

          {/* Submarine body */}
          <div className="relative w-16 h-8">
            {/* Main hull */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-amber-300 via-yellow-500 to-amber-700 shadow-[0_4px_15px_rgba(251,191,36,0.5)]" />

            {/* Conning tower */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-b from-amber-200 to-yellow-500 border-2 border-amber-600" />

            {/* Periscope */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-1 h-3 bg-amber-700 rounded-t-full" />

            {/* Viewport */}
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-3 rounded-full bg-gradient-to-br from-cyan-200 to-cyan-500 border border-cyan-300 shadow-[inset_0_0_6px_rgba(255,255,255,0.8),0_0_10px_rgba(34,211,238,0.3)]" />

            {/* Headlight */}
            <div className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_15px_#fff,0_0_30px_rgba(255,255,255,0.5)]" />

            {/* Light beam */}
            <div
              className="absolute right-0 top-1/2 -translate-y-1/2 w-20 h-8 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,255,255,0.3) 0%, transparent 100%)",
                clipPath: "polygon(0 40%, 100% 20%, 100% 80%, 0 60%)",
              }}
            />

            {/* Propeller */}
            <div
              className="absolute -left-3 top-1/2 -translate-y-1/2 flex flex-col gap-0.5"
              style={{ animation: "propeller 0.06s linear infinite" }}
            >
              <div className="w-3 h-0.5 bg-slate-600 rounded-full" />
              <div className="w-3 h-0.5 bg-slate-600 rounded-full" />
              <div className="w-3 h-0.5 bg-slate-600 rounded-full" />
            </div>

            {/* Propeller bubbles */}
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 flex gap-1">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-white/50"
                  style={{
                    animation: `bubbleStream 0.8s linear infinite`,
                    animationDelay: `${i * 0.2}s`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bullets/Torpedoes */}
        {bullets.map((b) => (
          <div
            key={b.id}
            className={`absolute rounded-full ${
              b.isEnemy
                ? "w-3 h-3 bg-gradient-to-r from-red-500 to-red-400"
                : "w-6 h-2 bg-gradient-to-r from-cyan-300 to-cyan-500"
            }`}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              transform: "translateY(-50%)",
              boxShadow: b.isEnemy
                ? "0 0 10px #ef4444"
                : "0 0 15px #22d3ee, 0 0 5px #fff",
            }}
          />
        ))}

        {/* Obstacles */}
        {obstacles.map((obs) => (
          <div
            key={obs.id}
            className="absolute flex items-center justify-center pointer-events-none"
            style={{
              left: `${obs.x}%`,
              top: `${obs.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {obs.type === "mine" && (
              <div
                className="relative rounded-full"
                style={{
                  width: obs.size,
                  height: obs.size,
                  background:
                    "radial-gradient(circle at 30% 30%, #374151, #1f2937, #0f172a)",
                  boxShadow:
                    "0 0 15px rgba(220,38,38,0.4), inset 0 2px 6px rgba(255,255,255,0.1)",
                }}
              >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                  <div
                    key={deg}
                    className="absolute w-2 h-3 bg-gradient-to-t from-slate-800 to-slate-600 rounded-full"
                    style={{
                      left: "50%",
                      top: "50%",
                      transformOrigin: "center center",
                      transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-${
                        obs.size / 2 + 3
                      }px)`,
                    }}
                  />
                ))}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse" />
              </div>
            )}
            {obs.type === "jellyfish" && (
              <div
                className="relative"
                style={{ width: obs.size, height: obs.size * 1.3 }}
              >
                <div
                  className="absolute top-0 w-full h-3/5 rounded-t-full"
                  style={{
                    background:
                      "radial-gradient(ellipse at 30% 30%, rgba(236,72,153,0.7), rgba(192,38,211,0.5), rgba(139,92,246,0.3))",
                    boxShadow:
                      "0 0 20px rgba(236,72,153,0.5), inset 0 0 15px rgba(255,255,255,0.2)",
                  }}
                />
                <div className="absolute bottom-0 w-full h-2/5 flex justify-center gap-0.5 pt-1">
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-0.5 h-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(to bottom, rgba(236,72,153,0.6), transparent)",
                        animation: `tentacle 0.8s ease-in-out ${
                          i * 0.1
                        }s infinite`,
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
            {obs.type === "shark" && (
              <div
                className="relative"
                style={{ width: obs.size * 1.6, height: obs.size }}
              >
                <div className="absolute inset-y-1 left-0 right-1/4 bg-gradient-to-r from-slate-500 to-slate-400 rounded-l-full rounded-r-2xl shadow-lg" />
                <div
                  className="absolute right-0 top-1/4 w-1/4 h-1/2 bg-slate-500"
                  style={{ clipPath: "polygon(0 50%, 100% 0, 100% 100%)" }}
                />
                <div
                  className="absolute top-0 left-1/3 w-1/5 h-1/3 bg-slate-600"
                  style={{ clipPath: "polygon(50% 0, 0 100%, 100% 100%)" }}
                />
                <div className="absolute left-2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-black" />
              </div>
            )}
            {obs.type === "rock" && (
              <div
                className="shadow-lg"
                style={{
                  width: obs.size,
                  height: obs.size,
                  background:
                    "linear-gradient(135deg, #78716c 0%, #44403c 50%, #292524 100%)",
                  clipPath:
                    "polygon(20% 0%, 80% 0%, 100% 35%, 85% 100%, 15% 100%, 0% 35%)",
                  boxShadow:
                    "inset 0 2px 10px rgba(255,255,255,0.1), 0 4px 15px rgba(0,0,0,0.3)",
                }}
              />
            )}
            {obs.type === "eel" && (
              <div
                className="relative"
                style={{ width: obs.size * 2.2, height: obs.size * 0.4 }}
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "linear-gradient(90deg, #059669, #10b981, #059669)",
                    animation: "eelWiggle 0.4s ease-in-out infinite",
                    boxShadow: "0 0 15px rgba(16,185,129,0.3)",
                  }}
                />
                <div className="absolute left-1 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-yellow-300 shadow-[0_0_8px_#fde047]" />
              </div>
            )}
            {obs.type === "anglerfish" && (
              <div
                className="relative"
                style={{ width: obs.size * 1.4, height: obs.size }}
              >
                <div className="absolute top-1/4 left-0 w-3/4 h-3/4 bg-gradient-to-r from-slate-800 to-slate-700 rounded-full shadow-lg" />
                <div className="absolute top-0 left-1/4 w-4 h-4 bg-yellow-300 rounded-full shadow-[0_0_20px_#fde047] animate-pulse" />
                <div className="absolute top-1/4 left-1/4 w-0.5 h-1/4 bg-slate-600" />
              </div>
            )}
          </div>
        ))}

        {/* Collectibles */}
        {collectibles.map((col) => (
          <div
            key={col.id}
            className="absolute pointer-events-none"
            style={{
              left: `${col.x}%`,
              top: `${col.y}%`,
              transform: "translate(-50%, -50%)",
            }}
          >
            {col.type === "coin" && (
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-amber-800"
                style={{
                  background:
                    "linear-gradient(135deg, #fde047 0%, #f59e0b 50%, #d97706 100%)",
                  boxShadow:
                    "0 0 15px #fbbf24, inset 0 2px 4px rgba(255,255,255,0.5)",
                  animation: "coinSpin 1.5s linear infinite",
                }}
              >
                $
              </div>
            )}
            {col.type === "oxygen" && (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #67e8f9 0%, #06b6d4 50%, #0891b2 100%)",
                  boxShadow:
                    "0 0 20px #22d3ee, inset 0 2px 4px rgba(255,255,255,0.5)",
                  animation: "bob 1.2s ease-in-out infinite",
                }}
              >
                O₂
              </div>
            )}
            {col.type === "gem" && (
              <div
                className="w-7 h-8"
                style={{
                  background:
                    "linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #7c3aed 100%)",
                  clipPath:
                    "polygon(50% 0%, 100% 35%, 80% 100%, 20% 100%, 0% 35%)",
                  boxShadow: "0 0 20px #a855f7",
                  animation: "gemFloat 1s ease-in-out infinite",
                }}
              />
            )}
            {col.type === "torpedo" && (
              <div
                className="w-8 h-4 rounded-full"
                style={{
                  background:
                    "linear-gradient(90deg, #fca5a5 0%, #ef4444 50%, #dc2626 100%)",
                  boxShadow: "0 0 15px #ef4444",
                  animation: "bob 1s ease-in-out infinite",
                }}
              />
            )}
          </div>
        ))}

        {/* Boss - Redesigned visuals */}
        {bossActive && boss && (
          <div
            className="absolute z-15 pointer-events-none"
            style={{
              left: `${boss.x}%`,
              top: `${boss.y}%`,
              transform: "translate(-50%, -50%)",
              filter: boss.invulnerable
                ? "brightness(2) drop-shadow(0 0 20px #fff)"
                : bossHitFlash
                ? "brightness(1.5) drop-shadow(0 0 15px #ef4444)"
                : "drop-shadow(0 0 25px rgba(0,0,0,0.8))",
              transition: "filter 0.1s",
            }}
          >
            <div className="relative" style={{ width: 90, height: 85 }}>
              {/* Kraken - Purple octopus with glowing eyes */}
              {boss.type === "kraken" && (
                <>
                  {/* Main body - dome shape */}
                  <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-14 rounded-t-full"
                    style={{
                      background:
                        "radial-gradient(ellipse at 30% 20%, #c084fc 0%, #9333ea 40%, #581c87 100%)",
                      boxShadow:
                        "0 0 40px rgba(147,51,234,0.7), inset 0 -10px 20px rgba(0,0,0,0.3)",
                    }}
                  />
                  {/* Spots on body */}
                  <div className="absolute top-3 left-9 w-3 h-3 rounded-full bg-purple-300/40" />
                  <div className="absolute top-6 left-12 w-2 h-2 rounded-full bg-purple-300/30" />
                  {/* Eyes - large and menacing */}
                  <div className="absolute top-5 left-8 w-4 h-5 rounded-full bg-gradient-to-b from-yellow-200 to-amber-400 shadow-[0_0_15px_#fbbf24]">
                    <div className="absolute top-1 left-1 w-2 h-3 rounded-full bg-black" />
                  </div>
                  <div className="absolute top-5 right-8 w-4 h-5 rounded-full bg-gradient-to-b from-yellow-200 to-amber-400 shadow-[0_0_15px_#fbbf24]">
                    <div className="absolute top-1 right-1 w-2 h-3 rounded-full bg-black" />
                  </div>
                  {/* Tentacles */}
                  <div className="absolute top-12 left-1/2 -translate-x-1/2 w-20 flex justify-between">
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                      <div
                        key={i}
                        className="w-2 rounded-full origin-top"
                        style={{
                          height: 18 + (i % 3) * 5,
                          background: `linear-gradient(to bottom, #9333ea, #581c87, #3b0764)`,
                          animation: `tentacle 0.6s ease-in-out ${
                            i * 0.08
                          }s infinite`,
                          transform: `rotate(${(i - 3.5) * 8}deg)`,
                        }}
                      />
                    ))}
                  </div>
                  {/* Suction cups hint */}
                  <div className="absolute top-14 left-10 w-1 h-1 rounded-full bg-purple-300/50" />
                  <div className="absolute top-16 left-12 w-1 h-1 rounded-full bg-purple-300/50" />
                </>
              )}

              {/* Megalodon - Massive prehistoric shark */}
              {boss.type === "megalodon" && (
                <>
                  {/* Main body */}
                  <div
                    className="absolute top-4 left-0 w-20 h-12 rounded-l-full"
                    style={{
                      background:
                        "linear-gradient(180deg, #64748b 0%, #475569 30%, #334155 70%, #1e293b 100%)",
                      boxShadow: "0 6px 25px rgba(0,0,0,0.5)",
                    }}
                  />
                  {/* Belly - lighter */}
                  <div
                    className="absolute top-10 left-2 w-14 h-5 rounded-b-full"
                    style={{
                      background: "linear-gradient(180deg, #94a3b8, #e2e8f0)",
                    }}
                  />
                  {/* Dorsal fin */}
                  <div
                    className="absolute -top-1 left-10 w-8 h-10"
                    style={{
                      background: "linear-gradient(135deg, #475569, #334155)",
                      clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                    }}
                  />
                  {/* Tail fin */}
                  <div
                    className="absolute top-2 -right-3 w-12 h-14"
                    style={{
                      background: "linear-gradient(90deg, #475569, #334155)",
                      clipPath:
                        "polygon(0% 50%, 60% 0%, 100% 20%, 100% 80%, 60% 100%)",
                    }}
                  />
                  {/* Eye - menacing */}
                  <div className="absolute top-6 left-4 w-4 h-3 rounded-full bg-gradient-to-br from-slate-200 to-slate-400">
                    <div className="absolute top-0.5 left-1 w-2 h-2 rounded-full bg-black" />
                    <div className="absolute top-0.5 left-1.5 w-0.5 h-0.5 rounded-full bg-white" />
                  </div>
                  {/* Gill slits */}
                  <div className="absolute top-7 left-10 flex gap-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-0.5 h-3 bg-slate-700/60 rounded-full"
                      />
                    ))}
                  </div>
                  {/* Mouth with teeth */}
                  <div className="absolute top-11 left-1 w-8 h-3 bg-slate-800 rounded-b-lg overflow-hidden">
                    <div className="flex gap-0.5 justify-center pt-0.5">
                      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                          key={i}
                          className="w-1 h-2 bg-white"
                          style={{
                            clipPath: "polygon(50% 100%, 0% 0%, 100% 0%)",
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  {/* Scars */}
                  <div className="absolute top-5 left-14 w-4 h-0.5 bg-slate-400/50 rotate-12" />
                </>
              )}

              {/* Siren - Beautiful but deadly mermaid */}
              {boss.type === "siren" && (
                <>
                  {/* Flowing hair */}
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 flex justify-center gap-0.5">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <div
                        key={i}
                        className="w-2 rounded-full origin-top"
                        style={{
                          height: 20 + Math.sin(i) * 8,
                          background: `linear-gradient(to bottom, #fcd34d, #f59e0b, #b45309)`,
                          animation: `hairWave 1.2s ease-in-out ${
                            i * 0.1
                          }s infinite`,
                          transform: `rotate(${(i - 4) * 6}deg)`,
                        }}
                      />
                    ))}
                  </div>
                  {/* Face */}
                  <div
                    className="absolute top-8 left-1/2 -translate-x-1/2 w-12 h-14 rounded-full"
                    style={{
                      background:
                        "radial-gradient(ellipse at 40% 30%, #fce7f3, #fbcfe8, #f9a8d4)",
                      boxShadow: "0 0 20px rgba(249,168,212,0.4)",
                    }}
                  />
                  {/* Eyes - hypnotic */}
                  <div className="absolute top-12 left-8 w-3 h-3 rounded-full bg-gradient-to-b from-emerald-300 to-emerald-500 shadow-[0_0_12px_#34d399]">
                    <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-black" />
                  </div>
                  <div className="absolute top-12 right-8 w-3 h-3 rounded-full bg-gradient-to-b from-emerald-300 to-emerald-500 shadow-[0_0_12px_#34d399]">
                    <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-black" />
                  </div>
                  {/* Lips */}
                  <div
                    className="absolute top-17 left-1/2 -translate-x-1/2 w-3 h-1.5 rounded-full bg-rose-400"
                    style={{ top: 68 }}
                  />
                  {/* Tail */}
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-16"
                    style={{
                      background:
                        "linear-gradient(180deg, #2dd4bf 0%, #14b8a6 40%, #0d9488 100%)",
                      clipPath:
                        "polygon(30% 0%, 70% 0%, 90% 60%, 100% 100%, 50% 80%, 0% 100%, 10% 60%)",
                      boxShadow: "0 0 20px rgba(45,212,191,0.5)",
                    }}
                  />
                  {/* Scale shimmer */}
                  <div className="absolute bottom-4 left-11 w-1 h-1 rounded-full bg-teal-200/60" />
                  <div className="absolute bottom-6 left-13 w-1 h-1 rounded-full bg-teal-200/60" />
                </>
              )}

              {/* Leviathan - Sea serpent/dragon */}
              {boss.type === "leviathan" && (
                <>
                  {/* Serpentine body */}
                  <div
                    className="absolute top-4 left-0 w-full h-16"
                    style={{
                      background:
                        "linear-gradient(180deg, #059669 0%, #047857 40%, #065f46 100%)",
                      borderRadius: "40px 20px 20px 40px",
                      boxShadow: "0 0 30px rgba(5,150,105,0.5)",
                    }}
                  />
                  {/* Belly plates */}
                  <div className="absolute top-12 left-4 flex gap-1">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-3 h-4 rounded-b-full"
                        style={{
                          background:
                            "linear-gradient(180deg, #6ee7b7, #a7f3d0)",
                        }}
                      />
                    ))}
                  </div>
                  {/* Head with horns */}
                  <div
                    className="absolute top-2 left-0 w-14 h-14 rounded-full"
                    style={{
                      background:
                        "radial-gradient(ellipse at 30% 30%, #10b981, #059669, #047857)",
                    }}
                  />
                  {/* Horns */}
                  <div
                    className="absolute -top-3 left-3 w-3 h-8"
                    style={{
                      background: "linear-gradient(to top, #065f46, #064e3b)",
                      clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                      transform: "rotate(-15deg)",
                    }}
                  />
                  <div
                    className="absolute -top-2 left-8 w-3 h-7"
                    style={{
                      background: "linear-gradient(to top, #065f46, #064e3b)",
                      clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                      transform: "rotate(10deg)",
                    }}
                  />
                  {/* Eyes - fierce */}
                  <div className="absolute top-6 left-3 w-4 h-3 rounded-full bg-gradient-to-b from-amber-300 to-amber-500 shadow-[0_0_10px_#f59e0b]">
                    <div
                      className="absolute top-0.5 left-1.5 w-1.5 h-2 rounded-full bg-black"
                      style={{ clipPath: "ellipse(50% 50%)" }}
                    />
                  </div>
                  {/* Spines along back */}
                  <div className="absolute top-0 left-16 flex gap-2">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-2"
                        style={{
                          height: 8 - i * 1.5,
                          background:
                            "linear-gradient(to top, #059669, #047857)",
                          clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                        }}
                      />
                    ))}
                  </div>
                  {/* Tail */}
                  <div
                    className="absolute top-6 -right-4 w-10 h-10"
                    style={{
                      background: "linear-gradient(135deg, #059669, #047857)",
                      clipPath:
                        "polygon(0% 50%, 50% 0%, 100% 30%, 100% 70%, 50% 100%)",
                    }}
                  />
                </>
              )}

              {/* Abyss King - Eldritch horror from the deep */}
              {boss.type === "abyssKing" && (
                <>
                  {/* Crown */}
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                    <div
                      className="w-14 h-8"
                      style={{
                        background:
                          "linear-gradient(to top, #854d0e, #a16207, #ca8a04)",
                        clipPath:
                          "polygon(0% 100%, 15% 40%, 25% 100%, 40% 20%, 50% 100%, 60% 20%, 75% 100%, 85% 40%, 100% 100%)",
                        boxShadow: "0 0 15px rgba(202,138,4,0.6)",
                      }}
                    />
                    {/* Gems in crown */}
                    <div className="absolute top-4 left-3 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                    <div className="absolute top-3 left-6 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
                    <div className="absolute top-4 right-3 w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_#a855f7]" />
                  </div>
                  {/* Main form - shadowy mass */}
                  <div
                    className="absolute top-4 left-1/2 -translate-x-1/2 w-18 h-16 rounded-full"
                    style={{
                      width: 72,
                      background:
                        "radial-gradient(ellipse at 40% 30%, #374151, #1f2937, #030712)",
                      boxShadow:
                        "0 0 40px rgba(0,0,0,0.8), inset 0 0 20px rgba(139,92,246,0.2)",
                    }}
                  />
                  {/* Multiple eyes */}
                  <div className="absolute top-8 left-6 w-4 h-4 rounded-full bg-gradient-to-b from-red-400 to-red-600 shadow-[0_0_12px_#ef4444]">
                    <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-black" />
                  </div>
                  <div className="absolute top-6 left-12 w-3 h-3 rounded-full bg-gradient-to-b from-red-400 to-red-600 shadow-[0_0_10px_#ef4444]">
                    <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-black" />
                  </div>
                  <div className="absolute top-10 right-8 w-4 h-4 rounded-full bg-gradient-to-b from-red-400 to-red-600 shadow-[0_0_12px_#ef4444]">
                    <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-black" />
                  </div>
                  <div className="absolute top-7 right-5 w-2 h-2 rounded-full bg-gradient-to-b from-red-400 to-red-600 shadow-[0_0_8px_#ef4444]" />
                  {/* Dark tentacles */}
                  <div className="absolute top-16 left-1/2 -translate-x-1/2 w-20 flex justify-around">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-2 rounded-full origin-top"
                        style={{
                          height: 16 + (i % 2) * 6,
                          background: `linear-gradient(to bottom, #1f2937, #030712)`,
                          animation: `tentacle 0.8s ease-in-out ${
                            i * 0.12
                          }s infinite`,
                          boxShadow: "0 0 10px rgba(0,0,0,0.5)",
                        }}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Poseidon - God of the Sea */}
              {boss.type === "poseidon" && (
                <>
                  {/* Trident */}
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                    <div className="relative">
                      {/* Handle */}
                      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-1.5 h-20 bg-gradient-to-b from-amber-400 to-amber-600 rounded-full" />
                      {/* Prongs */}
                      <div className="flex gap-2">
                        <div
                          className="w-1.5 h-10 bg-gradient-to-t from-amber-400 to-amber-200"
                          style={{
                            clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                          }}
                        />
                        <div
                          className="w-2 h-12 bg-gradient-to-t from-amber-400 to-amber-200 -mt-2"
                          style={{
                            clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                          }}
                        />
                        <div
                          className="w-1.5 h-10 bg-gradient-to-t from-amber-400 to-amber-200"
                          style={{
                            clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)",
                          }}
                        />
                      </div>
                      {/* Glow */}
                      <div
                        className="absolute inset-0"
                        style={{
                          filter: "blur(8px)",
                          background:
                            "radial-gradient(circle, rgba(251,191,36,0.4), transparent)",
                        }}
                      />
                    </div>
                  </div>
                  {/* Majestic form */}
                  <div
                    className="absolute top-6 left-1/2 -translate-x-1/2 w-16 h-18 rounded-t-full"
                    style={{
                      height: 72,
                      background:
                        "radial-gradient(ellipse at 40% 20%, #7dd3fc, #0ea5e9, #0369a1)",
                      boxShadow: "0 0 40px rgba(14,165,233,0.6)",
                    }}
                  />
                  {/* Beard */}
                  <div className="absolute top-14 left-1/2 -translate-x-1/2 w-10 flex justify-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-2 rounded-full"
                        style={{
                          height: 10 + Math.abs(i - 2) * 3,
                          background:
                            "linear-gradient(to bottom, #e0f2fe, #bae6fd, #7dd3fc)",
                          animation: `hairWave 1.5s ease-in-out ${
                            i * 0.1
                          }s infinite`,
                        }}
                      />
                    ))}
                  </div>
                  {/* Eyes - divine glow */}
                  <div className="absolute top-10 left-8 w-3 h-3 rounded-full bg-gradient-to-b from-cyan-200 to-cyan-400 shadow-[0_0_15px_#22d3ee]">
                    <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 rounded-full bg-blue-900" />
                  </div>
                  <div className="absolute top-10 right-8 w-3 h-3 rounded-full bg-gradient-to-b from-cyan-200 to-cyan-400 shadow-[0_0_15px_#22d3ee]">
                    <div className="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-blue-900" />
                  </div>
                  {/* Flowing tail/robe */}
                  <div
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-12"
                    style={{
                      background:
                        "linear-gradient(180deg, #0369a1, #0c4a6e, #082f49)",
                      clipPath:
                        "polygon(20% 0%, 80% 0%, 100% 100%, 50% 70%, 0% 100%)",
                      animation: "tailFlow 2s ease-in-out infinite",
                    }}
                  />
                  {/* Divine aura particles */}
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute w-1.5 h-1.5 rounded-full bg-cyan-300"
                      style={{
                        top: 8 + i * 10,
                        left: 2 + (i % 2) * 76,
                        animation: `sparkle 1.5s ease-in-out ${
                          i * 0.3
                        }s infinite`,
                        boxShadow: "0 0 8px #22d3ee",
                      }}
                    />
                  ))}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes bob { 0%, 100% { transform: translate(-50%, -50%) translateY(0); } 50% { transform: translate(-50%, -50%) translateY(-5px); } }
        @keyframes coinSpin { from { transform: rotateY(0deg); } to { transform: rotateY(360deg); } }
        @keyframes gemFloat { 0%, 100% { transform: translateY(0) rotate(-5deg); } 50% { transform: translateY(-5px) rotate(5deg); } }
        @keyframes tailFlow { 0%, 100% { transform: translate(-50%, 0) skewX(0deg); } 50% { transform: translate(-50%, 0) skewX(3deg); } }
        @keyframes sparkle { 0%, 100% { opacity: 0.3; transform: scale(0.8); } 50% { opacity: 1; transform: scale(1.2); } }
        @keyframes propeller { from { transform: translateY(-50%) rotate(0deg); } to { transform: translateY(-50%) rotate(360deg); } }
        @keyframes tentacle { 0%, 100% { transform: rotate(-15deg); } 50% { transform: rotate(15deg); } }
        @keyframes eelWiggle { 0%, 100% { transform: scaleX(1) translateX(0); } 50% { transform: scaleX(0.95) translateX(2px); } }
        @keyframes hairWave { 0%, 100% { transform: rotate(-8deg); } 50% { transform: rotate(8deg); } }
        @keyframes bubbleStream { 
          0% { transform: translateX(0); opacity: 0.6; } 
          100% { transform: translateX(-20px); opacity: 0; } 
        }
      `}</style>
    </div>
  );
};
