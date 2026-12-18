"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Button, ButtonProps } from "./Button";
import { X, CheckCircle, Loader2 } from "lucide-react";
import { sendPartnerEmail } from "@/app/actions/contact";

interface PartnerButtonProps extends ButtonProps {
  children: React.ReactNode;
}

export function PartnerButton({
  children,
  className,
  ...props
}: PartnerButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Scientist / Researcher");
  const [message, setMessage] = useState("");

  // Light-dismiss fallback for browsers without native <dialog closedby="any"> (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype
    ) {
      return;
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const openModal = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeModal = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const handleDialogClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await sendPartnerEmail({ name, email, role, message });

      if (res.success) {
        setIsSuccess(true);
        setTimeout(() => {
          closeModal();
          setTimeout(() => {
            setIsSuccess(false);
            setName("");
            setEmail("");
            setMessage("");
          }, 300);
        }, 1800);
      } else {
        setErrorMsg(res.error || "Failed to send message.");
      }
    } catch {
      setErrorMsg("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Button
        type="button"
        {...props}
        className={className}
        onClick={openModal}
      >
        {children}
      </Button>

      {/* Native top-layer modal <dialog>: immune to overflow-hidden & backdrop-filter clipping */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleDialogClose}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(32rem,calc(100vw-2rem))] max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/12 bg-[#0D1311] p-0 text-white shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      >
        <div className="h-1 w-full bg-gradient-to-r from-[#047857] via-[#10B981] to-[#34D399]" />

        <div className="p-6 sm:p-8">
          <div className="flex justify-between items-start gap-4 mb-6">
            <div>
              <h1
                id={titleId}
                className="font-serif text-2xl sm:text-3xl font-normal tracking-[-0.02em] text-white mb-1.5"
              >
                Partner With LEVL
              </h1>
              <p className="text-white/65 text-sm leading-relaxed">
                Collaborate on longevity discovery, formulations, diagnostics,
                or validation inside the open LEVL Protocol.
              </p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close dialog"
              className="text-white/55 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/10 cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-white/75 ml-1 block">
                  Name
                </label>
                <input
                  required
                  autoFocus
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/[0.05] border border-white/12 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#34D399] focus:ring-1 focus:ring-[#34D399]/50 transition-all"
                  placeholder="Dr. Jane Doe"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-white/75 ml-1 block">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.05] border border-white/12 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#34D399] focus:ring-1 focus:ring-[#34D399]/50 transition-all"
                  placeholder="jane@institute.edu"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-white/75 ml-1 block">
                Role / Affiliation
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full bg-[#131B18] border border-white/12 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#34D399] focus:ring-1 focus:ring-[#34D399]/50 transition-all"
              >
                <option value="Scientist / Researcher">
                  Scientist / Researcher
                </option>
                <option value="Clinician / Practitioner">
                  Clinician / Practitioner
                </option>
                <option value="Biomarker / Diagnostics Company">
                  Biomarker / Diagnostics Company
                </option>
                <option value="Formulation / Brand Partner">
                  Formulation / Brand Partner
                </option>
                <option value="Investor">Investor</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-white/75 ml-1 block">
                Message
              </label>
              <textarea
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={4}
                className="w-full bg-white/[0.05] border border-white/12 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#34D399] focus:ring-1 focus:ring-[#34D399]/50 transition-all resize-none"
                placeholder="Tell us about how we could collaborate..."
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                className="w-full h-12 !bg-[#34D399] !text-[#09120F] hover:!bg-[#5EEAD4] !font-semibold !shadow-none"
                disabled={isSubmitting || isSuccess}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2 text-[#064E3B]" /> Sent
                    Successfully
                  </>
                ) : (
                  "Send Message"
                )}
              </Button>
            </div>

            {errorMsg && (
              <p className="text-center text-sm text-red-400 mt-2">
                {errorMsg}
              </p>
            )}

            {!errorMsg && !isSuccess && (
              <p className="text-center text-xs text-white/45 mt-2">
                We typically respond within 24 hours.
              </p>
            )}
          </form>
        </div>
      </dialog>
    </>
  );
}
