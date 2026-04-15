import Head from 'next/head';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { PROFILE_PHOTO } from '../src/constants/publicAssets';
import profileFlipPhoto from '../IMG_9186.jpeg';

const BIRTHDAY_MESSAGE =
  '給愛麗絲:\n愛麗絲生日大大大快樂！嘻嘻希望你喜歡接下來的這些，（也謝謝你給我不想讀期末可以做的東西（？\n不知道有沒有喜歡但其實重點是 我愛你🫶';

const HAPPY_BIRTHDAY_AUDIO_SRC =
  process.env.NEXT_PUBLIC_HAPPY_BIRTHDAY_AUDIO_URL?.trim() || '/Happy-Birthday.m4a';

const GIFT_PHOTO_SRC = '/images/Alice/IMG_9483.JPG';
const GIFT_FOR_YOU_IMAGE_SRC = '/images/Alice/messageImage_1776111276767.jpg';
const GIFT_HAT_DEFAULT_POS = { x: 0.26, y: 0.5 };

const GIFT_HAT_OPTIONS = [
  { id: 'h1', src: '/images/gift-hats/alice-gift-hat-01.png', label: 'Sky stars' },
  { id: 'h2', src: '/images/gift-hats/alice-gift-hat-02.png', label: 'Outline' },
  { id: 'h3', src: '/images/gift-hats/alice-gift-hat-03.png', label: 'Candy stripe' },
  { id: 'h4', src: '/images/gift-hats/alice-gift-hat-04.png', label: 'Classic' },
  { id: 'h5', src: '/images/gift-hats/alice-gift-hat-05.png', label: 'Sunny' },
  { id: 'h6', src: '/images/gift-hats/alice-gift-hat-06.png', label: 'Sage' },
  { id: 'h7', src: '/images/gift-hats/alice-gift-hat-07.png', label: 'Coral' },
];

/**
 * Photo-local normalized rect where a drop counts as “on her head” (IMG_9483).
 * Tight on purpose: excludes top/left white space and edges — only ~face/hair band.
 */
const GIFT_HEAD_DROP = { x0: 0.38, x1: 0.74, y0: 0.30, y1: 0.58 };

function getGiftHatHomePos() {
  if (typeof window === 'undefined') return GIFT_HAT_DEFAULT_POS;
  return window.matchMedia('(max-width: 640px)').matches
    ? { x: 0.5, y: 0.13 }
    : GIFT_HAT_DEFAULT_POS;
}

let aliceBdBirthdayAudioStarted = false;

async function sendBirthdayWishToOwner(code, wishText, slot) {
  if (slot !== 1 && slot !== 2) return;
  const c = String(code).replace(/\D/g, '').slice(0, 4);
  if (c.length !== 4) return;
  try {
    await fetch('/api/birthday-wish', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: c, wish: wishText, slot }),
    });
  } catch {
    // ignore — wish still saved locally
  }
}

function EducationUnlockErrorBubble({ message }) {
  if (!message) return null;
  return (
    <div className="education-unlock-error-wrap" role="alert">
      <p className="education-unlock-error education-unlock-error--bubble">
        <span className="education-unlock-error-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
              stroke="currentColor"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <path d="M12 8v5" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
            <circle cx="12" cy="16.75" r="1" fill="currentColor" />
          </svg>
        </span>
        <span>{message}</span>
      </p>
    </div>
  );
}

export default function AliceBirthdayPage() {
  const [dateDigits, setDateDigits] = useState(['', '', '', '']);
  const [typedLen, setTypedLen] = useState(0);
  const [isCheckingCode, setIsCheckingCode] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [unlockError, setUnlockError] = useState('');
  const [ageDigits, setAgeDigits] = useState(['', '']);
  const [isAgeUnlocked, setIsAgeUnlocked] = useState(false);
  const [ageSoundGateOk, setAgeSoundGateOk] = useState(false);
  const [ageError, setAgeError] = useState('');
  const [birthdayWishInput, setBirthdayWishInput] = useState('');
  const [birthdayWishes, setBirthdayWishes] = useState([]);
  const [wishCelebration, setWishCelebration] = useState(false);
  const [birthdayGiftUnlocked, setBirthdayGiftUnlocked] = useState(false);
  const [giftHatPos, setGiftHatPos] = useState(GIFT_HAT_DEFAULT_POS);
  const [giftHatDragging, setGiftHatDragging] = useState(false);
  const [giftHatPlaced, setGiftHatPlaced] = useState(false);
  const [giftHatChoiceId, setGiftHatChoiceId] = useState(GIFT_HAT_OPTIONS[0].id);
  const [blownFlameCount, setBlownFlameCount] = useState(0);
  const [flyingFlames, setFlyingFlames] = useState([]);
  const inputRefs = useRef([]);
  const ageInputRefs = useRef([]);
  const giftStageRef = useRef(null);
  const giftPhotoRef = useRef(null);
  const giftHatPosRef = useRef(GIFT_HAT_DEFAULT_POS);
  const prevBirthdayGiftUnlocked = useRef(null);
  const [storageHydrated, setStorageHydrated] = useState(false);
  /** Fetched from /api/timeline-notes after unlock; not in the JS bundle */
  const [timelineNotes, setTimelineNotes] = useState(null);
  const [timelineRows, setTimelineRows] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('alice-bd-v1');
      if (raw) {
        const data = JSON.parse(raw);
        if (data.v === 1) {
          if (typeof data.isUnlocked === 'boolean') setIsUnlocked(data.isUnlocked);
          if (Array.isArray(data.dateDigits) && data.dateDigits.length === 4) {
            setDateDigits(data.dateDigits.map((d) => (typeof d === 'string' ? d.slice(-1) : '')));
          }
          if (typeof data.isAgeUnlocked === 'boolean') setIsAgeUnlocked(data.isAgeUnlocked);
          if (Array.isArray(data.ageDigits) && data.ageDigits.length === 2) {
            setAgeDigits(data.ageDigits.map((d) => (typeof d === 'string' ? d.slice(-1) : '')));
          }
          if (typeof data.ageSoundGateOk === 'boolean') {
            setAgeSoundGateOk(data.ageSoundGateOk);
          } else if (data.isAgeUnlocked) {
            setAgeSoundGateOk(true);
          }
          if (Array.isArray(data.birthdayWishes)) {
            const wishes = data.birthdayWishes.filter(
              (w) => w && typeof w.text === 'string' && typeof w.id === 'string',
            );
            setBirthdayWishes(wishes);
            const n = wishes.length;
            const b =
              typeof data.blownFlameCount === 'number' ? data.blownFlameCount : n;
            setBlownFlameCount(Math.min(3, Math.max(b, n)));
            if (wishes.length >= 3) {
              setBirthdayGiftUnlocked(true);
            } else if (typeof data.birthdayGiftUnlocked === 'boolean') {
              setBirthdayGiftUnlocked(data.birthdayGiftUnlocked);
            }
          } else {
            if (typeof data.blownFlameCount === 'number') {
              setBlownFlameCount(Math.min(3, data.blownFlameCount));
            }
            if (typeof data.birthdayGiftUnlocked === 'boolean') {
              setBirthdayGiftUnlocked(data.birthdayGiftUnlocked);
            }
          }
          if (typeof data.birthdayWishInput === 'string') {
            setBirthdayWishInput(data.birthdayWishInput);
          }
          if (
            data.giftHatPos &&
            typeof data.giftHatPos.x === 'number' &&
            typeof data.giftHatPos.y === 'number'
          ) {
            const x = Math.min(0.97, Math.max(0.03, data.giftHatPos.x));
            const y = Math.min(0.97, Math.max(0.03, data.giftHatPos.y));
            const pos = { x, y };
            setGiftHatPos(pos);
            giftHatPosRef.current = pos;
          }
          if (typeof data.giftHatPlaced === 'boolean') {
            setGiftHatPlaced(data.giftHatPlaced);
          }
          if (
            typeof data.giftHatChoiceId === 'string' &&
            GIFT_HAT_OPTIONS.some((o) => o.id === data.giftHatChoiceId)
          ) {
            setGiftHatChoiceId(data.giftHatChoiceId);
          }
        }
      }
    } catch {
      // ignore bad storage
    }
    setStorageHydrated(true);
  }, []);

  useEffect(() => {
    if (!storageHydrated) return;
    try {
      localStorage.setItem(
        'alice-bd-v1',
        JSON.stringify({
          v: 1,
          isUnlocked,
          dateDigits,
          isAgeUnlocked,
          ageDigits,
          ageSoundGateOk,
          birthdayWishes,
          blownFlameCount: Math.min(3, blownFlameCount),
          birthdayWishInput,
          birthdayGiftUnlocked,
          giftHatPos,
          giftHatPlaced,
          giftHatChoiceId,
        }),
      );
    } catch {
      // ignore quota / private mode
    }
  }, [
    storageHydrated,
    isUnlocked,
    dateDigits,
    isAgeUnlocked,
    ageDigits,
    ageSoundGateOk,
    birthdayWishes,
    blownFlameCount,
    birthdayWishInput,
    birthdayGiftUnlocked,
    giftHatPos,
    giftHatPlaced,
    giftHatChoiceId,
  ]);

  useEffect(() => {
    if (isUnlocked) {
      setTypedLen(BIRTHDAY_MESSAGE.length);
      return;
    }
    const id = window.setInterval(() => {
      setTypedLen((prev) => {
        if (prev >= BIRTHDAY_MESSAGE.length) {
          window.clearInterval(id);
          return prev;
        }
        return prev + 1;
      });
    }, 55);

    return () => window.clearInterval(id);
  }, [isUnlocked]);

  useEffect(() => {
    const enteredCode = dateDigits.join('');
    if (enteredCode.length !== 4 || isUnlocked) return;

    const verifyCode = async () => {
      setIsCheckingCode(true);
      setUnlockError('');
      try {
        const res = await fetch('/api/unlock-anniversary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: enteredCode }),
        });
        const data = await res.json();
        if (data?.ok) {
          setIsUnlocked(true);
          setShowConfetti(true);
          setUnlockError('');
          return;
        }
        setUnlockError('Not this date, try again.');
      } catch {
        setUnlockError('Something went wrong. Please try again.');
      } finally {
        setIsCheckingCode(false);
      }
    };

    verifyCode();
  }, [dateDigits, isUnlocked]);

  useEffect(() => {
    if (!showConfetti) return;
    // Wait until the slowest piece finishes falling off-screen (max delay + max duration), then unmount.
    const id = window.setTimeout(() => {
      setShowConfetti(false);
    }, 7200);
    return () => window.clearTimeout(id);
  }, [showConfetti]);

  useEffect(() => {
    if (!wishCelebration) return;
    const id = window.setTimeout(() => {
      setWishCelebration(false);
      setBirthdayGiftUnlocked(true);
    }, 8800);
    return () => window.clearTimeout(id);
  }, [wishCelebration]);

  useEffect(() => {
    if (!storageHydrated || !isUnlocked) {
      setTimelineNotes(null);
      return;
    }
    const code = dateDigits.join('');
    if (code.length !== 4) return;

    let cancelled = false;

    (async () => {
      try {
        const res = await fetch('/api/timeline-notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        });
        if (cancelled) return;
        if (!res.ok) {
          setTimelineNotes({});
          return;
        }
        const data = await res.json();
        if (
          data?.ok &&
          data.notes &&
          typeof data.notes === 'object' &&
          data.notes !== null &&
          !Array.isArray(data.notes)
        ) {
          setTimelineNotes(data.notes);
        } else {
          setTimelineNotes({});
        }
      } catch {
        if (!cancelled) setTimelineNotes({});
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [storageHydrated, isUnlocked, dateDigits]);

  useEffect(() => {
    if (!storageHydrated || !isUnlocked) {
      setTimelineRows([]);
      return;
    }
    const code = dateDigits.join('');
    if (code.length !== 4) return;

    let cancelled = false;

    (async () => {
      try {
        const res = await fetch('/api/timeline-photos', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code }),
        });
        if (cancelled) return;
        if (!res.ok) {
          setTimelineRows([]);
          return;
        }
        const data = await res.json();
        if (data?.ok && Array.isArray(data.timelineRows)) {
          setTimelineRows(data.timelineRows);
        } else {
          setTimelineRows([]);
        }
      } catch {
        if (!cancelled) setTimelineRows([]);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [storageHydrated, isUnlocked, dateDigits]);

  useEffect(() => {
    if (!storageHydrated) return;
    const prev = prevBirthdayGiftUnlocked.current;

    if (!birthdayGiftUnlocked) {
      giftHatPosRef.current = GIFT_HAT_DEFAULT_POS;
      setGiftHatPos(GIFT_HAT_DEFAULT_POS);
      setGiftHatPlaced(false);
      setGiftHatDragging(false);
      setGiftHatChoiceId(GIFT_HAT_OPTIONS[0].id);
    } else if (prev === false) {
      const home = getGiftHatHomePos();
      giftHatPosRef.current = home;
      setGiftHatPos(home);
      setGiftHatPlaced(false);
      setGiftHatDragging(false);
    }

    prevBirthdayGiftUnlocked.current = birthdayGiftUnlocked;
  }, [birthdayGiftUnlocked, storageHydrated]);

  const handleDigitChange = (index, rawValue) => {
    const digit = rawValue.replace(/\D/g, '').slice(-1);
    setUnlockError('');
    setDateDigits((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index, event) => {
    if (event.key === 'Backspace') {
      if (dateDigits[index]) {
        setDateDigits((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setDateDigits((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
      }
      return;
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
      return;
    }

    if (event.key === 'ArrowRight' && index < 3) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleAgeSoundGateClick = async () => {
    setAgeError('');
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        setAgeSoundGateOk(true);
        return;
      }
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0.12;
      osc.type = 'sine';
      osc.frequency.value = 784;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
      setAgeSoundGateOk(true);
      window.setTimeout(() => {
        try {
          ctx.close();
        } catch {
          // ignore
        }
      }, 400);
    } catch {
      setAgeError('Could not play the test sound. Please tap again or check your browser audio settings.');
    }
  };

  const handleAgeUnlock = async () => {
    if (!ageSoundGateOk) return;
    const digits = ageDigits.join('');
    if (digits.length !== 2) {
      return;
    }
    setAgeError('');
    try {
      const res = await fetch('/api/unlock-age', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ age: digits }),
      });
      const data = await res.json();
      if (data?.ok) {
        setIsAgeUnlocked(true);
        setAgeError('');
        return;
      }
      setAgeError('Not correct, try again.');
    } catch {
      setAgeError('Something went wrong. Please try again.');
    }
  };

  const handleAgeDigitChange = (index, rawValue) => {
    const digit = rawValue.replace(/\D/g, '').slice(-1);
    setAgeError('');
    setAgeDigits((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });
    if (digit && index < 1) {
      ageInputRefs.current[index + 1]?.focus();
    }
  };

  const handleAgeDigitKeyDown = (index, event) => {
    if (event.key === 'Backspace') {
      if (ageDigits[index]) {
        setAgeDigits((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        ageInputRefs.current[index - 1]?.focus();
        setAgeDigits((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
      }
      return;
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      ageInputRefs.current[index - 1]?.focus();
      return;
    }

    if (event.key === 'ArrowRight' && index < 1) {
      event.preventDefault();
      ageInputRefs.current[index + 1]?.focus();
    }
  };

  useEffect(() => {
    if (!ageSoundGateOk) return;
    const enteredAge = ageDigits.join('');
    if (enteredAge.length !== 2 || isAgeUnlocked) return;
    handleAgeUnlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ageDigits, isAgeUnlocked, ageSoundGateOk]);

  useEffect(() => {
    if (!isAgeUnlocked) return;
    if (aliceBdBirthdayAudioStarted) return;
    aliceBdBirthdayAudioStarted = true;
    const audio = new Audio(HAPPY_BIRTHDAY_AUDIO_SRC);
    audio.loop = false;
    void audio.play().catch(() => {});
  }, [isAgeUnlocked]);

  const handleBirthdayWishChange = (event) => {
    const next = event.target.value;
    if (next.length === 0) {
      setBirthdayWishInput('');
      setBirthdayWishes([]);
      setWishCelebration(false);
      setBirthdayGiftUnlocked(false);
      setBlownFlameCount(0);
      setFlyingFlames([]);
      return;
    }
    setBirthdayWishInput(next);
  };

  const handleBirthdayWishKeyDown = (event) => {
    if (event.key !== 'Enter') return;
    if (event.nativeEvent.isComposing) return;
    event.preventDefault();

    const trimmed = birthdayWishInput.trim();
    const isThirdSlot = birthdayWishes.length === 2;

    if (isThirdSlot) {
      setBirthdayWishes((prev) => [
        ...prev,
        {
          id: `wish-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          text: trimmed || '(secret)',
        },
      ]);
      setBirthdayWishInput('');
      setWishCelebration(true);
      setBlownFlameCount((c) => {
        if (c >= 3) return c;
        const flameIndex = c;
        setFlyingFlames((prev) => [
          ...prev,
          {
            id: `flame-${Date.now()}-${Math.random().toString(36).slice(2)}`,
            flameIndex,
            isFinale: flameIndex === 2,
          },
        ]);
        return c + 1;
      });
      return;
    }

    if (!trimmed) return;

    const slotNumber = birthdayWishes.length + 1;
    if (slotNumber === 1 || slotNumber === 2) {
      void sendBirthdayWishToOwner(dateDigits.join(''), trimmed, slotNumber);
    }

    setBirthdayWishes((prev) => [
      ...prev,
      { id: `wish-${Date.now()}-${Math.random().toString(36).slice(2)}`, text: trimmed },
    ]);
    setBirthdayWishInput('');

    setBlownFlameCount((c) => {
      if (c >= 3) return c;
      const flameIndex = c;
      setFlyingFlames((prev) => [
        ...prev,
        {
          id: `flame-${Date.now()}-${Math.random().toString(36).slice(2)}`,
          flameIndex,
          isFinale: flameIndex === 2,
        },
      ]);
      return c + 1;
    });
  };

  const removeFlyingFlame = (id) => {
    setFlyingFlames((prev) => prev.filter((f) => f.id !== id));
  };

  const handleGiftHatPointerDown = (e) => {
    if (giftHatPlaced) return;
    e.preventDefault();
    setGiftHatDragging(true);

    const pointInHeadZone = (px, py, pr) =>
      px >= pr.left + pr.width * GIFT_HEAD_DROP.x0 &&
      px <= pr.left + pr.width * GIFT_HEAD_DROP.x1 &&
      py >= pr.top + pr.height * GIFT_HEAD_DROP.y0 &&
      py <= pr.top + pr.height * GIFT_HEAD_DROP.y1;

    const onMove = (ev) => {
      const stage = giftStageRef.current;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      const pos = {
        x: Math.min(0.97, Math.max(0.03, x)),
        y: Math.min(0.97, Math.max(0.03, y)),
      };
      giftHatPosRef.current = pos;
      setGiftHatPos(pos);
    };

    const onUp = (ev) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      setGiftHatDragging(false);

      const stage = giftStageRef.current;
      const photo = giftPhotoRef.current;
      const home = getGiftHatHomePos();
      if (!stage || !photo) {
        giftHatPosRef.current = home;
        setGiftHatPos(home);
        setGiftHatPlaced(false);
        return;
      }

      const sr = stage.getBoundingClientRect();
      const pr = photo.getBoundingClientRect();
      const { clientX, clientY } = ev;
      const hatCx = sr.left + giftHatPosRef.current.x * sr.width;
      const hatCy = sr.top + giftHatPosRef.current.y * sr.height;

      const overHead =
        pointInHeadZone(clientX, clientY, pr) && pointInHeadZone(hatCx, hatCy, pr);

      if (overHead) {
        const x = (ev.clientX - sr.left) / sr.width;
        const y = (ev.clientY - sr.top) / sr.height;
        const pos = {
          x: Math.min(0.97, Math.max(0.03, x)),
          y: Math.min(0.97, Math.max(0.03, y)),
        };
        giftHatPosRef.current = pos;
        setGiftHatPlaced(true);
        setGiftHatPos(pos);
      } else {
        giftHatPosRef.current = home;
        setGiftHatPlaced(false);
        setGiftHatPos(home);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const selectedGiftHat =
    GIFT_HAT_OPTIONS.find((o) => o.id === giftHatChoiceId) ?? GIFT_HAT_OPTIONS[0];

  return (
    <>
      <Head>
        <title>Happy Birthday Alice | Yi-An (Kimi) Chu</title>
        <meta name="description" content="A little birthday page." />
      </Head>
      <div className={`App landing-root alice-bd-page${isUnlocked ? ' alice-bd-page--unlocked' : ''}`}>
        {showConfetti && (
          <div className="unlock-confetti" aria-hidden="true">
            {Array.from({ length: 36 }).map((_, idx) => (
              <span
                key={idx}
                className="unlock-confetti-piece"
                style={{
                  left: `${(idx * 97) % 100}%`,
                  animationDelay: `${(idx % 12) * 0.14}s`,
                  animationDuration: `${3.1 + (idx % 7) * 0.22}s`,
                }}
              />
            ))}
          </div>
        )}
        {wishCelebration && (
          <div className="wish-confetti" aria-hidden="true">
            {Array.from({ length: 48 }).map((_, idx) => (
              <span
                key={idx}
                className={`wish-confetti-piece wish-confetti-piece--t${idx % 6}`}
                style={{
                  left: `${(idx * 73) % 100}%`,
                  animationDelay: `${(idx % 14) * 0.06}s`,
                  animationDuration: `${2.4 + (idx % 8) * 0.18}s`,
                }}
              />
            ))}
          </div>
        )}
        <main className="landing-shell">
          <section className="landing-section">
            <h2>Happy Birthday!</h2>
            <div className="about-layout about-flat">
              <div className="about-image-wrap">
                <span className="about-profile-coin" aria-hidden="true">
                  <span className="about-profile-coin-inner" style={{ transform: 'rotateY(180deg)' }}>
                    <span className="about-profile-face about-profile-face-front">
                      <Image
                        src={PROFILE_PHOTO}
                        alt="Yi-An (Kimi) Chu profile"
                        width={112}
                        height={112}
                        className="about-profile-image"
                      />
                    </span>
                    <span className="about-profile-face about-profile-face-back">
                      <Image
                        src={profileFlipPhoto}
                        alt="Yi-An (Kimi) Chu alternate profile"
                        width={112}
                        height={112}
                        className="about-profile-image"
                      />
                    </span>
                  </span>
                </span>
              </div>
              <div className="about-copy about-copy--typing">
                <p>
                  {BIRTHDAY_MESSAGE.slice(0, typedLen)}
                  {typedLen < BIRTHDAY_MESSAGE.length && (
                    <span className="about-typing-cursor" aria-hidden="true" />
                  )}
                </p>
              </div>
            </div>
          </section>
          <section className="landing-section education-section">
            <h2 className="education-section-title">When is our anniversary?</h2>
            <div className="education-split education-split-empty">
              <div className="education-date-grid" role="group" aria-label="Enter date as MMDD">
                {[0, 1, 2, 3].map((idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    className={`education-date-digit education-date-digit-${idx + 1}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    aria-label={idx < 2 ? `Month digit ${idx + 1}` : `Day digit ${idx - 1}`}
                    value={dateDigits[idx]}
                    disabled={isUnlocked || isCheckingCode}
                    onChange={(event) => handleDigitChange(idx, event.target.value)}
                    onKeyDown={(event) => handleDigitKeyDown(idx, event)}
                  />
                ))}
                <span className="education-date-divider" aria-hidden="true">
                  /
                </span>
              </div>
              <EducationUnlockErrorBubble message={unlockError} />
            </div>
          </section>
          {isUnlocked && (
            <section className="landing-section unlocked-section">
              <h2>Oh wow its been 10 years</h2>
              <div className="alice-timeline">
                {timelineRows
                  .filter((row) => Array.isArray(row.photos) && row.photos[0]?.src)
                  .map((row, idx) => {
                  const note =
                    timelineNotes != null ? String(timelineNotes[row.year] ?? '').trim() : '';
                  return (
                    <div key={row.year} className="alice-timeline-item">
                      <div
                        className={`alice-timeline-row ${idx % 2 === 0 ? 'is-year-left' : 'is-year-right'}`}
                      >
                        <div className="alice-timeline-year-stack">
                          <div className="alice-timeline-year">
                            <span>{row.year}</span>
                          </div>
                          {note ? <p className="alice-timeline-note">{note}</p> : null}
                        </div>
                        <figure className="alice-timeline-photo">
                          <Image
                            src={row.photos[0].src}
                            alt={row.photos[0].file}
                            width={420}
                            height={300}
                            className="alice-timeline-image"
                            unoptimized
                          />
                        </figure>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="age-unlock-wrap">
                <h2 className="education-section-title age-unlock-title">How Old Are You?</h2>
                {!isAgeUnlocked && (
                  <p className="age-unlock-volume-hint">
                    turn on the volume first so that can hear note first pls
                  </p>
                )}
                <div className="education-split education-split-empty age-unlock-input-shell">
                  {isAgeUnlocked ? (
                    <div className="age-unlock-done" aria-live="polite">
                      <span className="age-unlock-done-digits">{ageDigits.join('')}</span>
                      <span className="age-unlock-done-label">為什麼好像有點老（？</span>
                    </div>
                  ) : !ageSoundGateOk ? (
                    <button
                      type="button"
                      className="age-unlock-sound-btn"
                      onClick={handleAgeSoundGateClick}
                      aria-label="Play a short test sound to continue"
                    >
                      聽得見嗎 — 點我一下
                    </button>
                  ) : (
                    <div className="age-date-grid" role="group" aria-label="Enter two digit age">
                      {[0, 1].map((idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            ageInputRefs.current[idx] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          className="education-date-digit age-date-digit"
                          aria-label={`Age digit ${idx + 1}`}
                          value={ageDigits[idx]}
                          onChange={(event) => handleAgeDigitChange(idx, event.target.value)}
                          onKeyDown={(event) => handleAgeDigitKeyDown(idx, event)}
                        />
                      ))}
                    </div>
                  )}
                </div>
                <EducationUnlockErrorBubble message={ageError} />
              </div>

              {isAgeUnlocked && (
                <div
                  className={`birthday-cake-section${wishCelebration ? ' birthday-cake-section--windy' : ''}`}
                >
                  <h2>Time to Blow Out the Candles</h2>
                  <div className="birthday-cake-layout">
                    <div className="birthday-cake-photo-wrap">
                      <Image
                        src="/api/cake-image"
                        alt="Birthday cake"
                        width={720}
                        height={500}
                        className="birthday-cake-photo"
                        unoptimized
                      />
                      <span
                        className={`cake-flame flame-one${blownFlameCount > 0 ? ' cake-flame--out' : ''}`}
                        aria-hidden="true"
                      >
                        🔥
                      </span>
                      <span
                        className={`cake-flame flame-two${blownFlameCount > 1 ? ' cake-flame--out' : ''}`}
                        aria-hidden="true"
                      >
                        🔥
                      </span>
                      <span
                        className={`cake-flame flame-three${blownFlameCount > 2 ? ' cake-flame--out' : ''}`}
                        aria-hidden="true"
                      >
                        🔥
                      </span>
                      {flyingFlames.map(({ id, flameIndex, isFinale }) => {
                        const posClass =
                          flameIndex === 0 ? 'flame-one' : flameIndex === 1 ? 'flame-two' : 'flame-three';
                        return (
                          <span
                            key={id}
                            className={`cake-flame cake-flame-fly ${posClass}${
                              isFinale ? ' cake-flame-fly--finale' : ''
                            }`}
                            aria-hidden="true"
                            onAnimationEnd={() => removeFlyingFlame(id)}
                          >
                            🔥
                          </span>
                        );
                      })}
                    </div>
                    <div className="birthday-wish-panel">
                      <p className="birthday-wish-title">
                        {birthdayWishes.length >= 3
                          ? 'hehe yay ur birthday wishes'
                          : 'type down your birthday wishes'}
                      </p>
                      <input
                        type="text"
                        className="birthday-wish-input"
                        value={birthdayWishInput}
                        onChange={handleBirthdayWishChange}
                        onKeyDown={handleBirthdayWishKeyDown}
                        placeholder={
                          birthdayWishes.length === 2
                            ? 'third one keep in your heart'
                            : 'Write your wish here…'
                        }
                        disabled={birthdayWishes.length >= 3}
                        aria-label={
                          birthdayWishes.length >= 3
                            ? 'Wish box complete. You added three wishes.'
                            : 'Type your birthday wish. Press Enter up to three times to blow out each candle.'
                        }
                      />
                      {birthdayWishes.length > 0 && (
                        <ul className="birthday-wish-list" aria-label="Your wishes">
                          {birthdayWishes.map((wish, index) => (
                            <li key={wish.id} className="birthday-wish-list-item">
                              {index === 2 ? '這個第三個是放在心裡的秘密' : wish.text}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {birthdayGiftUnlocked && (
                <section
                  className="landing-section alice-bd-gift-section"
                  aria-live="polite"
                >
                  <h2 className="education-section-title alice-bd-gift-title">Birthday Gift</h2>
                  <p className="alice-bd-gift-copy">
                    Pick a hat you like, then drag it onto your head to unlock birthday gift.
                  </p>
                  <div
                    className="alice-bd-gift-hat-picker"
                    role="radiogroup"
                    aria-labelledby="gift-hat-picker-label"
                  >
                    <p className="alice-bd-gift-hat-picker-legend" id="gift-hat-picker-label">
                      Choose your hat
                    </p>
                    <div className="alice-bd-gift-hat-picker-row">
                      {GIFT_HAT_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          role="radio"
                          aria-checked={giftHatChoiceId === opt.id}
                          className={`alice-bd-gift-hat-thumb${giftHatChoiceId === opt.id ? ' is-selected' : ''}`}
                          onClick={() => {
                            if (giftHatDragging) return;
                            setGiftHatChoiceId(opt.id);
                          }}
                          disabled={giftHatDragging}
                          aria-label={opt.label}
                        >
                          <Image
                            src={opt.src}
                            alt=""
                            width={56}
                            height={56}
                            className="alice-bd-gift-hat-thumb-img"
                            draggable={false}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="alice-bd-gift-stage" ref={giftStageRef}>
                    <div className="alice-bd-gift-left-panel">
                      <p className="alice-bd-gift-hint">Hat starts here — drop it on your head →</p>
                    </div>
                    <div className="alice-bd-gift-photo-wrap" ref={giftPhotoRef}>
                      <Image
                        src={GIFT_PHOTO_SRC}
                        alt="Birthday gift photo"
                        width={520}
                        height={680}
                        className="alice-bd-gift-photo"
                        sizes="(max-width: 640px) 92vw, 42vw"
                        priority
                      />
                    </div>
                    <div
                      className={`alice-bd-gift-hat${giftHatDragging ? ' alice-bd-gift-hat--dragging' : ''}${
                        giftHatPlaced ? ' alice-bd-gift-hat--placed' : ''
                      }`}
                      style={{
                        left: `${giftHatPos.x * 100}%`,
                        top: `${giftHatPos.y * 100}%`,
                      }}
                    >
                      <button
                        type="button"
                        className="alice-bd-gift-hat-hit"
                        aria-label="Drag the birthday hat onto her head in the photo"
                        onPointerDown={handleGiftHatPointerDown}
                        disabled={giftHatPlaced}
                      >
                        <Image
                          src={selectedGiftHat.src}
                          alt=""
                          width={96}
                          height={108}
                          className="alice-bd-gift-hat-img"
                          draggable={false}
                        />
                      </button>
                    </div>
                  </div>
                  {giftHatPlaced && (
                    <p className="alice-bd-gift-success" role="status">
                    </p>
                  )}
                </section>
              )}

              {birthdayGiftUnlocked && giftHatPlaced && (
                <section className="landing-section alice-bd-order-clue-section" aria-label="Birthday delivery">
                  <h2 className="education-section-title alice-bd-order-clue-title">For you</h2>
                  <p className="alice-bd-order-clue-caption">
                    {
                      <>
                        這是我那天說要送你的東西希望你喜歡 我真的想了沒有超久但很苦惱
                        {'\n'}
                        <span className="alice-bd-order-clue-nowrap">
                          因為你是真的感覺不太需要什麼東西（好啦需要一個實習跟一台車但這些我沒有辦法
                        </span>                        
                        {'\n'}
                        他應該20號會到貨 至少我訂的時候他是這樣說
                      </>
                    }
                  </p>
                  <div className="alice-bd-order-clue-wrap">
                    <Image
                      src={GIFT_FOR_YOU_IMAGE_SRC}
                      alt="For you"
                      width={960}
                      height={1280}
                      className="alice-bd-order-clue-img"
                      sizes="(max-width: 720px) 94vw, min(960px, 96vw)"
                    />
                  </div>
                </section>
              )}
            </section>
          )}
        </main>
      </div>
    </>
  );
}
