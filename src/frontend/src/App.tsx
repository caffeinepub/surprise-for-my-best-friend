import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────
interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  shape: "circle" | "rect";
  opacity: number;
}

// ─── Data ────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "OUR JOURNEY", href: "#moments" },
  { label: "FAVORITE MEMORIES", href: "#memories" },
];

const MEMORIES = [
  {
    emoji: "☕",
    title: "Late Night Talks",
    desc: "Hours of laughter & secrets shared over coffee",
    bg: "bg-pink-50",
  },
  {
    emoji: "🎢",
    title: "Wild Adventures",
    desc: "Every road trip, every spontaneous detour",
    bg: "bg-rose-50",
  },
  {
    emoji: "💪",
    title: "Unbreakable Support",
    desc: "You showed up when it mattered most",
    bg: "bg-fuchsia-50",
  },
  {
    emoji: "🎉",
    title: "Endless Celebrations",
    desc: "Every milestone made more magical with you",
    bg: "bg-pink-50",
  },
  {
    emoji: "🤫",
    title: "Keeper of Secrets",
    desc: "Every secret is safe in your heart, always",
    bg: "bg-rose-50",
  },
  {
    emoji: "😂",
    title: "Unstoppable Laughter",
    desc: "Those inside jokes only we understand",
    bg: "bg-fuchsia-50",
  },
  {
    emoji: "🌱",
    title: "Growing Together",
    desc: "We've both changed, but our friendship only deepened",
    bg: "bg-pink-50",
  },
  {
    emoji: "🛡️",
    title: "Always in My Corner",
    desc: "No judgment, just pure unwavering loyalty",
    bg: "bg-rose-50",
  },
];

const QUOTES = [
  {
    id: "world",
    text: "A best friend is not just a person, they are a whole world.",
    icon: "🌍",
  },
  {
    id: "brighter",
    text: "Friends like you make life brighter and happier every single day.",
    icon: "✨",
  },
  {
    id: "bond",
    text: "No matter where life takes us, our bond will never break.",
    icon: "💖",
  },
  {
    id: "partner",
    text: "You are my partner in crime and my forever support system.",
    icon: "😄",
  },
  {
    id: "silence",
    text: "True friendship is when silence between us feels completely comfortable.",
    icon: "🤝",
  },
  {
    id: "memories",
    text: "We didn't realize we were making memories — we were just having fun.",
    icon: "🎉",
  },
  {
    id: "honest",
    text: "A real friend tells you the truth even when it's hard to hear.",
    icon: "💬",
  },
  {
    id: "distance",
    text: "Distance means nothing when someone means everything.",
    icon: "🌐",
  },
  {
    id: "storms",
    text: "Friendship isn't about being inseparable — it's about being separated and nothing changes.",
    icon: "⛅",
  },
  {
    id: "home",
    text: "A best friend is someone who makes you feel at home wherever you are.",
    icon: "🏡",
  },
  {
    id: "grow",
    text: "Good friends help you find important things when you have lost them — your smile, your hope, your courage.",
    icon: "🌱",
  },
  {
    id: "rare",
    text: "True friends are like diamonds — rare, precious, and worth holding on to forever.",
    icon: "💎",
  },
];

const CONFETTI_COLORS = [
  "#FFD166",
  "#06D6A0",
  "#118AB2",
  "#EF476F",
  "#FF6FA3",
  "#FFFFFF",
  "#FFB3C6",
];

const SPECIAL_MOMENTS = [
  { text: "Our first meet", emoji: "❤️" },
  { text: "Crazy fun days", emoji: "😂" },
  { text: "Supporting each other", emoji: "💪" },
  { text: "Endless memories", emoji: "💖" },
];

const GALLERY_PHOTOS = [
  {
    src: "/assets/image-019d4e7d-4a80-723b-b40b-edc8ddf0128b.png",
    alt: "Our memory 1",
  },
];

const UNBREAKABLE_QUOTES = [
  {
    id: "ub1",
    text: "4 years of friendship and we're still unbreakable — that's not luck, that's love.",
    icon: "🔗",
  },
  {
    id: "ub2",
    text: "Through every storm, every smile, every tear — 4 years and still standing strong together.",
    icon: "⚡",
  },
  {
    id: "ub3",
    text: "Some bonds are made of steel. Ours? Forged over 4 years of real, raw, beautiful friendship.",
    icon: "🛡️",
  },
  {
    id: "ub4",
    text: "4 years. Countless memories. One unbreakable bond. Here's to forever.",
    icon: "♾️",
  },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useConfetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<ConfettiParticle[]>([]);
  const animFrameRef = useRef<number>(0);
  const activeRef = useRef(false);

  const spawnParticles = useCallback((canvas: HTMLCanvasElement) => {
    const particles: ConfettiParticle[] = [];
    for (let i = 0; i < 160; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.5,
        vx: (Math.random() - 0.5) * 3,
        vy: 2 + Math.random() * 4,
        r: 4 + Math.random() * 8,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.15,
        shape: Math.random() > 0.5 ? "circle" : "rect",
        opacity: 0.8 + Math.random() * 0.2,
      });
    }
    return particles;
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !activeRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particlesRef.current) {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
      }
      ctx.restore();

      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.vx += (Math.random() - 0.5) * 0.1;

      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
    }

    animFrameRef.current = requestAnimationFrame(animate);
  }, []);

  const startConfetti = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particlesRef.current = spawnParticles(canvas);
    activeRef.current = true;
    animFrameRef.current = requestAnimationFrame(animate);
  }, [animate, spawnParticles]);

  const stopConfetti = useCallback(() => {
    activeRef.current = false;
    cancelAnimationFrame(animFrameRef.current);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    particlesRef.current = [];
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas && activeRef.current) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return { canvasRef, startConfetti, stopConfetti };
}

// ─── Components ───────────────────────────────────────────────────────────────

function NavBar({ activeSection }: { activeSection: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md shadow-card-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 flex items-center justify-between h-16">
        <a
          href="#home"
          data-ocid="nav.link"
          className="font-display font-bold text-lg text-magenta tracking-tight flex items-center gap-1 hover:opacity-80 transition-opacity"
        >
          BFF MOMENTS <span className="text-xl">💗</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <a
                key={link.label}
                href={link.href}
                data-ocid="nav.link"
                className={`text-xs font-semibold uppercase tracking-widest transition-colors ${
                  isActive
                    ? "text-magenta border-b-2 border-magenta pb-0.5"
                    : "text-gray-500 hover:text-magenta"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-pink-50 transition-colors"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          <span className="text-magenta text-xl">{menuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-pink-100 overflow-hidden"
          >
            <nav className="flex flex-col gap-1 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-ocid="nav.mobile_link"
                  className="py-2 text-xs font-semibold uppercase tracking-widest text-gray-600 hover:text-magenta transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-center text-center py-16 sm:py-24 overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 60% 0%, #FFB3C6 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, #FF6FA3 0%, transparent 50%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative z-10"
      >
        <div className="mb-5">
          <span className="text-6xl sm:text-7xl">💗</span>
        </div>
        <h1 className="font-display font-bold text-4xl sm:text-6xl text-magenta leading-tight mb-4">
          For My Best Friend
        </h1>
        <p className="text-gray-600 font-body text-lg sm:text-xl max-w-md mx-auto mb-8">
          Because you deserve to know how special you are 🌸
        </p>

        {/* 4 Years Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 0.4,
            duration: 0.6,
            type: "spring",
            stiffness: 200,
          }}
          className="inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 border-magenta bg-white shadow-card-sm mb-6"
        >
          <span className="text-2xl">🔗</span>
          <span className="font-bold text-magenta text-base sm:text-lg tracking-wide">
            Best Friends for 4 Years · Unbreakable
          </span>
          <span className="text-2xl">🔗</span>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#moments"
            data-ocid="hero.cta"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-white text-sm uppercase tracking-widest shadow-cta hover:scale-105 active:scale-95 transition-transform duration-200"
            style={{
              background: "linear-gradient(135deg, #FF6FA3 0%, #E43C78 100%)",
            }}
          >
            Our Journey ✨
          </a>
          <a
            href="#memories"
            data-ocid="hero.secondary_cta"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-magenta text-sm uppercase tracking-widest border-2 border-magenta bg-white hover:bg-pink-50 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Memories 💖
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function UnbreakableBondSection() {
  return (
    <section className="px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header Banner */}
        <div
          className="relative rounded-3xl overflow-hidden mb-8 p-8 text-center"
          style={{
            background:
              "linear-gradient(135deg, #E43C78 0%, #8D1340 50%, #E43C78 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <div className="flex justify-center items-center gap-4 mb-3">
              <span className="text-4xl">🔗</span>
              <span className="text-5xl font-bold text-white">4</span>
              <span className="text-4xl">🔗</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
              Years of Unbreakable Bond
            </h2>
            <p className="text-white/80 text-base sm:text-lg font-body">
              Not just friends — a forever kind of friendship ♾️
            </p>
          </motion.div>
        </div>

        {/* Milestone pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {[
            { label: "4 Years Together", icon: "🗓️" },
            { label: "Unbreakable Trust", icon: "🛡️" },
            { label: "Infinite Memories", icon: "✨" },
            { label: "Forever Bond", icon: "♾️" },
          ].map((pill) => (
            <motion.div
              key={pill.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 px-5 py-2 rounded-full bg-pink-50 border-2 border-pink-200 shadow-card-sm"
            >
              <span className="text-lg">{pill.icon}</span>
              <span className="text-sm font-bold text-magenta">
                {pill.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Unbreakable Quotes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {UNBREAKABLE_QUOTES.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative bg-white rounded-2xl shadow-card-sm p-6 border-l-4 border-magenta hover:shadow-card transition-shadow duration-300"
            >
              <span className="text-3xl mb-3 block">{q.icon}</span>
              <p className="text-gray-700 text-sm font-body leading-relaxed italic">
                &ldquo;{q.text}&rdquo;
              </p>
              <div
                className="absolute top-3 right-4 text-pink-100 text-5xl font-serif leading-none select-none pointer-events-none"
                aria-hidden="true"
              >
                &ldquo;
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function PersonalNote() {
  return (
    <section id="moments" className="px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="bg-white rounded-3xl shadow-card px-8 py-10 text-center border border-pink-100">
          <h2 className="font-display text-2xl font-bold text-magenta mb-4">
            Dear Best Friend ❤️
          </h2>
          <p className="text-gray-700 font-body leading-relaxed mb-6">
            Thank you for always being there for me. You are not just my friend,
            you are my family. Every moment with you is special and
            unforgettable. I am lucky to have you in my life. You make
            everything brighter just by being you.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
            {SPECIAL_MOMENTS.map((m) => (
              <div
                key={m.text}
                className="flex flex-col items-center gap-2 bg-pink-50 rounded-2xl p-4"
              >
                <span className="text-3xl">{m.emoji}</span>
                <span className="text-sm font-semibold text-magenta text-center">
                  {m.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function PhotoGallery() {
  return (
    <section className="px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-magenta text-center mb-8">
          Our Photos 📸
        </h2>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-2xl overflow-hidden shadow-card border-2 border-pink-100 hover:scale-105 transition-transform duration-300 w-full max-w-sm aspect-square"
          >
            <img
              src={GALLERY_PHOTOS[0].src}
              alt={GALLERY_PHOTOS[0].alt}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pink-900/20 to-transparent" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

function MemoriesSection() {
  return (
    <section id="memories" className="px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-magenta text-center mb-8">
          Our Favorite Memories ✨
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MEMORIES.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`memories.item.${i + 1}`}
              className={`${m.bg} rounded-2xl shadow-card-sm p-5 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300 cursor-default`}
            >
              <span className="text-4xl mb-3">{m.emoji}</span>
              <h3 className="font-semibold text-magenta text-sm mb-1">
                {m.title}
              </h3>
              <p className="text-gray-600 text-xs leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function QuotesSection() {
  return (
    <section className="px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-magenta text-center mb-8">
          Friendship Quotes 💬
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {QUOTES.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-ocid={`quotes.item.${i + 1}`}
              className="bg-white rounded-2xl shadow-card-sm p-6 flex flex-col items-center text-center hover:shadow-card transition-shadow duration-300 border border-pink-50"
            >
              <span className="text-3xl mb-3">{q.icon}</span>
              <p className="text-gray-700 text-sm font-body leading-relaxed italic">
                &ldquo;{q.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function SurpriseButton({ onClick }: { onClick: () => void }) {
  return (
    <section id="surprise" className="px-4 py-12 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
          type: "spring",
          stiffness: 200,
          damping: 15,
        }}
      >
        <button
          type="button"
          data-ocid="surprise.primary_button"
          onClick={onClick}
          className="group relative inline-flex items-center justify-center px-10 py-5 rounded-full font-bold uppercase tracking-widest text-white text-lg overflow-hidden shadow-cta hover:scale-105 active:scale-95 transition-transform duration-200"
          style={{
            background: "linear-gradient(135deg, #FF6FA3 0%, #E43C78 100%)",
          }}
        >
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
            style={{
              background:
                "linear-gradient(90deg, transparent 20%, rgba(255,255,255,0.25) 50%, transparent 80%)",
              backgroundSize: "200% 100%",
              animation: "shimmer 1.5s linear infinite",
            }}
          />
          <span className="relative z-10">🎉 CLICK FOR YOUR SURPRISE! 🎉</span>
        </button>
      </motion.div>
    </section>
  );
}

function SurpriseModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={onClose}
          data-ocid="surprise.modal"
        >
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 20,
              duration: 0.5,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl shadow-card overflow-hidden w-full max-w-md border-4 border-magenta"
          >
            <div
              className="h-2 w-full"
              style={{
                background: "linear-gradient(90deg, #FF6FA3, #E43C78, #FF6FA3)",
              }}
            />

            <div className="px-8 py-8 text-center">
              <h2 className="font-display font-bold uppercase text-magenta text-3xl tracking-tight mb-1">
                SURPRISE! 💖
              </h2>
              <p className="text-sm text-gray-400 mb-5 tracking-widest uppercase">
                Made just for you
              </p>

              {/* Single photo in modal */}
              <div className="flex justify-center mb-6">
                <div className="relative rounded-xl overflow-hidden border-2 border-pink-200 w-full max-w-xs aspect-square">
                  <img
                    src={GALLERY_PHOTOS[0].src}
                    alt="Our memory"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <p className="text-gray-700 font-body leading-relaxed text-base mb-2">
                💖 Surprise! 💖
              </p>
              <p className="text-gray-700 font-body leading-relaxed text-base mb-2">
                You guys are my best team ever! Thank you for all the memories,
                laughter, and support. I&rsquo;m lucky to have you all ❤️
              </p>
              <p className="font-cursive text-2xl text-magenta mb-6">
                Forever your best team ❤️
              </p>

              <button
                type="button"
                data-ocid="surprise.close_button"
                onClick={onClose}
                className="inline-flex items-center justify-center px-8 py-3 rounded-full text-white font-bold uppercase tracking-widest text-sm shadow-cta hover:scale-105 active:scale-95 transition-transform duration-200"
                style={{
                  background:
                    "linear-gradient(135deg, #FF6FA3 0%, #E43C78 100%)",
                }}
              >
                Close 💗
              </button>
            </div>

            <div
              className="h-2 w-full"
              style={{
                background: "linear-gradient(90deg, #FF6FA3, #E43C78, #FF6FA3)",
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer className="py-8 text-center" style={{ background: "#8D1340" }}>
      <p className="text-white/90 text-sm font-body">
        Made with ❤️ by your best friend
      </p>
    </footer>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { canvasRef, startConfetti, stopConfetti } = useConfetti();

  useEffect(() => {
    const sections = ["home", "moments", "memories", "surprise"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 },
    );

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleSurpriseClick = useCallback(() => {
    setModalOpen(true);
    startConfetti();
  }, [startConfetti]);

  const handleModalClose = useCallback(() => {
    setModalOpen(false);
    stopConfetti();
  }, [stopConfetti]);

  return (
    <div className="relative min-h-screen">
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-50 pointer-events-none"
        style={{ width: "100%", height: "100%" }}
      />

      <SurpriseModal isOpen={modalOpen} onClose={handleModalClose} />

      <NavBar activeSection={activeSection} />

      <main className="max-w-5xl mx-auto my-8 sm:my-12 bg-white rounded-3xl shadow-card overflow-hidden px-4">
        <HeroSection />
        <PersonalNote />
        <UnbreakableBondSection />
        <PhotoGallery />
        <MemoriesSection />
        <QuotesSection />
        <SurpriseButton onClick={handleSurpriseClick} />
      </main>

      <Footer />
    </div>
  );
}
