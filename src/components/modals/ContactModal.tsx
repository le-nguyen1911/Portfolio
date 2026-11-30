import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send, X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("3D Modeling");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setMessage("");
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[36px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-6 right-6 w-10 h-10 rounded-full border border-[#D7E2EA]/30 flex items-center justify-center text-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center gap-4">
                <CheckCircle2 className="w-14 h-14 text-[#BBCCD7]" />
                <h3 className="text-2xl font-black uppercase tracking-tight">
                  Inquiry Sent
                </h3>
                <p className="text-sm text-[#D7E2EA]/70 max-w-xs">
                  Thanks for reaching out. Jack will get back to you within 24
                  hours.
                </p>
              </div>
            ) : (
              <>
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  Start a Project
                </span>
                <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mt-1 mb-6">
                  Let&apos;s Collaborate
                </h3>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@studio.com"
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5">
                      Service Needed
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-[#151515] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D7E2EA]"
                    >
                      <option value="Backend Architecture">
                        01 - Backend Architecture
                      </option>
                      <option value="Fullstack Web Apps">
                        02 - Fullstack Web Apps
                      </option>
                      <option value="Database & Caching">
                        03 - Database & Caching
                      </option>
                      <option value="API Security & Auth">
                        04 - API Security & Auth
                      </option>
                      <option value="Docker & Deployment">
                        05 - Docker & Deployment
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#D7E2EA]/70 mb-1.5">
                      Project Details
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your timeline, goals, and visual direction..."
                      className="w-full rounded-2xl border border-[#D7E2EA]/25 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D7E2EA]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full py-3.5 text-xs sm:text-sm font-medium uppercase tracking-widest text-white flex items-center justify-center gap-2 transition-transform hover:scale-[1.01] cursor-pointer"
                    style={{
                      background:
                        "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
                      boxShadow:
                        "0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset",
                      outline: "2px solid #FFFFFF",
                      outlineOffset: "-3px",
                    }}
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
