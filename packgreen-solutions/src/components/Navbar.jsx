import { useState } from "react";
import logo from "../assets/logo-navbar.svg";
import { LINKS } from "../assets/index";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import { RiCloseLine, RiMenuLine, RiPhoneLine, RiMailLine } from "@remixicon/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = (event, link) => {
    event.preventDefault();
    setIsOpen(false);
    window.history.pushState({}, "", link);
    window.dispatchEvent(new PopStateEvent("popstate"));
    if (link.includes("#")) {
      window.requestAnimationFrame(() => {
        document.querySelector(link.slice(link.indexOf("#")))?.scrollIntoView();
      });
    }
  };

  return (
    <header className="pg-nav">
      <div className="pg-nav-inner">
        <a href="/" onClick={(event) => navigate(event, "/")} aria-label="PackGreen home" className="pg-brand">
          <img src={logo} alt="PackGreen" />
        </a>

        <nav className="pg-nav-links" aria-label="Main navigation">
          {LINKS.map((link) => (
            <a key={link.name} href={link.link} onClick={(event) => navigate(event, link.link)} className="pg-nav-link">
              {link.name}
            </a>
          ))}
          <div className="pg-nav-actions">
            <Button label="Call us" variant="ghost" size="sm" icon={<Icon icon={RiPhoneLine} size="sm" color="inherit" />} href="tel:+14378781352" />
            <Button label="Email us" variant="secondary" size="sm" icon={<Icon icon={RiMailLine} size="sm" color="inherit" />} href="mailto:info@packgreen.ca" onClick={() => { window.location.href = "mailto:info@packgreen.ca"; }} />
          </div>
        </nav>

        <div className="pg-mobile-toggle">
          <Button
            label={isOpen ? "Close menu" : "Open menu"}
            isIconOnly
            variant="ghost"
            icon={<Icon icon={isOpen ? RiCloseLine : RiMenuLine} size="md" color="inherit" />}
            onClick={() => setIsOpen((v) => !v)}
          />
        </div>
      </div>

      {isOpen && (
        <div className="pg-mobile-menu">
          <div className="pg-mobile-menu-inner">
            {LINKS.map((link) => (
              <a key={link.name} href={link.link} onClick={(event) => navigate(event, link.link)}>
                {link.name}
              </a>
            ))}
            <a href="tel:+14378781352">+1 437 878 1352</a>
            <a href="mailto:info@packgreen.ca">info@packgreen.ca</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
