import { WHY_CONTENT } from "../assets";
import { Section } from "@astryxdesign/core/Section";
import { Icon } from "@astryxdesign/core/Icon";
import { RiLeafLine, RiShapeLine, RiRecycleLine, RiRulerLine, RiTruckLine, RiHeartLine } from "@remixicon/react";

const icons = [RiLeafLine, RiShapeLine, RiRecycleLine, RiRulerLine, RiTruckLine, RiHeartLine];

const WhySustainable = () => {
  return (
    <Section id="why-sustainable" variant="muted" padding={0}>
      <div className="pg-section-pad pg-section-muted">
        <div className="pg-container">
          <div style={{ maxWidth: 680, marginBottom: 40 }}>
            <p className="pg-eyebrow">Why it matters</p>
            <h2 className="pg-h2">{WHY_CONTENT.title}</h2>
          </div>

          <div className="pg-grid-3">
            {WHY_CONTENT.items.map((item, index) => {
              const IconComp = icons[index] || RiLeafLine;
              return (
                <div key={item.title} className="pg-card">
                  <div className="pg-icon-box">
                    <Icon icon={IconComp} size="md" color="inherit" />
                  </div>
                  <h3 className="pg-card-title">{item.title}</h3>
                  <p className="pg-card-desc">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default WhySustainable;
