import { HERO_CONTENT } from "../assets";
import logoMark from "../assets/logo-mark.png";
import { Button } from "@astryxdesign/core/Button";

const ROTATING_TEXT = ["Life Green", "Live Green", "Choose Better"];

const renderChars = (text, baseDelay) =>
  [...text].map((ch, i) => (
    <span
      key={`${text}-${i}`}
      className="pg-hero-char"
      style={{ "--char-delay": `${baseDelay + i * 38}ms` }}
      aria-hidden="true"
    >
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));

const Hero = () => {
  return (
    <section id="home" className="pg-hero pg-hero-simple">
      <div className="pg-hero-shell pg-hero-shell-center">
        <div className="pg-hero-copy pg-hero-copy-center">
          <p className="pg-hero-eyebrow pg-hero-eyebrow-dark">Sustainable packaging for Canadian businesses</p>
          <h1 className="pg-hero-title pg-hero-title-dark" aria-label="Pack Green">
            <span className="pg-hero-wordmark">
              <span className="pg-hero-word">{renderChars("Pack", 120)}</span>
              <img
                src={logoMark}
                alt=""
                aria-hidden="true"
                className="pg-hero-mark"
                style={{ "--char-delay": "340ms" }}
              />
              <span className="pg-hero-word pg-hero-green-word">{renderChars("Green", 460)}</span>
            </span>
          </h1>

          <p className="pg-hero-rotate" aria-label={ROTATING_TEXT.join(", ")}>
            {ROTATING_TEXT.map((text, i) => (
              <span
                key={text}
                className="pg-hero-rotate-text"
                style={{ "--rotate-delay": `${i * 2.6}s` }}
                aria-hidden="true"
              >
                {text}
              </span>
            ))}
          </p>

          <p className="pg-hero-sub pg-hero-sub-dark">{HERO_CONTENT.subtitle}</p>
          <div className="pg-hero-actions pg-hero-actions-center">
            <Button label="Explore products" variant="primary" size="lg" href="/products" />
            <Button
              label="Contact us"
              variant="secondary"
              size="lg"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
