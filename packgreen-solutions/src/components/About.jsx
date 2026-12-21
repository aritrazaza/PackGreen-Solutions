import { ABOUT_CONTENT } from "../assets";
import { Section } from "@astryxdesign/core/Section";
import { Button } from "@astryxdesign/core/Button";

const About = () => {
  return (
    <Section id="about" variant="transparent" padding={0}>
      <div className="pg-section-pad">
        <div className="pg-container pg-split">
          <div>
            <img
              src={ABOUT_CONTENT.image}
              alt="Packaging materials prepared for shipping"
              loading="lazy"
              width="1200"
              height="900"
              className="pg-photo"
            />
          </div>

          <div className="pg-copy">
            <h2 className="pg-h2">
              About{" "}
              <span className="pg-about-brand">
                Pack<span className="pg-about-brand-green">Green</span>
              </span>
            </h2>
            <p className="pg-lead">{ABOUT_CONTENT.subtitle}</p>
            <div style={{ marginTop: 28 }}>
              <Button
                label="Get in touch"
                variant="secondary"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
