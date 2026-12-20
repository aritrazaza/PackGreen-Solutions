import { SERVICES_CONTENT } from "../assets";
import { Section } from "@astryxdesign/core/Section";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { Icon } from "@astryxdesign/core/Icon";
import { RiPencilRulerLine, RiTruckLine, RiPaletteLine } from "@remixicon/react";

const icons = [RiPencilRulerLine, RiTruckLine, RiPaletteLine];

const Services = () => {
  return (
    <Section id="services" variant="transparent" padding={0}>
      <div className="pg-section-pad">
        <div className="pg-container pg-split-services">
          <div className="pg-copy">
            <p className="pg-eyebrow">Services</p>
            <h2 className="pg-h2">Practical help, from choice to delivery</h2>
            <p className="pg-lead">
              We make it easier for businesses to move away from single-use plastic with packaging that fits the product and the day-to-day work behind it.
            </p>
          </div>

          <div className="pg-service-list">
            {SERVICES_CONTENT.map((service, index) => {
              const IconComp = icons[index] || RiPencilRulerLine;
              return (
                <div key={service.title} className="pg-service-item">
                  <div className="pg-icon-box">
                    <Icon icon={IconComp} size="md" color="inherit" />
                  </div>
                  <div>
                    <p className="pg-service-num">0{index + 1}</p>
                    <h3 className="pg-service-title">{service.title}</h3>
                    <p className="pg-service-desc">{service.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Services;
