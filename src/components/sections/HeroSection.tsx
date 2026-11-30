import React from "react";
import { ContactButton } from "../ui/ContactButton";
import { FadeIn } from "../ui/FadeIn";
import { Magnet } from "../ui/Magnet";

interface HeroSectionProps {
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Stack", href: "#techstack" },
    { label: "Services", href: "#price" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <section
      id="top"
      className="relative h-screen w-full flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: "clip" }}
    >
      <div>
        {/* Navbar */}
        <FadeIn as="nav" delay={0} y={-20} className="relative z-20">
          <div className="flex items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  if (link.label === "Contact") {
                    e.preventDefault();
                    onOpenContact();
                  }
                }}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
              >
                {link.label}
              </a>
            ))}
          </div>
        </FadeIn>

        {/* Hero Heading */}
        <div className="overflow-hidden px-4 sm:px-6 md:px-10 relative z-0">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14vw] mt-6 sm:mt-4 md:-mt-5 select-none">
              Hi, i&apos;m nguyen
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic Hero Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-auto">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src="https://lh3.googleusercontent.com/d/1jBM5yKljV4EmGX2t1toyy_xc-qdUR0-K"
              alt="Nguyen"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain block select-none drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)]"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: "clamp(0.75rem, 1.4vw, 1.5rem)" }}
          >
            a software developer building scalable systems and seamless web apps
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
};
