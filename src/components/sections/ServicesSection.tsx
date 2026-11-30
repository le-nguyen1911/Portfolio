import React from "react";
import { SERVICES_DATA } from "../../data/portfolioData";
import { FadeIn } from "../ui/FadeIn";

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="price"
      className="relative w-full bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <FadeIn delay={0} y={35}>
          <h2
            className="text-[#0C0C0C] font-black uppercase leading-none tracking-tight text-center mb-16 sm:mb-20 md:mb-28 select-none"
            style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}
          >
            Services
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {SERVICES_DATA.map((service, idx) => (
            <FadeIn
              key={service.number}
              delay={idx * 0.1}
              y={30}
              className={`py-8 sm:py-10 md:py-12 ${
                idx !== SERVICES_DATA.length - 1 ? "border-b" : ""
              }`}
            >
              <div
                className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 pb-8 sm:pb-10 md:pb-12"
                style={{
                  borderBottom:
                    idx !== SERVICES_DATA.length - 1
                      ? "1px solid rgba(12, 12, 12, 0.15)"
                      : "none",
                }}
              >
                <span
                  className="font-black leading-none text-[#0C0C0C] shrink-0 select-none"
                  style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
                >
                  {service.number}
                </span>

                <div className="flex flex-col gap-2 sm:gap-3">
                  <h3
                    className="font-medium uppercase text-[#0C0C0C] tracking-tight leading-tight"
                    style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="font-light leading-relaxed max-w-2xl text-[#0C0C0C]"
                    style={{
                      fontSize: "clamp(0.85rem, 1.6vw, 1.25rem)",
                      opacity: 0.6,
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
