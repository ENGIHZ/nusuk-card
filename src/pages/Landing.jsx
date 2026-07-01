import { motion } from "framer-motion";
import {
  ArrowRight,
  Fingerprint,
  MapPinned,
  ShieldCheck,
  Compass,
} from "lucide-react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { mockPilgrim } from "../lib/mockData";

const FEATURES = [
  {
    icon: Fingerprint,
    title: "One identity, everywhere",
    body: "Your Nusuk Card carries your identity, permits, and group details — no paperwork to keep track of between sites.",
  },
  {
    icon: Compass,
    title: "Guided, step by step",
    body: "From Miqat to Tawaf, the card knows where you are in the journey and shows you what comes next.",
  },
  {
    icon: ShieldCheck,
    title: "Help within reach",
    body: "Alerts, group location, and support are one tap away — built for the moments you need them most.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

/**
 * Landing — the entry screen, shown before the pilgrim enters the app.
 * onStart() is called when they tap "Start Journey".
 */
function Landing({ onStart }) {
  return (
    <div className="min-h-screen bg-paper text-ink overflow-x-hidden">
      {/* Minimal top bar, no tabs — this screen sits outside the app shell */}
      <header
        className="mx-auto max-w-6xl px-4 lg:px-8 h-16 flex items-center"
        style={{ marginTop: "env(safe-area-inset-top)" }}
      >
        <div className="flex items-center gap-2">
          <div className="size-8 rounded-lg bg-ink flex items-center justify-center">
            <Fingerprint className="size-4 text-bronze-light" strokeWidth={2} />
          </div>
          <span className="font-display font-bold text-base tracking-tight">
            Nusuk Card
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 lg:px-8 pt-10 lg:pt-16 pb-20">
        {/* Ambient glow, kept subtle */}
        <div
          className="pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full opacity-[0.15] blur-3xl"
          style={{ background: "radial-gradient(circle, #B08D57 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid lg:grid-cols-2 gap-14 lg:gap-8 items-center"
        >
          <div>
            <motion.p
              variants={item}
              className="font-mono text-[11px] uppercase tracking-wider text-bronze-dark mb-4"
            >
              Hajj Digital Companion
            </motion.p>

            <motion.h1
              variants={item}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] tracking-tight text-ink"
            >
              One card, carried through
              <br className="hidden sm:block" /> every step of Hajj.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 text-base lg:text-lg text-slate max-w-lg leading-relaxed"
            >
              Nusuk Card brings your identity, your route, and your safety
              net into a single tap — from the moment you arrive to the
              moment your Hajj is complete.
            </motion.p>

            <motion.div variants={item} className="mt-9">
              <Button
                variant="bronze"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                onClick={onStart}
                fullWidth
                className="sm:w-auto"
              >
                Start Journey
              </Button>
            </motion.div>
          </div>

          {/* Signature element: the card itself */}
          <motion.div
            variants={item}
            className="relative flex justify-center lg:justify-end"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full max-w-sm aspect-[1.586/1] rounded-2xl bg-ink shadow-lifted overflow-hidden"
            >
              {/* Sheen */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 20%, rgba(212,180,131,0.5) 40%, transparent 60%)",
                }}
              />
              <div className="relative h-full flex flex-col justify-between p-6">
                <div className="flex items-start justify-between">
                  <span className="font-display font-semibold text-sm text-paper/90">
                    Nusuk Card
                  </span>
                  <div className="size-7 rounded-md bg-bronze-light/90 flex items-center justify-center">
                    <Fingerprint className="size-3.5 text-ink" strokeWidth={2.5} />
                  </div>
                </div>

                <div>
                  <p className="font-mono text-sm tracking-widest text-bronze-light">
                    {mockPilgrim.nusukId}
                  </p>
                  <div className="mt-3 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-paper/40">
                        Pilgrim
                      </p>
                      <p className="text-sm font-medium text-paper/90">
                        {mockPilgrim.name}
                      </p>
                    </div>
                    <MapPinned className="size-4 text-paper/30" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Brief explanation */}
      <section className="mx-auto max-w-6xl px-4 lg:px-8 pb-24">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
        >
          <motion.p variants={item} className="font-mono text-[11px] uppercase tracking-wider text-slate mb-2">
            What it does
          </motion.p>
          <motion.h2 variants={item} className="font-display font-bold text-2xl lg:text-3xl tracking-tight mb-8 max-w-xl">
            Everything a pilgrim needs, in one place.
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f) => (
              <motion.div key={f.title} variants={item}>
                <Card padding="lg" className="h-full">
                  <div className="size-10 rounded-lg bg-stone flex items-center justify-center mb-4">
                    <f.icon className="size-5 text-bronze-dark" strokeWidth={2} />
                  </div>
                  <h3 className="font-display font-semibold text-base mb-1.5">
                    {f.title}
                  </h3>
                  <p className="text-sm text-slate leading-relaxed">{f.body}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <footer className="mx-auto max-w-6xl px-4 lg:px-8 pb-10">
        <p className="text-xs text-slate-light">
          Hackathon prototype — a demonstration of a future experience, not a
          real financial or government product.
        </p>
      </footer>
    </div>
  );
}

export default Landing;
