import { useState } from "react";
import { Section } from "@astryxdesign/core/Section";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { Icon } from "@astryxdesign/core/Icon";
import { RiPhoneLine, RiMailLine } from "@remixicon/react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    setStatus("Opening your email app with this message.");
    window.location.href = `mailto:info@packgreen.ca?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Section id="contact" variant="transparent" padding={0}>
      <div className="pg-section-pad">
        <div className="pg-container pg-contact-grid">
          <div>
            <h2 className="pg-h2">Let's find the right packaging for your business</h2>
            <p className="pg-lead">
              Tell us what you ship or serve. We’ll help Canadian SMEs choose practical, lower-impact packaging that fits the product and supports compliance goals.
            </p>

            <div className="pg-contact-list">
              <div className="pg-contact-row">
                <div className="pg-icon-box">
                  <Icon icon={RiPhoneLine} size="md" color="inherit" />
                </div>
                <div>
                  <p className="pg-contact-label">Phone</p>
                  <a href="tel:+14378781352" className="pg-contact-value">+1 437 878 1352</a>
                </div>
              </div>

              <div className="pg-contact-row">
                <div className="pg-icon-box">
                  <Icon icon={RiMailLine} size="md" color="inherit" />
                </div>
                <div>
                  <p className="pg-contact-label">Email</p>
                  <a href="mailto:info@packgreen.ca" className="pg-contact-value">info@packgreen.ca</a>
                </div>
              </div>
            </div>

            <div className="pg-approach">
              <p className="pg-card-title" style={{ marginTop: 0 }}>Our approach</p>
              <p className="pg-card-desc">
                We help businesses replace single-use plastic with biodegradable, recyclable, and cost-conscious packaging, with clear guidance from selection to delivery.
              </p>
            </div>
          </div>

          <div className="pg-form-card">
            <form onSubmit={handleSubmit} className="pg-form">
              <div className="pg-form-row">
                <TextInput label="Name" value={name} onChange={setName} isRequired placeholder="Your name" autoComplete="name" width="100%" />
                <TextInput label="Email" type="email" value={email} onChange={setEmail} isRequired placeholder="you@company.com" autoComplete="email" width="100%" />
              </div>
              <TextInput label="Subject" value={subject} onChange={setSubject} isRequired placeholder="What do you need packaging for?" width="100%" />
              <TextArea label="Message" value={message} onChange={setMessage} isRequired placeholder="Tell us about your product, quantities, or the packaging you're looking to replace." rows={5} width="100%" />
              <div className="pg-form-actions">
                <Button label="Send message" variant="primary" type="submit" />
                <p className="pg-note">This opens your email app with the details you enter.</p>
              </div>
              {status ? <p className="pg-note" role="status" style={{ color: "var(--color-text-accent)" }}>{status}</p> : null}
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
