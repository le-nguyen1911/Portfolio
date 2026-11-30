import React, { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";

interface CharRevealProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const CharReveal: React.FC<CharRevealProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0 select-none" aria-hidden="true">
        {char === " " ? "\u00A0" : char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 text-[#D7E2EA]"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = "",
  style,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = text.split(" ");
  const totalChars = text.length;
  let globalIndex = 0;

  return (
    <p ref={containerRef} className={className} style={style}>
      {words.map((word, wIdx) => {
        const chars = word.split("");
        const wordElement = (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {chars.map((char, cIdx) => {
              const start = globalIndex / totalChars;
              const end = (globalIndex + 1) / totalChars;
              globalIndex++;
              return (
                <CharReveal
                  key={cIdx}
                  char={char}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </span>
        );

        const spaceIndex = globalIndex;
        if (wIdx < words.length - 1) {
          globalIndex++;
        }

        return (
          <React.Fragment key={wIdx}>
            {wordElement}
            {wIdx < words.length - 1 && (
              <CharReveal
                char=" "
                progress={scrollYProgress}
                range={[spaceIndex / totalChars, (spaceIndex + 1) / totalChars]}
              />
            )}
          </React.Fragment>
        );
      })}
    </p>
  );
};
