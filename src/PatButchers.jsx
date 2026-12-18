import React, { useState, useEffect, useRef, useContext, createContext } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useVelocity,
  useAnimationFrame,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import {
  Beef,
  Drumstick,
  ChefHat,
  ShoppingBag,
  Plus,
  Minus,
  Flame,
  Clock,
  MapPin,
  Phone,
  ArrowUpRight,
  Sparkles,
  Scale,
  X,
  Upload,
  Languages,
  Megaphone,
  Timer,
  Snowflake,
} from "lucide-react";

/* ──────────────────────────────────────────────────────────────
   PAT BUTCHER'S — Family Butchers, Albert Square, Walford E20
   A fan-made parody one-pager. Not affiliated with the BBC.

   ▸ Images live in ./img/ next to this file. Swap any of them out by
     replacing the file, or point IMG somewhere else.
   ────────────────────────────────────────────────────────────── */
const IMG = "./img/";
const PAT_PHOTO_URL = IMG + "pat-arms.jpg";

const SlangCtx = createContext(false); // false = Cockney, true = plain English

const spring = { type: "spring", stiffness: 380, damping: 22 };
const soft = { type: "spring", stiffness: 120, damping: 20, mass: 0.6 };

/* ───────────────────────── Data ───────────────────────── */

const GLOSSARY = [
  ["Have a butcher's", "Have a look", "butcher's hook"],
  ["Apples and pears", "Stairs"],
  ["Dog and bone", "Phone"],
  ["Bread and honey", "Money"],
  ["Plates of meat", "Feet"],
  ["Loaf of bread", "Head"],
  ["Rosie Lee", "Tea"],
  ["Porky pies", "Lies"],
  ["Adam and Eve", "Believe"],
  ["Boat race", "Face"],
  ["Frog and toad", "Road"],
  ["Jam jar", "Car"],
  ["Lady Godiva", "Fiver"],
  ["Ayrton Senna", "Tenner"],
  ["China plate", "Mate"],
  ["Tea leaf", "Thief"],
  ["Mince pies", "Eyes"],
  ["Barnet Fair", "Hair"],
  ["Whistle and flute", "Suit"],
  ["Army and Navy", "Gravy"],
  ["Pete Tong", "Wrong"],
  ["Scooby Doo", "Clue"],
  ["Hampstead Heath", "Teeth"],
  ["Uncle Ted", "Bed"],
  ["Trouble and strife", "Wife"],
];


const PRODUCTS = [
  {
    id: "ribeye",
    s: "The Queen Vic Ribeye",
    p: "28-day dry-aged ribeye",
    ds: "Marbled like the Barnet Fair on a Saturday night, cut thick enough to stop a door. The dog-end on the paper is Ian's. It is not included. He's been spoken to.",
    dp: "Heavily marbled, hand-cut to 3cm, aged four weeks on the bone. The cigarette end on the paper is Ian's and is not part of the product. He's been spoken to.",
    price: 18.5,
    unit: "each · 350g",
    tag: "PAT'S PICK",
    icon: "steak",
    tone: ["#ff2d55", "#ff7a18", "#5b0014"],
    img: IMG + "ribeye.jpg",
  },
  {
    id: "belly",
    s: "Apples & Pears Pork Belly",
    p: "Pork belly, apple & pear stuffing",
    ds: "A touch green round the gills, like Ian after a pint. Half price, no refunds, and give it a sniff before you carry it up the apples and pears.",
    dp: "Rolled pork belly, slightly past its best and a little green at the edges. Half price, no refunds. Smell it before you buy.",
    price: 7,
    unit: "per roll · was £14",
    tag: "REDUCED (FOR A REASON)",
    icon: "belly",
    tone: ["#ff7a18", "#ffd166", "#4a1600"],
    img: IMG + "belly.jpg",
  },
  {
    id: "bangers",
    s: "Ian's Bangers (Honest, Guv)",
    p: "Pork & sage sausages, pack of 6",
    ds: "Ian swears it's his own recipe. It's Pat's nan's. Comes with Ian's ashtray on the side, free of charge. Do not eat the ashtray.",
    dp: "Coarse-ground pork, sage and white pepper. Ian's ashtray is shown for scale and is not for eating.",
    price: 6.5,
    unit: "pack of 6",
    tag: "BEST SELLER",
    icon: "sausage",
    tone: ["#e11d48", "#fb7185", "#3b0010"],
    img: IMG + "bangers.jpg",
  },
  {
    id: "mince",
    s: "Mince Pies (Not Them Ones)",
    p: "Steak mince, 500g",
    ds: "Not the festive kind, and not the ones in your boat race. This mince has seen things. Pat calls it 'characterful'. Environmental Health called it something else.",
    dp: "Steak mince that has been in the fridge a while. Pat calls it 'characterful'. Environmental Health disagrees.",
    price: 3.5,
    unit: "500g · ish",
    tag: "BEEN IN A WHILE",
    icon: "mince",
    tone: ["#be123c", "#f97316", "#2a0008"],
    img: IMG + "mince.jpg",
  },
  {
    id: "lamb",
    s: "Boat Race Lamb Shoulder",
    p: "Slow-roast lamb shoulder",
    ds: "Hot-smoked on the block over one of Ian's roll-ups. He calls it artisan. Pat calls it a disciplinary. Falls apart like his business plans.",
    dp: "Bone-in lamb shoulder, about 2kg, with a hint of smoke from Ian's cigarette. He calls it artisan. Pat calls it a disciplinary.",
    price: 24,
    unit: "approx 2kg · serves 6",
    tag: "SLOW ROAST",
    icon: "lamb",
    tone: ["#fb7185", "#fdba74", "#3b0a12"],
    img: IMG + "lamb.jpg",
  },
  {
    id: "turkey",
    s: "Christmas Cracker Crown",
    p: "Free-range turkey crown",
    ds: "Free-range, Christmas cracker thrown in, and only a little bit waxy. That's a dog-end in the tray, not a sprig of anything. Order by the 22nd, love.",
    dp: "Free-range turkey crown with a free Christmas cracker. Slightly waxy. The cigarette end in the tray is not a garnish. Order by 22 December.",
    price: 42,
    unit: "serves 6–8",
    tag: "XMAS · ORDER BY 22 DEC",
    icon: "turkey",
    tone: ["#f59e0b", "#ef4444", "#2b0a00"],
    img: IMG + "turkey.jpg",
  },
];

const CHAPTERS = [
  {
    n: "I",
    eyebrow: "SOURCING · 40 MILES OF FROG & TOAD",
    ts: "Straight from the farm. No porky pies.",
    tp: "Straight from the farm. No lies.",
    bs: "Every carcass comes from three family farms out past Epping: grass-fed, slow-grown, and driven in by Pat's cousin in his jam jar every Tuesday at five in the morning. Ian was meant to go with him once. He overslept. Twice.",
    bp: "Every carcass comes from three family farms out past Epping: grass-fed, slow-grown, and driven in by Pat's cousin every Tuesday at 5am. Ian was meant to go with him once. He overslept. Twice.",
    stat: ["3", "family farms"],
    img: IMG + "pat-counter.jpg",
    cap: "Pat at the counter, sizing you up",
    stat2: ["0", "middlemen"],
  },
  {
    n: "II",
    eyebrow: "THE WEIGH-IN · BRASS SCALES · PENCIL BEHIND THE EAR",
    ts: "Honest weights. No thumb on the scales.",
    tp: "Honest weights. No thumb on the scales.",
    bs: "Every order goes on Pat's old brass scales and gets totted up in pencil. No porky pies, no funny business, and if the needle wobbles she weighs it again. Ian once tried to sell a sausage by the inch. Once.",
    bp: "Every order goes on Pat's old brass scales and gets added up in pencil. No lies, no funny business, and if the needle wobbles she weighs it again. Ian once tried to sell a sausage by the inch. Once.",
    stat: ["28", "days dry-aged"],
    stat2: ["0g", "thumb on the scales"],
    img: IMG + "pat-scales.jpg",
    cap: "The weigh-in. Pencil stays behind the ear",
  },
  {
    n: "III",
    eyebrow: "HAND-CUT · TO ORDER · WHILE YOU WAIT",
    ts: "Cut while you wait. Wrapped while Ian watches.",
    tp: "Cut while you wait. Wrapped while Ian watches.",
    bs: "Pat cuts every order by hand, to your thickness, on a block older than half of Walford. Ian holds the paper. On a good day he holds it the right way up. Pull up your plates of meat and have a butcher's.",
    bp: "Pat cuts every order by hand, to your thickness, on a block older than half of Walford. Ian holds the paper. On a good day he holds it the right way up. Take a seat and have a look.",
    stat: ["40", "years on the block"],
    img: IMG + "pat-cleaver.jpg",
    cap: "The chop. Stand well back",
    stat2: ["1", "apprentice (on probation)"],
  },
];

const IAN_EXCUSES = [
  "“Coming, Pat!” (He is not coming.)",
  "Ian's out the back sketching another café idea on a sausage wrapper.",
  "Ian's on the dog and bone to his accountant. Again.",
  "Ian's polishing the bacon slicer. With his sleeve.",
  "Ian says he's ‘consulting’ on the bangers. He's eating one.",
  "Ian's stuck halfway up the apples and pears with a side of pork.",
  "Ian was here a minute ago. Haven't got a Scooby where he's gone.",
  "Ian's counting the bread and honey. He's on £3.40 and lost.",
  "Ian's telling a customer he invented the sausage roll.",
];

const NAV = [
  ["home", "Shop"],
  ["story", "Story"],
  ["counter", "Counter"],
  ["round-back", "Extras"],
  ["debts", "Debts"],
  ["visit", "Visit"],
];

/* ───────────────────────── Helpers ───────────────────────── */

const gbp = (n) => "£" + n.toFixed(2);

function slangMoney(amount) {
  const pence = Math.round(amount * 100);
  const tens = Math.floor(pence / 1000);
  const fives = Math.floor((pence % 1000) / 500);
  const rest = (pence - tens * 1000 - fives * 500) / 100;
  const parts = [];
  if (tens) parts.push(`${tens === 1 ? "an" : tens} Ayrton Senna${tens > 1 ? "s" : ""}`);
  if (fives) parts.push(`${fives === 1 ? "a" : fives} Lady Godiva${fives > 1 ? "s" : ""}`);
  if (rest > 0) parts.push(`${gbp(rest)} in shrapnel`);
  if (!parts.length) return "Nothing yet, love";
  if (parts.length === 1) return parts[0];
  return parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
}

const mesh = ([a, b, c]) =>
  `radial-gradient(at 18% 22%, ${a} 0, transparent 55%), radial-gradient(at 85% 25%, ${b}aa 0, transparent 50%), radial-gradient(at 50% 110%, ${c} 0, transparent 65%), #120a0c`;

function wrap(min, max, v) {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
}

/** Text that flips between Cockney and plain English */
function Sl({ s, p, className = "" }) {
  const plain = useContext(SlangCtx);
  const txt = plain ? p : s;
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={txt}
        title={plain ? s : p}
        className={`inline-block ${className}`}
        initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
        transition={{ duration: 0.22 }}
      >
        {txt}
      </motion.span>
    </AnimatePresence>
  );
}

function Eyebrow({ children, className = "" }) {
  return (
    <div className={`font-mono text-[11px] uppercase tracking-widest text-white/50 ${className}`}>
      {children}
    </div>
  );
}

/** Spring-loaded magnetic button */
function MagButton({ children, className = "", onClick, href, variant = "solid", ...rest }) {
  const ref = useRef(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };
  const base =
    "relative inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold select-none outline-none focus-visible:ring-2 focus-visible:ring-[#ff7a18] focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090B]";
  const styles =
    variant === "solid"
      ? "bg-gradient-to-r from-[#ff2d55] via-[#ff4d3d] to-[#ff7a18] text-white shadow-[0_10px_40px_-10px_rgba(255,45,85,0.7)]"
      : "border border-white/15 bg-white/[0.04] text-white/90 backdrop-blur-md hover:bg-white/[0.08]";
  const Comp = href ? motion.a : motion.button;
  return (
    <Comp
      ref={ref}
      href={href}
      onClick={onClick}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ x, y }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      transition={spring}
      className={`${base} ${styles} ${className}`}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/* ───────────────────────── SVG art ───────────────────────── */

function CutArt({ kind }) {
  const common = { viewBox: "0 0 200 140", className: "w-3/5 max-w-[220px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]" };
  switch (kind) {
    case "steak":
      return (
        <svg {...common}>
          <path d="M28 72C26 32 92 14 142 28c40 12 46 66 14 86-38 24-126 18-128-42Z" fill="#f4d8c8" />
          <path d="M40 72c0-30 54-44 96-34 30 8 34 50 10 64-32 18-106 12-106-30Z" fill="#c81d3a" />
          <path d="M62 62q22-12 42 4M78 92q26 6 46-10M112 50q16 10 30 0M58 84q10-4 18 2" stroke="#f7b3b3" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case "belly":
      return (
        <svg {...common}>
          <rect x="22" y="30" width="156" height="84" rx="16" fill="#f7e0cf" />
          <rect x="22" y="50" width="156" height="16" fill="#e98a8a" />
          <rect x="22" y="76" width="156" height="12" fill="#d45d68" />
          <rect x="22" y="96" width="156" height="18" rx="0" fill="#f0c4a8" />
          <path d="M22 30h156v12H22z" fill="#b5651d" />
          {[40, 70, 100, 130, 160].map((x) => (
            <path key={x} d={`M${x} 30l-8 12`} stroke="#7a3d10" strokeWidth="3" />
          ))}
        </svg>
      );
    case "sausage":
      return (
        <svg {...common}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${20 + i * 58} ${44 + (i % 2) * 14}) rotate(${i % 2 ? 8 : -8})`}>
              <rect width="54" height="34" rx="17" fill="#d9573f" />
              <path d="M10 10q16-6 30 0" stroke="#f4a582" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>
          ))}
          <path d="M72 62l6 2M130 74l6-2" stroke="#f4d8c8" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "mince":
      return (
        <svg {...common}>
          <path d="M30 76h140c0 34-30 52-70 52S30 110 30 76Z" fill="#26262b" />
          <path d="M30 76h140" stroke="#3f3f46" strokeWidth="6" strokeLinecap="round" />
          {Array.from({ length: 22 }).map((_, i) => (
            <circle key={i} cx={42 + ((i * 37) % 118)} cy={70 - ((i * 13) % 26)} r={9 + (i % 3) * 2} fill={i % 2 ? "#c81d3a" : "#e0485e"} />
          ))}
        </svg>
      );
    case "lamb":
      return (
        <svg {...common}>
          <path d="M40 64c0-28 40-40 74-34 38 6 52 40 34 62-20 24-108 26-108-28Z" fill="#b8472f" />
          <path d="M56 62c8-14 40-20 62-12" stroke="#f4c7a8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="140" y="80" width="46" height="14" rx="7" fill="#f6efe6" transform="rotate(20 140 80)" />
          <circle cx="186" cy="104" r="9" fill="#f6efe6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <ellipse cx="100" cy="112" rx="82" ry="12" fill="#00000055" />
          <path d="M28 104c0-50 34-78 72-78s72 28 72 78Z" fill="#c0651d" />
          <path d="M52 92c4-30 24-50 48-52" stroke="#f3b36b" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M86 40q14-6 28 0" stroke="#fde1a8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <circle cx="146" cy="50" r="5" fill="#2f7a3b" />
          <circle cx="156" cy="46" r="4" fill="#c81d3a" />
        </svg>
      );
  }
}

function SmartImg({ src, alt, tone, icon, className = "" }) {
  const [ok, setOk] = useState(true);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-0" style={{ background: mesh(tone) }} />
      <div className="absolute inset-0 grid place-items-center">
        <CutArt kind={icon} />
      </div>
      {src && ok && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setOk(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent" />
    </div>
  );
}

function Cleaver({ className = "" }) {
  return (
    <svg viewBox="0 0 320 180" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fafafa" />
          <stop offset="0.45" stopColor="#a1a1aa" />
          <stop offset="1" stopColor="#3f3f46" />
        </linearGradient>
        <linearGradient id="edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="handle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b1d10" />
          <stop offset="1" stopColor="#1a0b05" />
        </linearGradient>
      </defs>
      <path d="M20 20h170c6 0 10 4 10 10v120c0 6-4 10-10 10H34c-8 0-14-6-14-14Z" fill="url(#blade)" />
      <path d="M20 150c0 6 6 10 14 10h156c6 0 10-4 10-10" stroke="url(#edge)" strokeWidth="4" fill="none" />
      <circle cx="52" cy="50" r="13" fill="#09090B" stroke="#d4d4d8" strokeWidth="2" />
      <rect x="196" y="58" width="112" height="34" rx="12" fill="url(#handle)" />
      {[226, 256, 286].map((x) => (
        <circle key={x} cx={x} cy="75" r="5" fill="#e4e4e7" />
      ))}
      <path d="M60 116h110" stroke="#ffffff" strokeOpacity="0.25" strokeWidth="2" />
    </svg>
  );
}

function Leopard() {
  return (
    <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <pattern id="leo" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <rect width="56" height="56" fill="#c8913a" />
          {[
            [12, 12, 7, 5],
            [40, 20, 6, 4.5],
            [24, 40, 8, 5.5],
            [50, 48, 5, 4],
          ].map(([cx, cy, rx, ry], i) => (
            <g key={i}>
              <ellipse cx={cx} cy={cy} rx={rx + 3} ry={ry + 3} fill="none" stroke="#2a1606" strokeWidth="3" strokeDasharray="7 4" />
              <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#8a5a1c" />
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#leo)" />
    </svg>
  );
}


/** Fluoro starburst window card, like the ones butchers mark up in felt-tip */
function starPath(points, outer, inner, c = 100) {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / points - Math.PI / 2;
    d += (i ? "L" : "M") + (c + r * Math.cos(a)).toFixed(1) + " " + (c + r * Math.sin(a)).toFixed(1);
  }
  return d + "Z";
}

function DebtStar({ className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href="#debts"
      aria-label="We now do debt collection. Jump to the debt collection section"
      className={`pointer-events-auto absolute z-30 block outline-none focus-visible:ring-2 focus-visible:ring-[#e8ff2a] rounded-full ${className}`}
      initial={{ scale: 0, rotate: -70 }}
      animate={{ scale: 1, rotate: -12 }}
      transition={{ type: "spring", stiffness: 170, damping: 11, delay: 1.4 }}
      whileHover={{ scale: 1.1, rotate: -3 }}
      whileTap={{ scale: 0.9, rotate: -16 }}
    >
      <motion.div
        animate={reduce ? {} : { rotate: [0, 4, -3, 0], y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 200 200" className="w-full overflow-visible drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)]">
          <defs>
            <radialGradient id="fluoro" cx="40%" cy="35%" r="75%">
              <stop offset="0" stopColor="#f4ff6a" />
              <stop offset="0.7" stopColor="#e3ff1a" />
              <stop offset="1" stopColor="#c8e600" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="104" fill="#e8ff2a" opacity="0.25" className="blur-xl" />
          <path d={starPath(20, 100, 85)} fill="url(#fluoro)" />
          <path d={starPath(20, 91, 77)} fill="none" stroke="#09090B" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="2 3" />
          {/* sellotape */}
          <rect x="72" y="-6" width="56" height="20" rx="2" fill="#ffffff" opacity="0.45" transform="rotate(8 100 4)" />
          <g fontFamily="'Permanent Marker', 'Comic Sans MS', cursive" textAnchor="middle">
            <text x="100" y="68" fontSize="16" fill="#09090B">WE NOW DO</text>
            <text x="100" y="109" fontSize="42" fill="#e11d48" transform="rotate(-4 100 100)">DEBT</text>
            <text x="100" y="136" fontSize="19" fill="#09090B">COLLECTION!</text>
            <path d="M58 144 q10 -5 20 0 t20 0 t20 0 t22 0" stroke="#e11d48" strokeWidth="3" fill="none" strokeLinecap="round" />
            <text x="100" y="163" fontSize="11.5" fill="#09090B" opacity="0.75">ask Pat ↓</text>
          </g>
        </svg>
      </motion.div>
    </motion.a>
  );
}

/* ───────────────────────── Navbar ───────────────────────── */

function Navbar({ active, plain, setPlain, count, openBasket }) {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ ...soft, delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-3"
    >
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-[#09090B]/60 p-1.5 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md">
        <a href="#home" className="flex items-center gap-2 rounded-full px-3 py-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#ff2d55] to-[#ff7a18]">
            <Beef size={15} className="text-white" />
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-widest text-white/80 md:block">Pat's</span>
        </a>
        <ul className="hidden items-center sm:flex">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={`relative block rounded-full px-3 py-2 text-[13px] transition-colors ${
                  active === id ? "text-white" : "text-white/55 hover:text-white/85"
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="navpill"
                    transition={spring}
                    className="absolute inset-0 rounded-full border border-white/10 bg-white/10"
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <motion.button
          whileTap={{ scale: 0.92 }}
          onClick={() => setPlain(!plain)}
          aria-pressed={plain}
          title="Translate the slang"
          className="flex h-10 items-center gap-2 rounded-full border border-white/10 px-3 text-[11px] font-mono uppercase tracking-widest text-white/80 hover:bg-white/5"
        >
          <Languages size={14} />
          <span className="relative flex h-5 w-9 items-center rounded-full bg-white/10 px-0.5">
            <motion.span
              layout
              transition={spring}
              className={`h-4 w-4 rounded-full ${plain ? "ml-auto bg-[#FAFAFA]" : "bg-[#ff7a18]"}`}
            />
          </span>
          <span className="hidden md:inline">{plain ? "Plain" : "Cockney"}</span>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.06 }}
          transition={spring}
          onClick={openBasket}
          aria-label={`Basket, ${count} items`}
          className="relative grid h-10 w-10 place-items-center rounded-full bg-[#FAFAFA] text-[#09090B]"
        >
          <ShoppingBag size={17} />
          <AnimatePresence>
            {count > 0 && (
              <motion.span
                key={count}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={spring}
                className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#ff2d55] px-1 font-mono text-[10px] font-bold text-white"
              >
                {count}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </nav>
    </motion.header>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.25]);
  const midY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "55%"]);
  const midOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const fgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-70%"]);
  const fgRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -10]);

  // pointer parallax for the foreground
  const px = useSpring(0, soft);
  const py = useSpring(0, soft);
  const onMove = (e) => {
    if (reduce) return;
    const r = ref.current.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 30);
    py.set(((e.clientY - r.top) / r.height - 0.5) * 30);
  };
  const npx = useTransform(px, (v) => -v * 0.6);
  const npy = useTransform(py, (v) => -v * 0.6);

  const [photo, setPhoto] = useState(PAT_PHOTO_URL);
  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (f) setPhoto(URL.createObjectURL(f));
  };

  return (
    <section id="home" ref={ref} onPointerMove={onMove} className="relative min-h-[110vh] overflow-hidden pt-32">
      {/* Layer 1 — atmospheric glow */}
      <motion.div style={{ y: bgY, scale: bgScale }} className="pointer-events-none absolute inset-0">
        <motion.div
          animate={reduce ? {} : { x: [0, 60, -30, 0], y: [0, -40, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-40 top-10 h-[620px] w-[620px] rounded-full bg-[#ff2d55] opacity-30 blur-[140px]"
        />
        <motion.div
          animate={reduce ? {} : { x: [0, -50, 40, 0], y: [0, 50, -20, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[-10%] top-[20%] h-[560px] w-[560px] rounded-full bg-[#ff7a18] opacity-25 blur-[150px]"
        />
        <div className="absolute bottom-[-20%] left-1/3 h-[500px] w-[700px] rounded-full bg-[#7c1d3b] opacity-40 blur-[160px]" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
      </motion.div>

      {/* Layer 2 — typography */}
      <motion.div style={{ y: midY, opacity: midOpacity }} className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...soft, delay: 0.3 }}
          className="flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/70 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff2d55]" />
            Est. 1986 · Albert Square · E20
          </span>
          <Eyebrow>Family butchers · Hand-cut daily</Eyebrow>
        </motion.div>

        <h1 className="mt-8 text-[clamp(3.6rem,13vw,12rem)] font-extrabold leading-[0.86] tracking-tighter text-[#FAFAFA]">
          {["Have a", "butcher's."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === 1 ? "bg-gradient-to-r from-[#ff2d55] via-[#ff5a3c] to-[#ffb347] bg-clip-text text-transparent" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ type: "spring", stiffness: 90, damping: 18, delay: 0.35 + i * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...soft, delay: 0.7 }}
          className="mt-8 max-w-xl"
        >
          <p className="text-lg leading-relaxed text-white/70 md:text-xl">
            <Sl
              s="Pat's been cutting the finest meat in the East End since before Ian Beale could spell sirloin. He still can't, bless him. Come in, have a butcher's, and mind your plates of meat on the sawdust."
              p="Pat's been cutting the finest meat in the East End since before Ian Beale could spell sirloin. He still can't, bless him. Come in, have a look, and mind your feet on the sawdust."
            />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagButton href="#counter">
              <Sl s="Have a butcher's at the counter" p="Browse the counter" />
              <ArrowUpRight size={16} />
            </MagButton>
            <MagButton href="#visit" variant="ghost">
              <Phone size={15} />
              <Sl s="Ring the dog & bone" p="Call the shop" />
            </MagButton>
          </div>
        </motion.div>
      </motion.div>

      {/* Layer 3 — foreground floating UI */}
      <motion.div
        style={{ y: fgY, rotate: fgRotate }}
        className="pointer-events-none relative z-20 mx-auto mt-14 h-[460px] max-w-7xl px-5 md:absolute md:inset-x-0 md:top-[16vh] md:mt-0 md:h-[80vh]"
      >
        <DebtStar className="right-1 top-[-44px] w-[112px] md:right-[24%] md:top-[-3%] md:w-[180px]" />

        {/* Guv'nor photo card */}
        <motion.div
          style={{ x: px, y: py }}
          initial={{ opacity: 0, scale: 0.85, rotate: 6 }}
          animate={{ opacity: 1, scale: 1, rotate: 4 }}
          transition={{ ...soft, delay: 0.9 }}
          className="pointer-events-auto absolute right-4 top-0 w-[210px] md:right-[6%] md:top-[2%] md:w-[280px]"
        >
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-2 shadow-2xl backdrop-blur-xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              {photo ? (
                <img src={photo} alt="Pat Butcher behind the counter" className="h-full w-full object-cover" />
              ) : (
                <>
                  <Leopard />
                  <label className="absolute inset-0 grid cursor-pointer place-items-center bg-black/35 text-center transition hover:bg-black/20">
                    <input type="file" accept="image/*" className="sr-only" onChange={onFile} />
                    <span className="flex flex-col items-center gap-2 px-4">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-[#09090B]/70 backdrop-blur">
                        <Upload size={18} />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white">Drop in a photo of the guv'nor</span>
                    </span>
                  </label>
                </>
              )}
            </div>
            <div className="flex items-center justify-between px-2 pb-1 pt-3">
              <div>
                <Eyebrow className="text-[9px]">Proprietor</Eyebrow>
                <div className="text-sm font-semibold">Pat Butcher</div>
              </div>
              <span className="rounded-full bg-[#ff2d55]/15 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-[#ff7a93]">On the block</span>
            </div>
          </div>
        </motion.div>

        {/* Chalkboard special */}
        <motion.div
          style={{ x: npx, y: npy }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0, rotate: -5 }}
          transition={{ ...soft, delay: 1.05 }}
          className="pointer-events-auto absolute bottom-6 left-4 w-[230px] md:bottom-[14%] md:left-[52%] md:w-[250px]"
        >
          <div className="rounded-2xl border border-white/10 bg-[#111113]/80 p-4 shadow-2xl backdrop-blur-xl">
            <Eyebrow className="flex items-center gap-1.5 text-[#ffb347]">
              <Flame size={12} /> Today's chalkboard
            </Eyebrow>
            <div className="mt-2 text-lg font-bold tracking-tight">
              <Sl s="Queen Vic Ribeye" p="Dry-aged ribeye" />
            </div>
            <div className="mt-1 flex items-end justify-between">
              <span className="font-mono text-xs text-white/50">28 DAYS · 350G</span>
              <span className="text-2xl font-extrabold tracking-tighter text-[#FAFAFA]">£18.50</span>
            </div>
          </div>
        </motion.div>

        {/* Ian status */}
        <motion.div
          style={{ x: px, y: npy }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...soft, delay: 1.2 }}
          className="pointer-events-auto absolute bottom-[42%] right-4 hidden w-[240px] md:right-[30%] md:block"
        >
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] py-2 pl-2 pr-4 backdrop-blur-xl">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
              <ChefHat size={16} />
            </span>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-white/50">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" /> Ian Beale · Apprentice
              </div>
              <div className="text-[13px] text-white/85">Sweeping up. Allegedly.</div>
            </div>
          </div>
        </motion.div>

        {/* Cleaver */}
        <motion.div
          initial={{ opacity: 0, rotate: -40, x: 80 }}
          animate={{ opacity: 1, rotate: -18, x: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 12, delay: 1.1 }}
          className="absolute bottom-[4%] right-[4%] hidden w-[300px] md:block"
        >
          <motion.div animate={reduce ? {} : { y: [0, -14, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
            <Cleaver className="w-full drop-shadow-[0_30px_40px_rgba(255,45,85,0.35)]" />
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#09090B] to-transparent" />
    </section>
  );
}

/* ───────────────────────── Marquee ───────────────────────── */

function VelocityMarquee({ children, baseVelocity = -2 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1000, 0, 1000], [-5, 0, 5]);
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const dir = useRef(1);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = dir.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    moveBy += dir.current * moveBy * f;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="flex shrink-0 flex-nowrap">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex shrink-0 items-center" aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function Marquee() {
  const facts = [
    ["11,402", "bangers sold this week"],
    ["0", "porky pies told"],
    ["28", "days dry-aged"],
    ["3", "Essex farms"],
    ["1", "apprentice on probation"],
    ["40", "years on the block"],
  ];
  const lines = ["Have a butcher's", "Now doing debt collection", "Ian, put that down", "Don't ask about the rug", "Bring your bread & honey", "Mind the sawdust"];
  return (
    <section aria-label="Shop facts" className="relative border-y border-white/10 bg-[#0c0c0e] py-6">
      <VelocityMarquee baseVelocity={-2.2}>
        {facts.map(([n, t]) => (
          <span key={t} className="mx-8 flex items-baseline gap-3">
            <span className="text-5xl font-extrabold tracking-tighter text-[#FAFAFA] md:text-6xl">{n}</span>
            <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">{t}</span>
            <Sparkles size={16} className="ml-6 text-[#ff2d55]" />
          </span>
        ))}
      </VelocityMarquee>
      <div className="mt-4">
        <VelocityMarquee baseVelocity={1.6}>
          {lines.map((t) => (
            <span
              key={t}
              className="mx-8 text-4xl font-extrabold uppercase tracking-tighter text-transparent md:text-5xl"
              style={{ WebkitTextStroke: "1px rgba(250,250,250,0.35)" }}
            >
              {t} <span className="text-[#ff7a18]" style={{ WebkitTextStroke: 0 }}>✱</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}

/* ───────────────────────── Sticky story ───────────────────────── */

const RANGES = [
  [[0, 0.28, 0.36], [1, 1, 0]],
  [[0.28, 0.36, 0.62, 0.7], [0, 1, 1, 0]],
  [[0.62, 0.7, 1], [0, 1, 1]],
];

function Chapter({ progress, i, c }) {
  const plain = useContext(SlangCtx);
  const [inR, outR] = RANGES[i];
  const opacity = useTransform(progress, inR, outR);
  const scale = useTransform(progress, inR, outR.map((o) => 0.9 + o * 0.1));
  const y = useTransform(progress, inR, outR.map((o) => (1 - o) * 40));
  const artScale = useTransform(progress, inR, outR.map((o) => 0.8 + o * 0.2));
  const artRotate = useTransform(progress, inR, outR.map((o) => (1 - o) * (i % 2 ? 8 : -8)));
  return (
    <motion.div style={{ opacity }} className="absolute inset-0 grid items-center gap-8 px-5 md:grid-cols-2 md:px-8">
      <motion.div style={{ scale, y }}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#ff7a18]">Chapter {c.n} / III</span>
          <span className="h-px w-12 bg-white/20" />
        </div>
        <Eyebrow className="mt-3">{c.eyebrow}</Eyebrow>
        <h3 className="mt-5 text-[clamp(2.2rem,5vw,4.5rem)] font-extrabold leading-[0.95] tracking-tighter">{plain ? c.tp : c.ts}</h3>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 md:text-lg">{plain ? c.bp : c.bs}</p>
        <div className="mt-8 flex gap-10">
          {[c.stat, c.stat2].map(([n, t]) => (
            <div key={t}>
              <div className="text-4xl font-extrabold tracking-tighter text-[#FAFAFA]">{n}</div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/45">{t}</div>
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        style={{ scale: artScale, rotate: artRotate }}
        className="relative aspect-[4/3] max-h-[34vh] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[#141417] md:max-h-none"
      >
        <img src={c.img} alt={c.cap} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-[#ff2d55]/10" />
        <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-[#09090B]/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur-md">{c.cap}</div>
      </motion.div>
    </motion.div>
  );
}

function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <section id="story" ref={ref} className="relative h-[250vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff2d55]/10 blur-[160px]" />
        <div className="absolute left-5 top-24 md:left-8">
          <Eyebrow>How Pat does it · scroll</Eyebrow>
        </div>
        <div className="absolute bottom-10 left-5 right-5 h-px bg-white/10 md:left-8 md:right-8">
          <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-gradient-to-r from-[#ff2d55] to-[#ff7a18]" />
        </div>
        <div className="relative mx-auto h-[75vh] w-full max-w-7xl">
          {CHAPTERS.map((c, i) => (
            <Chapter key={c.n} progress={scrollYProgress} i={i} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Counter (shop) ───────────────────────── */

function ProductCard({ prod, onAdd, index }) {
  const plain = useContext(SlangCtx);
  const [pops, setPops] = useState([]);
  const add = () => {
    onAdd(prod.id);
    const id = Date.now();
    setPops((p) => [...p, id]);
    setTimeout(() => setPops((p) => p.filter((x) => x !== id)), 800);
  };
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ ...soft, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0f0f12]"
    >
      <div className="relative">
        <SmartImg src={prod.img} alt={prod.p} tone={prod.tone} icon={prod.icon} className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.06]" />
        <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#09090B]/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/85 backdrop-blur-md">
          {prod.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold leading-tight tracking-tighter">
          <Sl s={prod.s} p={prod.p} />
        </h3>
        {!plain && <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-white/40">{prod.p}</div>}
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-white/60">
          <Sl s={prod.ds} p={prod.dp} />
        </p>
        <div className="mt-6 flex items-end justify-between">
          <div>
            <div className="text-3xl font-extrabold tracking-tighter">{gbp(prod.price)}</div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">{prod.unit}</div>
          </div>
          <div className="relative">
            <motion.button
              onClick={add}
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.85 }}
              transition={spring}
              aria-label={`Add ${prod.p} to basket`}
              className="grid h-12 w-12 place-items-center rounded-full bg-[#FAFAFA] text-[#09090B] shadow-[0_0_0_0_rgba(255,45,85,0.6)] transition-shadow hover:shadow-[0_0_30px_4px_rgba(255,45,85,0.45)]"
            >
              <Plus size={20} />
            </motion.button>
            <AnimatePresence>
              {pops.map((id) => (
                <motion.span
                  key={id}
                  initial={{ opacity: 1, y: 0, scale: 0.8 }}
                  animate={{ opacity: 0, y: -48, scale: 1.2 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.75 }}
                  className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 font-mono text-sm font-bold text-[#ff7a18]"
                >
                  +1
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function Counter({ onAdd }) {
  return (
    <section id="counter" className="relative mx-auto max-w-7xl px-5 py-32 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>The counter · Cut fresh this morning</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.92] tracking-tighter">
            <Sl s="Six cuts worth your bread & honey." p="Six cuts worth your money." />
          </h2>
        </div>
        <p className="max-w-sm text-white/55">
          <Sl
            s="Tap the plus and Pat'll put it by. Ian will write your name on the paper. Spelling not guaranteed."
            p="Tap the plus and Pat will put it aside for you. Ian will write your name on the paper. Spelling not guaranteed."
          />
        </p>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PRODUCTS.map((prod, i) => (
          <ProductCard key={prod.id} prod={prod} onAdd={onAdd} index={i} />
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── Bento ───────────────────────── */

function BentoCard({ className = "", children, glow = "255,45,85" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });
  const spot = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(${glow},0.16), transparent 70%)`;
  const border = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(${glow},0.6), transparent 70%)`;
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    mx.set(x);
    my.set(y);
    if (!reduce) {
      ry.set((x / r.width - 0.5) * 7);
      rx.set(-(y / r.height - 0.5) * 7);
    }
  };
  const leave = () => {
    mx.set(-400);
    my.set(-400);
    rx.set(0);
    ry.set(0);
  };
  return (
    <motion.div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={soft}
      className={`group relative rounded-[1.75rem] p-px ${className}`}
    >
      <div className="absolute inset-0 rounded-[1.75rem] bg-white/10" />
      <motion.div className="absolute inset-0 rounded-[1.75rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: border }} />
      <div className="relative h-full overflow-hidden rounded-[calc(1.75rem-1px)] bg-[#0e0e11] p-6">
        <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: spot }} />
        <div className="relative h-full">{children}</div>
      </div>
    </motion.div>
  );
}

function CardHead({ icon: Icon, eyebrow, title }) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5">
          <Icon size={15} className="text-[#ff7a18]" />
        </span>
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tighter">{title}</h3>
    </div>
  );
}

const WEIGH = [
  { n: "Ribeye", s: "Queen Vic", kg: 52 },
  { n: "Brisket", s: "Godiva Brisket", kg: 16 },
  { n: "Lamb", s: "Boat Race Lamb", kg: 22 },
  { n: "Pork belly", s: "Apples & Pears", kg: 14 },
];

function WeighIn() {
  const plain = useContext(SlangCtx);
  const [cut, setCut] = useState(0);
  const [kg, setKg] = useState(1.25);
  const price = WEIGH[cut].kg * kg;
  return (
    <BentoCard className="md:col-span-3 md:row-span-2">
      <div className="flex h-full flex-col">
        <CardHead icon={Scale} eyebrow="The weigh-in · live" title={plain ? "What'll it cost?" : "What's the damage, love?"} />
        <div className="mt-5 flex flex-wrap gap-2">
          {WEIGH.map((w, i) => (
            <motion.button
              key={w.n}
              whileTap={{ scale: 0.92 }}
              onClick={() => setCut(i)}
              className={`relative rounded-full px-3.5 py-2 text-[13px] ${cut === i ? "text-[#09090B]" : "text-white/70 hover:text-white"}`}
            >
              {cut === i && <motion.span layoutId="weighpill" transition={spring} className="absolute inset-0 rounded-full bg-[#FAFAFA]" />}
              <span className="relative">{plain ? w.n : w.s}</span>
            </motion.button>
          ))}
        </div>
        <div className="mt-auto pt-10">
          <div className="flex items-end justify-between">
            <div>
              <Eyebrow>Weight</Eyebrow>
              <motion.div key={kg} initial={{ y: 6, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }} className="text-5xl font-extrabold tracking-tighter">
                {kg.toFixed(2)}
                <span className="ml-1 text-xl text-white/40">kg</span>
              </motion.div>
            </div>
            <div className="text-right">
              <Eyebrow>@ {gbp(WEIGH[cut].kg)}/kg</Eyebrow>
              <motion.div key={price.toFixed(2)} initial={{ scale: 0.92 }} animate={{ scale: 1 }} transition={spring} className="bg-gradient-to-r from-[#ff2d55] to-[#ff7a18] bg-clip-text text-5xl font-extrabold tracking-tighter text-transparent">
                {gbp(price)}
              </motion.div>
            </div>
          </div>
          <input
            type="range"
            min="0.25"
            max="3"
            step="0.05"
            value={kg}
            onChange={(e) => setKg(parseFloat(e.target.value))}
            aria-label="Weight in kilograms"
            className="mt-6 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-[#ff2d55]"
          />
          <p className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/70">
            {plain ? (
              <>That's {gbp(price)}. Ian will round it up. Pat will round it back down.</>
            ) : (
              <>
                That's <span className="text-[#FAFAFA]">{slangMoney(price)}</span>. Ian'll round it up. Pat'll clip his loaf of bread and round it back down.
              </>
            )}
          </p>
        </div>
      </div>
    </BentoCard>
  );
}

function Translator() {
  const [q, setQ] = useState("");
  const [pick, setPick] = useState(0);
  const list = GLOSSARY.filter(([s, p]) => (s + p).toLowerCase().includes(q.toLowerCase()));
  const shown = GLOSSARY[pick];
  return (
    <BentoCard className="md:col-span-3" glow="255,122,24">
      <CardHead icon={Languages} eyebrow="Slang translator · 25 phrases" title="Haven't got a Scooby?" />
      <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <AnimatePresence mode="wait">
          <motion.div key={pick} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>
            <div className="text-xl font-bold tracking-tight">“{shown[0]}”</div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-widest text-[#ffb347]">
              = {shown[1]} {shown[2] && <span className="text-white/40">· from “{shown[2]}”</span>}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search: tea, money, stairs…"
        aria-label="Search slang"
        className="mt-4 w-full rounded-full border border-white/10 bg-transparent px-4 py-2.5 text-base text-white placeholder:text-white/30 focus:border-[#ff7a18]/60 focus:outline-none"
      />
      <div className="mt-3 flex max-h-[104px] flex-wrap gap-1.5 overflow-y-auto pr-1">
        {list.map(([s]) => {
          const i = GLOSSARY.findIndex((g) => g[0] === s);
          return (
            <motion.button
              key={s}
              layout
              whileTap={{ scale: 0.9 }}
              onClick={() => setPick(i)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${pick === i ? "border-[#ff7a18] bg-[#ff7a18]/15 text-white" : "border-white/10 text-white/60 hover:border-white/30"}`}
            >
              {s}
            </motion.button>
          );
        })}
        {!list.length && <span className="text-xs text-white/40">Nothing. Even Ian's stumped.</span>}
      </div>
    </BentoCard>
  );
}

function WheresIan() {
  const [i, setI] = useState(-1);
  const [n, setN] = useState(0);
  const shout = () => {
    setN((x) => x + 1);
    setI((x) => (x + 1 + Math.floor(Math.random() * (IAN_EXCUSES.length - 1))) % IAN_EXCUSES.length);
  };
  return (
    <BentoCard className="md:col-span-2">
      <div className="flex h-full flex-col">
        <CardHead icon={Megaphone} eyebrow={`Shouted for today · ${n}`} title="Where's Ian?" />
        <div className="mt-4 min-h-[72px] text-[15px] leading-relaxed text-white/70">
          <AnimatePresence mode="wait">
            <motion.p key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }}>
              {i < 0 ? "Somewhere between the till and a terrible idea." : IAN_EXCUSES[i]}
            </motion.p>
          </AnimatePresence>
        </div>
        <motion.button
          onClick={shout}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.93, rotate: -2 }}
          transition={spring}
          className="mt-auto w-full rounded-full bg-gradient-to-r from-[#ff2d55] to-[#ff7a18] py-3 font-mono text-xs font-bold uppercase tracking-widest text-white"
        >
          IAN!
        </motion.button>
      </div>
    </BentoCard>
  );
}

function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

function OpenNow() {
  const now = useNow(1000);
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "short", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  const h = parseInt(parts.hour, 10) % 24;
  const m = parseInt(parts.minute, 10);
  const mins = h * 60 + m;
  const sun = parts.weekday === "Sun";
  const [o, c] = sun ? [8 * 60, 13 * 60] : [7 * 60, 18 * 60];
  const open = mins >= o && mins < c;
  return (
    <BentoCard className="md:col-span-2" glow="74,222,128">
      <div className="flex h-full flex-col">
        <CardHead icon={Clock} eyebrow="Walford time · live" title={open ? "Doors are open." : "Shutters are down."} />
        <div className="mt-4 font-mono text-5xl font-bold tracking-tighter tabular-nums">
          {String(h).padStart(2, "0")}:{parts.minute}
          <span className="text-2xl text-white/30">:{parts.second}</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest ${open ? "bg-emerald-400/15 text-emerald-300" : "bg-white/5 text-white/50"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${open ? "animate-pulse bg-emerald-400" : "bg-white/40"}`} />
            {open ? "Open now" : "Closed"}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/40">{sun ? "Sun 08–13" : "Mon–Sat 07–18"}</span>
        </div>
      </div>
    </BentoCard>
  );
}

function TurkeyCountdown() {
  const now = useNow(1000);
  const y = now.getUTCFullYear();
  let target = Date.UTC(y, 11, 24, 7, 0, 0);
  const endOfEve = Date.UTC(y, 11, 24, 18, 0, 0);
  const collecting = now.getTime() >= target && now.getTime() < endOfEve;
  if (now.getTime() >= endOfEve) target = Date.UTC(y + 1, 11, 24, 7, 0, 0);
  const diff = Math.max(0, target - now.getTime());
  const d = Math.floor(diff / 864e5);
  const hh = Math.floor((diff % 864e5) / 36e5);
  const mm = Math.floor((diff % 36e5) / 6e4);
  const ss = Math.floor((diff % 6e4) / 1e3);
  return (
    <BentoCard className="md:col-span-2" glow="250,204,21">
      <div className="flex h-full flex-col">
        <CardHead icon={Snowflake} eyebrow="Christmas Eve collection" title={collecting ? "Come and get your bird!" : "Turkey o'clock in…"} />
        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            [d, "days"],
            [hh, "hrs"],
            [mm, "min"],
            [ss, "sec"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-xl border border-white/10 bg-white/[0.03] py-2 text-center">
              <motion.div key={v} initial={{ y: -6, opacity: 0.3 }} animate={{ y: 0, opacity: 1 }} className="text-2xl font-extrabold tabular-nums tracking-tighter">
                {String(v).padStart(2, "0")}
              </motion.div>
              <div className="font-mono text-[9px] uppercase tracking-widest text-white/40">{l}</div>
            </div>
          ))}
        </div>
        <p className="mt-auto pt-5 text-[13px] text-white/55">Order your crown by the 22nd. Ian's doing the list, so check your name twice.</p>
      </div>
    </BentoCard>
  );
}

function LaughOMeter() {
  const [lvl, setLvl] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    const t = setInterval(() => setLvl((l) => Math.max(0, l - 1.2)), 90);
    return () => clearInterval(t);
  }, []);
  const word = lvl < 5 ? "…" : lvl < 30 ? "Heh." : lvl < 55 ? "Ha ha!" : lvl < 80 ? "HA HA HAAA!" : "HAHAHAHAHAAAA!!";
  const joke = [
    "Tell Pat a joke. Any joke.",
    "She's warming up…",
    "Customers are turning round.",
    "The sausages are rattling on their hooks.",
    "They can hear it in the Queen Vic.",
  ][Math.min(4, Math.floor(lvl / 20))];
  return (
    <BentoCard className="md:col-span-4" glow="236,72,153">
      <div className="grid h-full gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <CardHead icon={Sparkles} eyebrow="Pat's laugh-o-meter" title={joke} />
          <motion.div
            animate={!reduce && lvl > 70 ? { x: [0, -3, 3, -2, 0], rotate: [0, -1, 1, 0] } : { x: 0, rotate: 0 }}
            transition={{ duration: 0.3, repeat: lvl > 70 ? Infinity : 0 }}
            className="mt-5 text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-none tracking-tighter"
            style={{ color: `hsl(${350 - lvl * 0.6} 95% ${60 + lvl * 0.15}%)` }}
          >
            {word}
          </motion.div>
          <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div animate={{ width: `${lvl}%` }} transition={{ type: "spring", stiffness: 200, damping: 25 }} className="h-full rounded-full bg-gradient-to-r from-[#ff2d55] via-[#ec4899] to-[#ffb347]" />
          </div>
        </div>
        <motion.button
          onClick={() => setLvl((l) => Math.min(100, l + 17))}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          transition={spring}
          className="rounded-full border border-white/15 bg-white/[0.06] px-6 py-4 text-sm font-semibold backdrop-blur hover:bg-white/10"
        >
          Tell her one about Ian
        </motion.button>
      </div>
    </BentoCard>
  );
}

function DogAndBone() {
  const [open, setOpen] = useState(false);
  return (
    <BentoCard className="md:col-span-2" glow="96,165,250">
      <div className="flex h-full flex-col">
        <CardHead icon={Phone} eyebrow="Orders by phone" title="Get on the dog & bone." />
        <div className="mt-auto pt-6">
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div key="n" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={spring}>
                <div className="font-mono text-2xl font-bold tracking-tight">020 7946 0123</div>
                <div className="mt-1 text-[13px] text-white/50">If Ian answers, ask for Pat.</div>
              </motion.div>
            ) : (
              <motion.button
                key="b"
                onClick={() => setOpen(true)}
                whileTap={{ scale: 0.93 }}
                whileHover={{ scale: 1.03 }}
                transition={spring}
                className="w-full rounded-full bg-[#FAFAFA] py-3 text-sm font-semibold text-[#09090B]"
              >
                Show the number
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </BentoCard>
  );
}

function RoundTheBack() {
  return (
    <section id="round-back" className="relative mx-auto max-w-7xl px-5 py-32 md:px-8">
      <div className="pointer-events-none absolute right-0 top-20 h-[400px] w-[400px] rounded-full bg-[#ff7a18]/10 blur-[140px]" />
      <Eyebrow>Round the back · Staff only (and you)</Eyebrow>
      <h2 className="mt-4 max-w-3xl text-[clamp(2.6rem,6vw,5.5rem)] font-extrabold leading-[0.92] tracking-tighter">
        <Sl s="The bits Ian's not allowed to touch." p="Tools, timers and toys." />
      </h2>
      <div className="mt-14 grid auto-rows-[minmax(230px,auto)] gap-4 md:grid-cols-6">
        <WeighIn />
        <Translator />
        <WheresIan />
        <OpenNow />
        <TurkeyCountdown />
        <LaughOMeter />
        <DogAndBone />
      </div>
    </section>
  );
}

/* ───────────────────────── Debt collection ───────────────────────── */

const DEBT_SERVICES = [
  {
    n: "01",
    tag: "FROM £0",
    title: "The Friendly Word",
    s: "Pat pops round with a Rosie Lee and a smile. Most people find the bread and honey by the second biscuit.",
    p: "Pat pops round with a cup of tea and a smile. Most people find the money by the second biscuit.",
  },
  {
    n: "02",
    tag: "ROUND TWO",
    title: "The Second Visit",
    s: "Pat brings the cleaver. For the sausages, obviously. Ian waits outside in the jam jar with the engine running.",
    p: "Pat brings the cleaver. For the sausages, obviously. Ian waits outside in the car with the engine running.",
  },
  {
    n: "03",
    tag: "BY APPOINTMENT ONLY",
    title: "The Rug Service",
    s: "Don't ask. Ian's not allowed to talk about it, and neither are we. Lovely rug, mind. Persian, apparently.",
    p: "Don't ask. Ian's not allowed to talk about it, and neither are we. Lovely rug, though. Persian, apparently.",
  },
];

function DebtCollection({ say }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1.05, 1.05] : [1.3, 1.02]);
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "10%"]);
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["30%", "-20%"]);
  const tagOpacity = useTransform(scrollYProgress, [0.3, 0.45], [0, 1]);

  return (
    <section id="debts" ref={ref} className="relative overflow-hidden border-t border-white/10 bg-black">
      <div className="relative h-[92vh] min-h-[600px] overflow-hidden">
        <motion.img
          src={IMG + "storeroom.jpg"}
          alt="The back storeroom: a rolled-up rug on the tiles, a pair of boots poking out. Nothing to see here."
          style={{ scale: imgScale, y: imgY }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* grade: cold, red-tinged, vignetted */}
        <div className="absolute inset-0 bg-[#3a000c]/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_70%,transparent_30%,rgba(0,0,0,0.7)_80%)]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/5 to-black/60" />
        {/* dodgy strip light */}
        {!reduce && (
          <motion.div
            className="pointer-events-none absolute inset-0 bg-black"
            animate={{ opacity: [0, 0, 0.55, 0, 0.3, 0, 0, 0, 0.7, 0] }}
            transition={{ duration: 6, repeat: Infinity, times: [0, 0.4, 0.42, 0.44, 0.46, 0.48, 0.7, 0.86, 0.87, 0.9] }}
          />
        )}

        {/* "nothing to see here" tag on the rug */}
        <motion.div style={{ opacity: tagOpacity }} className="pointer-events-none absolute left-[72%] top-[64%] hidden lg:block">
          <div className="relative">
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-[#ff2d55]/70">
              <span className="absolute inset-0 animate-ping rounded-full border border-[#ff2d55]/60" />
            </span>
            <div className="ml-6 mt-6 rotate-[-4deg] rounded-md border border-white/15 bg-[#fafafa] px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-[#09090B] shadow-2xl">
              Nothing to see here
              <div className="text-[9px] normal-case tracking-normal text-[#09090B]/60">It's a rug. Ian's moving it.</div>
            </div>
          </div>
        </motion.div>

        <motion.div style={{ y: textY }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-16 md:px-8 md:pb-24">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#ff2d55]/40 bg-[#ff2d55]/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-[#ff7a93] backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff2d55]" />
            New service · Round the back
          </span>
          <h2 className="mt-6 max-w-4xl text-[clamp(3rem,9vw,8.5rem)] font-extrabold leading-[0.86] tracking-tighter">
            We now do
            <span className="block text-[#ff2d55] [text-shadow:0_0_40px_rgba(255,45,85,0.55)]">debt collection.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            <Sl
              s="Someone owes you bread and honey? Pat'll have a quiet word. You owe Pat bread and honey? She'll have a louder one. Either way, mind the rug on your way out."
              p="Someone owes you money? Pat will have a quiet word. You owe Pat money? She'll have a louder one. Either way, mind the rug on your way out."
            />
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <MagButton onClick={() => say("Pat's made a note. Don't leave town. (Joke service, love: nothing was sent, and nobody's coming round.)")}>
              Enquire (quietly)
              <ArrowUpRight size={16} />
            </MagButton>
            <div className="rounded-2xl border border-white/10 bg-black/50 px-4 py-2.5 backdrop-blur">
              <div className="font-mono text-[9px] uppercase tracking-widest text-white/45">Days since last “misunderstanding”</div>
              <div className="font-mono text-2xl font-bold tabular-nums text-[#ff2d55]">00</div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-10 md:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {DEBT_SERVICES.map((d, i) => (
            <BentoCard key={d.n} glow="255,45,85">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-widest text-white/40">{d.n}</span>
                  <span className={`rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest ${i === 2 ? "bg-[#ff2d55]/15 text-[#ff7a93]" : "bg-white/5 text-white/60"}`}>{d.tag}</span>
                </div>
                <h3 className="mt-6 text-3xl font-extrabold tracking-tighter">{d.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                  <Sl s={d.s} p={d.p} />
                </p>
              </div>
            </BentoCard>
          ))}
        </div>
        <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-white/35">
          A joke, obviously. Pat Butcher's does not collect debts. Ian definitely doesn't. The rug is just a rug.
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── Visit / footer ───────────────────────── */

function MapArt() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full">
      <rect width="400" height="300" fill="#0e0e11" />
      {[60, 140, 220, 300].map((y) => (
        <path key={y} d={`M0 ${y}H400`} stroke="#ffffff" strokeOpacity="0.05" />
      ))}
      <path d="M0 70H400M0 230H400M80 0V300M320 0V300" stroke="#27272a" strokeWidth="18" />
      <rect x="110" y="95" width="180" height="110" rx="14" fill="#14532d" fillOpacity="0.6" stroke="#22c55e" strokeOpacity="0.3" />
      {[[150, 130], [200, 150], [250, 125], [175, 180], [235, 178]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="9" fill="#166534" />
      ))}
      <text x="200" y="215" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="JetBrains Mono, monospace" letterSpacing="2">ALBERT SQUARE</text>
      <text x="200" y="62" textAnchor="middle" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">BRIDGE STREET</text>
      <text x="200" y="250" textAnchor="middle" fill="#71717a" fontSize="8" fontFamily="JetBrains Mono, monospace" letterSpacing="2">TURPIN ROAD</text>
      <g transform="translate(320 70)">
        <motion.circle r="26" fill="#ff2d55" fillOpacity="0.25" animate={reduce ? {} : { r: [14, 34], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
        <circle r="10" fill="#ff2d55" />
        <circle r="4" fill="#FAFAFA" />
      </g>
      <g transform="translate(250 30)">
        <rect width="84" height="22" rx="11" fill="#FAFAFA" />
        <text x="42" y="15" textAnchor="middle" fontSize="10" fontWeight="700" fill="#09090B" fontFamily="Inter Tight, sans-serif">Pat's</text>
      </g>
    </svg>
  );
}

function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden border-t border-white/10">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#ff2d55]/15 blur-[160px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-28 md:grid-cols-2 md:px-8">
        <div>
          <Eyebrow>Visit · Albert Square, Walford E20</Eyebrow>
          <h2 className="mt-4 text-[clamp(3rem,8vw,7rem)] font-extrabold leading-[0.88] tracking-tighter">
            <Sl s="Pop in. Have a butcher's." p="Pop in. Have a look." />
          </h2>
          <p className="mt-6 max-w-md text-white/60">
            <Sl
              s="Corner of Bridge Street, two doors from the caff. Bring your plates of meat, your bread & honey and your best boat race. Pat'll do the rest; Ian'll do the bags."
              p="Corner of Bridge Street, two doors from the café. Bring your appetite and your wallet. Pat will do the rest; Ian will do the bags."
            />
          </p>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {[
              [MapPin, "Find us", "1 Bridge St, E20"],
              [Clock, "Open", "Mon–Sat 7–6 · Sun 8–1"],
              [Phone, "Dog & bone", "020 7946 0123"],
            ].map(([Icon, k, v]) => (
              <div key={k} className="bg-[#0c0c0e] p-5">
                <dt className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-white/45">
                  <Icon size={12} /> {k}
                </dt>
                <dd className="mt-2 text-sm text-white/90">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={soft}
          className="aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10"
        >
          <MapArt />
        </motion.div>
      </div>
      <footer className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-8 font-mono text-[10px] uppercase tracking-widest text-white/40 md:px-8">
          <span>© {new Date().getFullYear()} Pat Butcher's Family Butchers · Apprentice: I. Beale (probationary)</span>
          <span>Fan-made parody · Not affiliated with the BBC</span>
        </div>
      </footer>
    </section>
  );
}

/* ───────────────────────── Basket drawer ───────────────────────── */

function Basket({ open, onClose, basket, setQty, onCheckout }) {
  const plain = useContext(SlangCtx);
  const items = PRODUCTS.filter((p) => basket[p.id]);
  const total = items.reduce((t, p) => t + p.price * basket[p.id], 0);
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            key="drawer"
            role="dialog"
            aria-label="Your basket"
            initial={{ x: "105%" }}
            animate={{ x: 0 }}
            exit={{ x: "105%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="fixed bottom-3 right-3 top-3 z-[70] flex w-[min(420px,calc(100vw-24px))] flex-col rounded-[1.75rem] border border-white/10 bg-[#0e0e11]/95 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <div>
                <Eyebrow>Your basket</Eyebrow>
                <div className="mt-1 text-xl font-bold tracking-tight">
                  <Sl s="Wrapped by Ian, checked by Pat" p="Your order" />
                </div>
              </div>
              <motion.button whileTap={{ scale: 0.85 }} whileHover={{ rotate: 90 }} transition={spring} onClick={onClose} aria-label="Close basket" className="grid h-10 w-10 place-items-center rounded-full border border-white/10">
                <X size={16} />
              </motion.button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {!items.length && (
                <div className="grid h-full place-items-center text-center text-white/50">
                  <div>
                    <Drumstick className="mx-auto mb-3 text-white/30" />
                    <Sl s="Nothing in here but sawdust. Have a butcher's at the counter." p="Your basket is empty. Browse the counter." />
                  </div>
                </div>
              )}
              <ul className="space-y-3">
                <AnimatePresence initial={false}>
                  {items.map((p) => (
                    <motion.li
                      key={p.id}
                      layout
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30, height: 0 }}
                      transition={spring}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <SmartImg src={p.img} alt={p.p} tone={p.tone} icon={p.icon} className="h-14 w-14 shrink-0 rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold">{plain ? p.p : p.s}</div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-white/40">{gbp(p.price * basket[p.id])}</div>
                      </div>
                      <div className="flex items-center gap-1 rounded-full border border-white/10 p-1">
                        <motion.button whileTap={{ scale: 0.8 }} onClick={() => setQty(p.id, -1)} aria-label="Remove one" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10">
                          <Minus size={13} />
                        </motion.button>
                        <span className="w-5 text-center font-mono text-sm tabular-nums">{basket[p.id]}</span>
                        <motion.button whileTap={{ scale: 0.8 }} onClick={() => setQty(p.id, 1)} aria-label="Add one" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10">
                          <Plus size={13} />
                        </motion.button>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>
            <div className="border-t border-white/10 p-5">
              <div className="flex items-end justify-between">
                <Eyebrow>Total</Eyebrow>
                <motion.div key={total} initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={spring} className="text-3xl font-extrabold tracking-tighter">
                  {gbp(total)}
                </motion.div>
              </div>
              {!plain && total > 0 && <div className="mt-1 text-right text-xs text-white/50">That's {slangMoney(total)}, love.</div>}
              <MagButton onClick={onCheckout} className="mt-5 w-full justify-center" disabled={!items.length}>
                <Sl s="Put it by, Pat" p="Reserve for collection" />
                <ArrowUpRight size={16} />
              </MagButton>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Toast({ msg }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.div
          key={msg}
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={spring}
          role="status"
          className="fixed bottom-6 left-1/2 z-[80] w-[min(460px,calc(100vw-32px))] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#141417]/95 p-4 text-sm text-white/85 shadow-2xl backdrop-blur-xl"
        >
          {msg}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────────────────── App ───────────────────────── */

export default function PatButchers() {
  const hot = typeof window !== "undefined" ? window.claude?.hot : undefined;
  const saved = hot?.data ?? {};
  const [plain, setPlain] = useState(saved.plain ?? false);
  const [basket, setBasket] = useState(saved.basket ?? {});
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [active, setActive] = useState("home");
  const toastT = useRef(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    hot?.snapshot?.(() => ({ plain, basket }));
  }, [plain, basket]);

  useEffect(() => {
    const els = NAV.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const say = (m) => {
    setToast(m);
    clearTimeout(toastT.current);
    toastT.current = setTimeout(() => setToast(""), 3800);
  };

  const add = (id) => {
    setBasket((b) => ({ ...b, [id]: (b[id] || 0) + 1 }));
    const p = PRODUCTS.find((x) => x.id === id);
    say(plain ? `Added ${p.p}. Ian's wrapping it now.` : `Lovely. ${p.s} in the basket. Ian's wrapping it, Gawd help us.`);
  };
  const setQty = (id, d) =>
    setBasket((b) => {
      const n = (b[id] || 0) + d;
      const next = { ...b };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });
  const count = Object.values(basket).reduce((a, b) => a + b, 0);
  const checkout = () => {
    if (!count) return;
    setOpen(false);
    setBasket({});
    say(
      plain
        ? "Reserved! Collect from the shop and pay at the counter. (Demo: nothing was sent.)"
        : "Sorted! Pat's put it by. Pay at the counter. Ian's already lost the ticket. (Demo only, love: nothing was sent.)"
    );
  };

  return (
    <SlangCtx.Provider value={plain}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&family=Permanent+Marker&display=swap');
        html{scroll-behavior:smooth;scroll-padding-top:80px;background:#09090B}
        body{margin:0;background:#09090B}
        .pb-root{font-family:'Inter Tight',ui-sans-serif,system-ui,sans-serif}
        .pb-root .font-mono{font-family:'JetBrains Mono',ui-monospace,monospace}
        .pb-root ::selection{background:#ff2d55;color:#fff}
        .pb-root input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;height:22px;width:22px;border-radius:999px;background:#FAFAFA;box-shadow:0 0 0 6px rgba(255,45,85,.25);cursor:grab}
        .pb-root input[type=range]::-moz-range-thumb{height:22px;width:22px;border:0;border-radius:999px;background:#FAFAFA;box-shadow:0 0 0 6px rgba(255,45,85,.25)}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
      `}</style>
      <div className="pb-root min-h-screen overflow-x-clip bg-[#09090B] text-[#FAFAFA] antialiased">
        <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[55] h-[2px] origin-left bg-gradient-to-r from-[#ff2d55] via-[#ff7a18] to-[#ffd166]" />
        <Navbar active={active} plain={plain} setPlain={setPlain} count={count} openBasket={() => setOpen(true)} />
        <main>
          <Hero />
          <Marquee />
          <Story />
          <Counter onAdd={add} />
          <RoundTheBack />
          <DebtCollection say={say} />
          <Visit />
        </main>
        <Basket open={open} onClose={() => setOpen(false)} basket={basket} setQty={setQty} onCheckout={checkout} />
        <Toast msg={toast} />
      </div>
    </SlangCtx.Provider>
  );
}
