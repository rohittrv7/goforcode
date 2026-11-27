"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/components/providers/AuthProvider";
import { AuthModal } from "@/components/auth/AuthModal";

export interface PurchaseItem {
  slug: string;
  title: string;
  price: number;
  originalPrice?: number;
  subtitle?: string;
}

interface PurchaseModalProps {
  open: boolean;
  onClose: () => void;
  item: PurchaseItem | null;
  onPurchased?: () => void;
}

export function PurchaseModal({
  open,
  onClose,
  item,
  onPurchased,
}: PurchaseModalProps) {
  const { user, refreshUser } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "Card" | "NetBanking">("UPI");
  const [loading, setLoading] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  if (!open || !item) return null;

  const handlePurchase = async () => {
    if (!user) {
      setAuthOpen(true);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/courses/purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: item.slug,
          itemTitle: item.title,
          amount: item.price,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Purchase failed");
        setLoading(false);
        return;
      }

      await refreshUser();
      toast.success(`Unlocked "${item.title}"! Full access granted.`);
      onPurchased?.();
      onClose();
    } catch {
      toast.error("Network error during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-2xl space-y-5"
          >
            <button
              onClick={onClose}
              aria-label="Close checkout"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl codehelp-gradient text-white shadow-lg">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  GoForCode Checkout
                </div>
                <h3 className="text-lg font-bold font-heading leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background/70 p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-muted-foreground">Program Fee</div>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="text-2xl font-extrabold">₹{item.price}</span>
                  {item.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      ₹{item.originalPrice}
                    </span>
                  )}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Lifetime Access
              </span>
            </div>

            {!user ? (
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs text-amber-300 space-y-2">
                <div className="font-semibold flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" />
                  Login Required to Unlock
                </div>
                <p className="text-muted-foreground">
                  Sign in or create your GoForCode account first so your purchase is saved to MongoDB.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Select Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "UPI", label: "UPI", icon: Smartphone },
                    { id: "Card", label: "Card", icon: CreditCard },
                    { id: "NetBanking", label: "Bank", icon: ShieldCheck },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id as typeof paymentMethod)}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-xs font-semibold transition-all ${
                        paymentMethod === m.id
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border bg-background/50 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <m.icon className="h-4 w-4" />
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handlePurchase}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl codehelp-gradient py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95 disabled:opacity-60 transition-opacity"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {!user
                ? "Login / Sign Up to Continue"
                : `Pay ₹${item.price} & Unlock Access`}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Instant access synced to your MongoDB account
            </p>
          </motion.div>
        </div>
      </AnimatePresence>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
