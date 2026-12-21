import { useEffect, useState } from "react";
import { HERO_CONTENT } from "../assets";
import logoMark from "../assets/logo-mark.png";
import { Button } from "@astryxdesign/core/Button";

const PHRASES = [
  { before: "that protects your ", italic: "product" },
  { before: "that replaces single-use ", italic: "plastic" },
  { before: "that fits your ", italic: "brand" },
  { before: "that shows up on ", italic: "time" },
];

const TOP_LEFT = "sustainable";
const TOP_RIGHT = "packaging";
const TYPE_STEP = 34;
const TOP_START = 120;
const TOP_RIGHT_START = TOP_START + TOP_LEFT.length * TYPE_STEP + 80;
const BOTTOM_START = TOP_RIGHT_START + TOP_RIGHT.length * TYPE_STEP + 180;
const FIRST_PHRASE_LEN = PHRASES[0].before.length + PHRASES[0].italic.length;
const LOGO_DELAY = BOTTOM_START + FIRST_PHRASE_LEN * TYPE_STEP + 220;

const renderChars = (text, baseDelay) =>
  [...text].map((ch, i) => (
    <span
      key={`${text}-${i}-${ch}`}
      className="pg-hero-char"
      style={{ "--char-delay": `${baseDelay + i * TYPE_STEP}ms` }}
      aria-hidden="true"
    >
      {ch === " " ? "\u00A0" : ch}
    </span>
  ));

const renderPhrase = (phrase, baseDelay) => {
  const before = [...phrase.before];
  const italic = [...phrase.italic];
  return (
    <span className="pg-hero-rotphrase-inner" aria-hidden="true">
      {before.map((ch, i) => (
        <span
          key={`b-${i}-${ch}`}
          className="pg-hero-char"
          style={{ "--char-delay": `${baseDelay + i * TYPE_STEP}ms` }}
        >
          {ch === " " ? "\u00A0" : ch}
        </span>
      ))}
      <em className="pg-hero-rotphrase-keyword">
        {italic.map((ch, i) => (
          <span
            key={`i-${i}-${ch}`}
            className="pg-hero-char"
            style={{ "--char-delay": `${baseDelay + (before.length + i) * TYPE_STEP}ms` }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </em>
    </span>
  );
};

const Hero = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const firstDelay = BOTTOM_START + FIRST_PHRASE_LEN * TYPE_STEP + 1800;
    let intervalId;
    const timeoutId = window.setTimeout(() => {
      setPhraseIndex((i) => (i + 1) % PHRASES.length);
      intervalId = window.setInterval(() => {
        setPhraseIndex((i) => (i + 1) % PHRASES.length);
      }, 2800);
    }, firstDelay);
    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, []);

  const phrase = PHRASES[phraseIndex];
  const phraseText = `${phrase.before}${phrase.italic}`;
  const phraseBaseDelay = phraseIndex === 0 ? BOTTOM_START : 80;

  return (
    <section id="home" className="pg-hero pg-hero-simple">
      <div className="pg-hero-shell pg-hero-shell-center">
        <div className="pg-hero-copy pg-hero-copy-center">
          <p className="pg-hero-eyebrow pg-hero-eyebrow-dark">Eco packaging for Canadian businesses</p>

          <h1 className="pg-hero-title pg-hero-title-dark" aria-label={`Sustainable packaging ${phraseText}`}>
            <span className="pg-hero-line">
              <span className="pg-hero-wordmark">
                <span className="pg-hero-word">{renderChars(TOP_LEFT, TOP_START)}</span>
                <img
                  src={logoMark}
                  alt=""
                  aria-hidden="true"
                  className="pg-hero-mark"
                  style={{ "--char-delay": `${LOGO_DELAY}ms` }}
                />
                <span className="pg-hero-word">{renderChars(TOP_RIGHT, TOP_RIGHT_START)}</span>
              </span>
            </span>
            <span className="pg-hero-rotator" aria-live="polite">
              <span key={phraseIndex} className="pg-hero-rotphrase pg-hero-rotphrase-active">
                {renderPhrase(phrase, phraseBaseDelay)}
              </span>
            </span>
          </h1>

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
