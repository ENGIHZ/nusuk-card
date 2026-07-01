import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Fingerprint,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  MapPinned,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import PageContainer from "../components/layout/PageContainer";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useToast } from "../components/ui/ToastProvider";
import { mockPilgrim } from "../lib/mockData";

/**
 * Card — the pilgrim's Nusuk Card detail screen: the physical/virtual
 * card itself, a freeze toggle, and its metadata. All state is local
 * and mocked; nothing here calls a real payment network.
 */
function CardPage() {
  const notify = useToast();
  const [frozen, setFrozen] = useState(false);
  const [freezeLoading, setFreezeLoading] = useState(false);
  const [revealed, setRevealed] = useState(false);

  function handleFreezeToggle() {
    if (freezeLoading) return;
    const goingToFreeze = !frozen;
    setFreezeLoading(true);

    window.setTimeout(() => {
      setFrozen(goingToFreeze);
      setFreezeLoading(false);
      notify(goingToFreeze ? "Card frozen" : "Card unfrozen", {
        type: goingToFreeze ? "warning" : "success",
      });
    }, 650);
  }

  const details = [
    { label: "Cardholder", value: mockPilgrim.name, icon: Fingerprint },
    { label: "Group", value: mockPilgrim.groupName, icon: MapPinned },
    { label: "Issued", value: mockPilgrim.cardIssued, icon: Calendar },
    { label: "Valid until", value: mockPilgrim.cardExpiry, icon: Calendar },
  ];

  return (
    <PageContainer
      title="Your Card"
      subtitle="View your Nusuk Card and manage how it's used."
    >
      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          {/* Card visual */}
          <motion.div
            animate={{ scale: frozen ? 0.98 : 1 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-sm mx-auto lg:mx-0 aspect-[1.586/1] rounded-2xl bg-ink shadow-lifted overflow-hidden"
          >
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
                  {revealed ? mockPilgrim.nusukId : "NSK •••• •••• 0192"}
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
                  <p className="text-[10px] text-paper/40 font-mono">
                    {mockPilgrim.cardExpiry}
                  </p>
                </div>
              </div>
            </div>

            <AnimatePresence>
              {frozen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-ink/70 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2"
                >
                  <Lock className="size-6 text-paper/80" strokeWidth={2} />
                  <span className="text-xs font-medium text-paper/80">
                    Card frozen
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 mt-6 max-w-sm mx-auto lg:mx-0">
            <Button
              variant={frozen ? "outline" : "bronze"}
              icon={frozen ? Unlock : Lock}
              loading={freezeLoading}
              onClick={handleFreezeToggle}
              className="flex-1"
            >
              {frozen ? "Unfreeze card" : "Freeze card"}
            </Button>
            <Button
              variant="outline"
              icon={revealed ? EyeOff : Eye}
              onClick={() => setRevealed((r) => !r)}
              className="flex-1"
            >
              {revealed ? "Hide number" : "Reveal number"}
            </Button>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <Card padding="lg">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck
                className={`size-4 ${frozen ? "text-slate" : "text-emerald"}`}
                strokeWidth={2.4}
              />
              <h3 className="font-display font-semibold text-base text-ink">
                {frozen ? "Card frozen" : "Card active"}
              </h3>
            </div>
            <p className="text-sm text-slate">
              {frozen
                ? "No payments can be made until you unfreeze it."
                : "Ready for transport, meals, and accommodation."}
            </p>
          </Card>

          <Card padding="lg">
            <Card.Header eyebrow="Card details" title="Information" />
            <div className="mt-4 flex flex-col divide-y divide-stone-dark">
              {details.map((d) => (
                <div key={d.label} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="size-9 rounded-lg bg-stone flex items-center justify-center shrink-0">
                    <d.icon className="size-4 text-bronze-dark" strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-light">{d.label}</p>
                    <p className="text-sm font-medium text-ink truncate">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageContainer>
  );
}

export default CardPage;
