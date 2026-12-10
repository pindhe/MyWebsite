"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const SHOW_MS = 6500;

type ContactThanksProps = {
  open: boolean;
  onClose: () => void;
  referenceId?: string;
  delivered?: boolean;
  whatsappUrl?: string;
};

export function ContactThanks({
  open,
  onClose,
  referenceId,
  delivered = true,
  whatsappUrl,
}: ContactThanksProps) {
  const [mounted, setMounted] = useState(false);
  const [playKey, setPlayKey] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) setPlayKey((key) => key + 1);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const timer = window.setTimeout(onClose, SHOW_MS);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-thanks-title"
          className="contact-thanks"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
        >
          <motion.div
            className="contact-thanks-panel"
            initial={{ opacity: 0, scale: 0.82, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <BrandLogo size={56} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={playKey}
              src={`/cong.svg?play=${playKey}`}
              alt=""
              className="contact-thanks-anim"
            />
            <h2 id="contact-thanks-title" className="contact-thanks-title">
              {delivered ? "Message sent successfully" : "Message saved & ready"}
            </h2>
            <p className="contact-thanks-sub">
              {delivered
                ? "Your message has been delivered — I will reply within 24 hours."
                : "Your inquiry was recorded safely. You can also send it directly via WhatsApp for an instant reply."}
            </p>
            {referenceId && (
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#F2CA46]/40 bg-black/60 px-3 py-1.5 font-mono text-xs font-semibold text-[#F2CA46]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" />
                Ref: {referenceId}
              </p>
            )}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !h-10 text-xs"
                >
                  <MessageCircle className="h-4 w-4" />
                  Continue on WhatsApp
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="btn-dark !h-10 text-xs"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
