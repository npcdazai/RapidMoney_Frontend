"use client";

/**
 * Renders the design picked by the active theme's `theme_name`.
 *
 * <SiteThemeProvider> (in the layout) receives the flag and the pictures; the
 * other exports are slots placed around the site. A slot renders nothing, or
 * just its children, when the active design does not fill it, so "default"
 * leaves the site exactly as it is. Designs are code-split.
 *
 * To add a design: create a folder next to this file, list its slots in DESIGNS
 * and its pictures in assets.js, the backend's siteThemes.js and the admin's.
 */
import dynamic from "next/dynamic";
import { createContext, useContext } from "react";

const DESIGNS = {
  newyear: {
    Effects: dynamic(() => import("./newyear/Effects"), { ssr: false }),
    NavDecor: dynamic(() => import("./newyear/NavDecor")),
    LogoDecor: dynamic(() => import("./newyear/LogoHat")),
    Hero: dynamic(() => import("./newyear/HeroStage")),
    Cards: dynamic(() => import("./newyear/GoldCards")),
    Section: dynamic(() => import("./newyear/Section")),
    AboveFooter: dynamic(() => import("./newyear/Skyline")),
  },
  "newyear-gold": {
    Effects: dynamic(() => import("./newyear-gold/Effects"), { ssr: false }),
    NavDecor: dynamic(() => import("./newyear-gold/NavDecor")),
    LogoDecor: dynamic(() => import("./newyear-gold/LogoStar")),
    Hero: dynamic(() => import("./newyear-gold/HeroStage")),
    Cards: dynamic(() => import("./newyear-gold/GoldCards")),
    Section: dynamic(() => import("./newyear-gold/Section")),
    AboveFooter: dynamic(() => import("./newyear-gold/Skyline")),
  },
  sankranti: {
    Effects: dynamic(() => import("./sankranti/Effects"), { ssr: false }),
    NavDecor: dynamic(() => import("./sankranti/NavDecor")),
    LogoDecor: dynamic(() => import("./sankranti/LogoKite")),
    Hero: dynamic(() => import("./sankranti/HeroStage")),
    Cards: dynamic(() => import("./sankranti/GoldCards")),
    Section: dynamic(() => import("./sankranti/Section")),
    AboveFooter: dynamic(() => import("./sankranti/Skyline")),
  },
  republic: {
    Effects: dynamic(() => import("./republic/Effects"), { ssr: false }),
    NavDecor: dynamic(() => import("./republic/NavDecor")),
    LogoDecor: dynamic(() => import("./republic/LogoRosette")),
    Hero: dynamic(() => import("./republic/HeroStage")),
    Cards: dynamic(() => import("./republic/GoldCards")),
    Section: dynamic(() => import("./republic/Section")),
    AboveFooter: dynamic(() => import("./republic/Skyline")),
  },
};

const SiteThemeContext = createContext({ slots: {}, assets: {} });

/** { picture: url } for the active design. */
export const useThemeAssets = () => useContext(SiteThemeContext).assets;

const useSlot = (name) => useContext(SiteThemeContext).slots[name];

const Decoration = ({ slot }) => {
  const Slot = useSlot(slot);
  return Slot ? <Slot /> : null;
};

const Wrapper = ({ slot, children, ...props }) => {
  const Slot = useSlot(slot);
  return Slot ? <Slot {...props}>{children}</Slot> : children;
};

/** `decoratePage` is the theme's `decorate_page` flag: off leaves the sections bare. */
export function SiteThemeProvider({ themeName, decoratePage, assets, children }) {
  const { Section, ...rest } = DESIGNS[themeName] || {};
  const slots = decoratePage ? { ...rest, Section } : rest;
  return (
    <SiteThemeContext.Provider value={{ slots, assets }}>
      {children}
      <Decoration slot="Effects" />
    </SiteThemeContext.Provider>
  );
}

/** Inside the header, along its top edge. */
export const ThemeNavDecor = () => <Decoration slot="NavDecor" />;

/** On the logo; its parent must be position: relative. */
export const ThemeLogoDecor = () => <Decoration slot="LogoDecor" />;

/** Just above the footer. */
export const ThemeAboveFooter = () => <Decoration slot="AboveFooter" />;

/** Around the home page hero. */
export const ThemeHero = ({ children }) => <Wrapper slot="Hero">{children}</Wrapper>;

/** Around a section of cards. */
export const ThemeCards = ({ children }) => <Wrapper slot="Cards">{children}</Wrapper>;

/** Around a home page section; `name` picks its decorations. */
export const ThemeSection = ({ name, children }) => <Wrapper slot="Section" name={name}>{children}</Wrapper>;
