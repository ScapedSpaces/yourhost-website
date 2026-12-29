/* @ds-bundle: {"format":4,"namespace":"YourHostDesignSystem_75d3b7","components":[{"name":"Eyebrow","sourcePath":"components/brand/Eyebrow.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"FeatureItem","sourcePath":"components/cards/FeatureItem.jsx"},{"name":"JournalCard","sourcePath":"components/cards/JournalCard.jsx"},{"name":"PropertyCard","sourcePath":"components/cards/PropertyCard.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Callout","sourcePath":"components/feedback/Callout.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Footer","sourcePath":"components/navigation/Footer.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"}],"sourceHashes":{"components/brand/Eyebrow.jsx":"ad51aaef3ffc","components/brand/Logo.jsx":"6ea6323ea128","components/cards/FeatureItem.jsx":"d5e59151f178","components/cards/JournalCard.jsx":"4b969e3d08e2","components/cards/PropertyCard.jsx":"f7b6bccb8777","components/core/Badge.jsx":"e2211593afa2","components/core/Button.jsx":"4ecf9973ac13","components/core/IconButton.jsx":"300478d9a60d","components/core/Tag.jsx":"570cd69668f8","components/feedback/Callout.jsx":"428beca37d55","components/forms/Checkbox.jsx":"851e05b1c4b9","components/forms/Input.jsx":"432d3697785d","components/forms/Select.jsx":"718593f01b45","components/navigation/Footer.jsx":"0a1e9e149dd4","components/navigation/NavBar.jsx":"5bd57af7b4c9","ui_kits/marketing-site/AboutPage.jsx":"3941aeedac1c","ui_kits/marketing-site/Home.jsx":"1f0258d1cd7d","ui_kits/marketing-site/JournalPage.jsx":"d251f955ba85","ui_kits/marketing-site/PropertyPage.jsx":"93953e605d24"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.YourHostDesignSystem_75d3b7 = window.YourHostDesignSystem_75d3b7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Eyebrow.jsx
try { (() => {
/** Small tracked uppercase label — the brand's one allowed all-caps device.
 * Used above headlines, in section kickers, and card meta. */
function Eyebrow({
  children,
  tone = 'accent'
}) {
  const color = tone === 'accent' ? 'var(--text-accent)' : tone === 'inverse' ? 'var(--text-inverse-muted)' : 'var(--text-secondary)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: 'var(--letter-spacing-eyebrow)',
      textTransform: 'uppercase',
      color
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
/** Live-type wordmark lockup — "your host." with signature yellow full stop.
 * No logo file exists in the brand assets; this renders real text so it
 * stays crisp at any size and is easy to recolor for light/dark contexts.
 * Set `northStar` to prefix the small Noble Constellation ✶ endorsement
 * mark — keep it small; it certifies, it never competes with the wordmark. */
function Logo({
  tone = 'dark',
  size = 28,
  showDescriptor = false,
  northStar = false
}) {
  const ink = tone === 'light' ? 'var(--text-inverse)' : 'var(--text-primary)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-wordmark)',
      fontWeight: 'var(--font-wordmark-weight)',
      fontSize: size,
      lineHeight: 1,
      color: ink,
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: size * 0.22
    }
  }, northStar && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--noble-yellow)',
      fontSize: size * 0.55
    },
    "aria-hidden": "true"
  }, "\u2736"), /*#__PURE__*/React.createElement("span", null, "your host", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--noble-yellow)'
    }
  }, "."))), showDescriptor && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: Math.max(10, size * 0.22),
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--noble-yellow)'
    }
  }, "Boutique Hospitality Management"));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/cards/FeatureItem.jsx
try { (() => {
/** Small feature row with icon — used in "We take care of" style feature grids. */
function FeatureItem({
  icon,
  title,
  description
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    style: {
      width: 22,
      height: 22,
      color: 'var(--text-primary)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--letter-spacing-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-primary)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)'
    }
  }, description));
}
Object.assign(__ds_scope, { FeatureItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/FeatureItem.jsx", error: String((e && e.message) || e) }); }

// components/cards/JournalCard.jsx
try { (() => {
/** Journal (editorial story) card — image, eyebrow category, serif title. */
function JournalCard({
  image,
  category,
  title,
  readTime
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'block',
      color: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '3/2',
      overflow: 'hidden',
      background: 'var(--stone)'
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: title,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'flex-end',
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "Photo \u2014 ", category))), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--letter-spacing-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-accent)'
    }
  }, category), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      marginTop: 6,
      color: 'var(--text-primary)'
    }
  }, title), readTime && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-muted)',
      marginTop: 6
    }
  }, readTime)));
}
Object.assign(__ds_scope, { JournalCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/JournalCard.jsx", error: String((e && e.message) || e) }); }

// components/cards/PropertyCard.jsx
try { (() => {
/** Edge-to-edge photography card for a managed home — no border, no shadow.
 * Name (serif) + one-line tagline (sans) caption below the image. */
function PropertyCard({
  image,
  name,
  tagline,
  location,
  badge
}) {
  return /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      display: 'block',
      color: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: '4/5',
      overflow: 'hidden',
      background: 'var(--stone)'
    }
  }, image ? /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform var(--duration-slow) var(--ease-editorial)'
    },
    onMouseEnter: e => e.currentTarget.style.transform = 'scale(1.05)',
    onMouseLeave: e => e.currentTarget.style.transform = 'scale(1)'
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'flex-end',
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "Photo \u2014 ", name)), badge && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 14,
      left: 14
    }
  }, badge)), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 21,
      color: 'var(--text-primary)'
    }
  }, name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, tagline), location && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-muted)',
      marginTop: 6
    }
  }, location)));
}
Object.assign(__ds_scope, { PropertyCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/PropertyCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
/** Small status/meta label — sits on imagery or beside listings (e.g. "New", "Book direct"). */
function Badge({
  children,
  tone = 'accent'
}) {
  const tones = {
    accent: {
      background: 'var(--noble-yellow)',
      color: 'var(--accent-ink)'
    },
    dark: {
      background: 'var(--charcoal-black)',
      color: 'var(--text-inverse)'
    },
    light: {
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-subtle)'
    }
  };
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-block',
      fontFamily: 'var(--font-body)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      padding: '5px 10px',
      borderRadius: 'var(--radius-sm)',
      ...tones[tone]
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
/** Primary interactive control. Sharp-edged, minimal radius, uppercase
 * tracked label — the only element allowed to fill with Noble Yellow. */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  onClick,
  href
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    fontSize: size === 'sm' ? 12 : 13,
    letterSpacing: 'var(--letter-spacing-button)',
    textTransform: 'uppercase',
    borderRadius: 'var(--radius-sm)',
    padding: size === 'sm' ? '10px 16px' : '14px 26px',
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'background var(--duration-base) var(--ease-editorial), opacity var(--duration-fast), color var(--duration-base)',
    textDecoration: 'none',
    whiteSpace: 'nowrap'
  };
  const variants = {
    primary: {
      background: 'var(--accent)',
      color: 'var(--accent-ink)'
    },
    dark: {
      background: 'var(--charcoal-black)',
      color: 'var(--text-inverse)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-default)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)'
    },
    'outline-inverse': {
      background: 'transparent',
      color: 'var(--text-inverse)',
      borderColor: 'var(--border-inverse)'
    }
  };
  const style = {
    ...base,
    ...variants[variant]
  };
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, {
    href: href,
    style: style,
    disabled: !href ? disabled : undefined,
    onClick: disabled ? undefined : onClick
  }, icon && /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    style: {
      width: 15,
      height: 15
    }
  }), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
/** Minimal icon-only control for nav/utility actions (menu, close, search). */
function IconButton({
  icon,
  label,
  tone = 'dark',
  onClick
}) {
  const color = tone === 'light' ? 'var(--text-inverse)' : 'var(--text-primary)';
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    onClick: onClick,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: 36,
      height: 36,
      background: 'transparent',
      border: 'none',
      borderRadius: 'var(--radius-sm)',
      color,
      cursor: 'pointer',
      transition: 'opacity var(--duration-fast)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": icon,
    style: {
      width: 20,
      height: 20
    }
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
/** Small filter/category pill — the one place a full pill radius is used. */
function Tag({
  children,
  active = false,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: '0.02em',
      padding: '8px 16px',
      borderRadius: 'var(--radius-pill)',
      border: `1px solid ${active ? 'var(--charcoal-black)' : 'var(--border-default)'}`,
      background: active ? 'var(--charcoal-black)' : 'transparent',
      color: active ? 'var(--text-inverse)' : 'var(--text-primary)',
      cursor: 'pointer',
      transition: 'background var(--duration-fast), color var(--duration-fast)'
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Callout.jsx
try { (() => {
/** Quiet inline notice — used for house rules, booking confirmations, form errors. */
function Callout({
  children,
  tone = 'neutral'
}) {
  const tones = {
    neutral: {
      background: 'var(--surface-sunken)',
      color: 'var(--text-primary)',
      borderColor: 'var(--border-default)'
    },
    accent: {
      background: '#FFF8DE',
      color: 'var(--text-primary)',
      borderColor: 'var(--noble-yellow)'
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 20px',
      borderLeft: `2px solid ${tones[tone].borderColor}`,
      background: tones[tone].background,
      color: tones[tone].color,
      font: 'var(--text-body-sm)'
    }
  }, children);
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Callout.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/** Simple square checkbox with custom yellow check — form consent, filters. */
function Checkbox({
  label,
  checked,
  onChange
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--text-primary)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      border: `1px solid ${checked ? 'var(--charcoal-black)' : 'var(--border-default)'}`,
      background: checked ? 'var(--charcoal-black)' : 'transparent',
      borderRadius: 'var(--radius-sm)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      background: 'var(--noble-yellow)'
    }
  })), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    style: {
      display: 'none'
    }
  }), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
/** Minimal underline-style text field — quiet, editorial, no heavy borders. */
function Input({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  required = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, label, required && ' *'), /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    required: required,
    style: {
      font: 'var(--text-body)',
      padding: '12px 4px',
      border: 'none',
      borderBottom: '1px solid var(--border-default)',
      background: 'transparent',
      color: 'var(--text-primary)',
      outline: 'none'
    }
  }));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
/** Minimal native select styled to match Input — used for guest counts, dates. */
function Select({
  label,
  value,
  onChange,
  children
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-body)'
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'var(--text-secondary)'
    }
  }, label), /*#__PURE__*/React.createElement("select", {
    value: value,
    onChange: onChange,
    style: {
      font: 'var(--text-body)',
      padding: '12px 4px',
      border: 'none',
      borderBottom: '1px solid var(--border-default)',
      background: 'transparent',
      color: 'var(--text-primary)',
      outline: 'none'
    }
  }, children));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Footer.jsx
try { (() => {
/** Dark full-width footer — wordmark, nav columns, one-line legal. */
function Footer() {
  const cols = [{
    title: 'Stay',
    links: ['Our Collection', 'Book Direct', 'Gift Cards']
  }, {
    title: 'Host',
    links: ['List Your Home', 'Owner Login', 'How It Works']
  }, {
    title: 'Company',
    links: ['About', 'Journal', 'Contact']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--charcoal-black)',
      color: 'var(--text-inverse)',
      padding: 'var(--space-9) var(--container-pad) var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 48,
      marginBottom: 'var(--space-8)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 320
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    tone: "light",
    size: 28,
    showDescriptor: true
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 'var(--space-4)',
      font: 'var(--text-body-sm)',
      color: 'var(--text-inverse-muted)'
    }
  }, "For exceptional homes and unforgettable stays.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 64
    }
  }, cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.title
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--noble-yellow)',
      marginBottom: 14
    }
  }, c.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, c.links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-inverse-muted)'
    }
  }, l))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid var(--border-inverse)',
      paddingTop: 'var(--space-5)',
      display: 'flex',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12,
      font: 'var(--text-caption)',
      color: 'var(--text-inverse-muted)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 ", new Date().getFullYear(), " your host. Cape Town, South Africa."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--noble-yellow)'
    }
  }, "\u2736 Guided by the North Star. A Noble Constellation Company.")));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Footer.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
/** Slim persistent top nav — wordmark left, text links + one yellow CTA right.
 * Transparent over hero imagery by default; pass solid for scrolled/inner pages. */
function NavBar({
  solid = false,
  active = 'Stay',
  onNavigate
}) {
  const links = ['Stay', 'Host', 'Journal', 'About'];
  const tone = solid ? 'dark' : 'light';
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px var(--container-pad)',
      background: solid ? 'var(--surface-page)' : 'transparent',
      borderBottom: solid ? '1px solid var(--border-subtle)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    tone: tone,
    size: 22
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 32
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    onClick: e => {
      if (onNavigate) {
        e.preventDefault();
        onNavigate(l);
      }
    },
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: 'var(--letter-spacing-nav)',
      textTransform: 'uppercase',
      color: l === active ? solid ? 'var(--text-accent)' : 'var(--noble-yellow)' : solid ? 'var(--text-primary)' : 'var(--text-inverse)'
    }
  }, l)), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "sm"
  }, "Book Direct"), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "menu",
    label: "Menu",
    tone: tone
  })));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/AboutPage.jsx
try { (() => {
function AboutPage({
  navigate
}) {
  const {
    NavBar,
    Footer,
    Eyebrow,
    Button
  } = window.YourHostDesignSystem_75d3b7;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    solid: true,
    active: "About",
    onNavigate: l => {
      if (l === 'Stay' || l === 'Host') navigate('home');
      if (l === 'Journal') navigate('journal');
      if (l === 'About') navigate('about');
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-9) var(--container-pad)',
      maxWidth: 780
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "About"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 52,
      margin: '14px 0 var(--space-6)'
    }
  }, "We are not property managers. We are hosts."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--text-secondary)',
      marginBottom: 'var(--space-5)'
    }
  }, "We don't list homes. We curate them. Every home in our collection has its own personality, story and identity \u2014 our role is to elevate each one into a boutique hospitality experience."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--text-secondary)'
    }
  }, "We partner with homeowners across Cape Town to professionally manage exceptional homes, and we curate unforgettable stays for guests who book direct.")), /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '21/9',
      overflow: 'hidden',
      background: 'var(--stone)',
      display: 'flex',
      alignItems: 'flex-end',
      padding: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "Photography placeholder \u2014 the host team on site")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 'var(--space-9)',
      padding: 'var(--space-9) var(--container-pad)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "For Homeowners"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 32,
      margin: '12px 0'
    }
  }, "My home couldn't be in better hands."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-secondary)',
      marginBottom: 'var(--space-5)'
    }
  }, "Professional management, thoughtful hosting, and a brand built around your home \u2014 not a listing."), /*#__PURE__*/React.createElement(Button, {
    variant: "outline"
  }, "Partner With Us")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "For Guests"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 32,
      margin: '12px 0'
    }
  }, "I'm about to stay somewhere exceptional."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-secondary)',
      marginBottom: 'var(--space-5)'
    }
  }, "More value, more flexibility, and a better experience \u2014 always, when you book direct."), /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    onClick: () => navigate('journal')
  }, "Explore Our Collection"))), /*#__PURE__*/React.createElement(Footer, null));
}
window.AboutPage = AboutPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/AboutPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/Home.jsx
try { (() => {
function Placeholder({
  label,
  tone = 'light'
}) {
  const bg = tone === 'dark' ? 'var(--soft-black)' : 'var(--stone)';
  const fg = tone === 'dark' ? 'var(--text-inverse-muted)' : 'var(--text-muted)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      background: bg,
      display: 'flex',
      alignItems: 'flex-end',
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: fg
    }
  }, label));
}
function Home({
  navigate
}) {
  const {
    NavBar,
    Footer,
    Button,
    Eyebrow,
    FeatureItem,
    PropertyCard,
    JournalCard,
    Badge
  } = window.YourHostDesignSystem_75d3b7;
  const homes = [{
    name: 'Hush',
    tagline: 'Slow down. Stay awhile.',
    location: 'Melkbosstrand'
  }, {
    name: 'Shades of Green',
    tagline: 'Nature inside.',
    location: 'Melkbosstrand'
  }, {
    name: 'The Nook',
    tagline: 'Your coastal hideaway.',
    location: 'Scarborough'
  }, {
    name: 'Sixteen Manhattan',
    tagline: 'Urban. Stylish. Effortless.',
    location: 'Century City'
  }];
  const stories = [{
    category: 'Neighbourhood Guides',
    title: 'A morning in Melkbosstrand',
    readTime: '4 min read'
  }, {
    category: 'Hosting',
    title: "It's not just where you stay",
    readTime: '3 min read'
  }, {
    category: 'Design',
    title: 'Fresh linen, quiet mornings',
    readTime: '5 min read'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '92vh',
      minHeight: 620,
      background: 'var(--charcoal-black)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'flex-end',
      padding: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: 'var(--text-inverse-muted)'
    }
  }, "Photography placeholder \u2014 golden-hour lifestyle shot")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    active: "Stay",
    onNavigate: l => {
      if (l === 'Stay' || l === 'Host') navigate('home');
      if (l === 'Journal') navigate('journal');
      if (l === 'About') navigate('about');
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '10%',
      left: 'var(--container-pad)',
      maxWidth: 620,
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "inverse"
  }, "Boutique Hospitality Management"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--text-display-lg)',
      color: 'var(--text-inverse)',
      margin: '14px 0 20px',
      fontFamily: 'var(--font-display)'
    }
  }, "For exceptional homes and unforgettable stays."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-inverse-muted)',
      maxWidth: 460,
      marginBottom: 'var(--space-6)'
    }
  }, "We partner with homeowners to professionally manage exceptional homes and curate unforgettable stays for their guests."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => navigate('journal')
  }, "Explore Our Collection"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline-inverse",
    icon: "arrow-right",
    onClick: () => navigate('about')
  }, "Host With Us")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 40,
      padding: 'var(--space-8) var(--container-pad)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement(FeatureItem, {
    icon: "home",
    title: "Curated Homes",
    description: "A handpicked collection of exceptional homes in extraordinary locations."
  }), /*#__PURE__*/React.createElement(FeatureItem, {
    icon: "user",
    title: "Thoughtful Hosting",
    description: "We care for every detail so you can enjoy a seamless, effortless stay."
  }), /*#__PURE__*/React.createElement(FeatureItem, {
    icon: "shield-check",
    title: "Professional Management",
    description: "We protect your investment and optimise performance with care and transparency."
  }), /*#__PURE__*/React.createElement(FeatureItem, {
    icon: "calendar",
    title: "Book Direct",
    description: "More value, more flexibility and a better experience when you book direct."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-9) var(--container-pad)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Our Collection"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 40,
      margin: '10px 0 0',
      maxWidth: 440
    }
  }, "A collection of exceptional places to stay.")), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    onClick: () => navigate('journal')
  }, "Explore all homes")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, homes.map(h => /*#__PURE__*/React.createElement("div", {
    key: h.name,
    style: {
      cursor: 'pointer'
    },
    onClick: () => navigate('property', h)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4/5',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Placeholder, {
    label: `Photo — ${h.name}`
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 21
    }
  }, h.name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, h.tagline), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-muted)',
      marginTop: 6
    }
  }, h.location)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--charcoal-black)',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      alignItems: 'stretch'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-9) var(--container-pad)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    tone: "inverse"
  }, "We Host. You Enjoy."), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 38,
      color: 'var(--text-inverse)',
      margin: '14px 0 var(--space-4)',
      maxWidth: 420
    }
  }, "More than management. It's hospitality."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body)',
      color: 'var(--text-inverse-muted)',
      maxWidth: 420,
      marginBottom: 'var(--space-6)'
    }
  }, "We combine local knowledge, meticulous care and a passion for hospitality to create better outcomes for homeowners and unforgettable experiences for guests."), /*#__PURE__*/React.createElement(Button, {
    variant: "outline-inverse",
    icon: "arrow-right",
    onClick: () => navigate('about')
  }, "Discover Our Approach")), /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: 340
    }
  }, /*#__PURE__*/React.createElement(Placeholder, {
    label: "Photo \u2014 morning coffee, fresh linen",
    tone: "dark"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--noble-yellow)',
      padding: 'var(--space-9) var(--container-pad)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Journal"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 40,
      margin: '10px 0 0',
      maxWidth: 480
    }
  }, "Local stories. Curated for you.")), /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    onClick: () => navigate('journal')
  }, "Visit the Journal")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, stories.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.title,
    style: {
      cursor: 'pointer'
    },
    onClick: () => navigate('journal')
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '3/2',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Placeholder, {
    label: `Photo — ${s.category}`,
    tone: "dark"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--letter-spacing-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-primary)'
    }
  }, s.category), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 22,
      marginTop: 6
    }
  }, s.title), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--ink-70)',
      marginTop: 6
    }
  }, s.readTime)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--charcoal-black)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--space-7) var(--container-pad)',
      gap: 'var(--space-6)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 'var(--radius-pill)',
      border: '1px solid var(--border-inverse)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-wordmark)',
      fontWeight: 300,
      fontSize: 20,
      color: 'var(--text-inverse)'
    }
  }, "yh", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--noble-yellow)'
    }
  }, "."))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 26,
      color: 'var(--text-inverse)'
    }
  }, "Ready to experience the difference?"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-inverse-muted)',
      marginTop: 4
    }
  }, "Let's create exceptional results, together."))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    icon: "arrow-right"
  }, "Get In Touch")), /*#__PURE__*/React.createElement(Footer, null));
}
window.Home = Home;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/JournalPage.jsx
try { (() => {
function JournalPage({
  navigate
}) {
  const {
    NavBar,
    Footer,
    Eyebrow,
    JournalCard,
    Tag
  } = window.YourHostDesignSystem_75d3b7;
  const stories = [{
    category: 'Neighbourhood Guides',
    title: 'A morning in Melkbosstrand',
    readTime: '4 min read'
  }, {
    category: 'Hosting',
    title: "It's not just where you stay",
    readTime: '3 min read'
  }, {
    category: 'Design',
    title: 'Fresh linen, quiet mornings',
    readTime: '5 min read'
  }, {
    category: 'Food',
    title: 'Bread, wine, and long afternoons',
    readTime: '6 min read'
  }, {
    category: 'Architecture',
    title: 'Timber decks and ocean air',
    readTime: '4 min read'
  }, {
    category: 'Guest Stories',
    title: 'Why we keep coming back to Hush',
    readTime: '3 min read'
  }];
  const filters = ['All', 'Neighbourhood Guides', 'Design', 'Food', 'Hosting', 'Guest Stories'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    solid: true,
    active: "Journal",
    onNavigate: l => {
      if (l === 'Stay' || l === 'Host') navigate('home');
      if (l === 'Journal') navigate('journal');
      if (l === 'About') navigate('about');
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'var(--space-9) var(--container-pad) var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Journal"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 52,
      margin: '14px 0 var(--space-6)',
      maxWidth: 640
    }
  }, "Local stories, curated for you."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 'var(--space-7)'
    }
  }, filters.map((f, i) => /*#__PURE__*/React.createElement(Tag, {
    key: f,
    active: i === 0
  }, f))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, stories.map(s => /*#__PURE__*/React.createElement(JournalCard, {
    key: s.title,
    category: s.category,
    title: s.title,
    readTime: s.readTime
  })))), /*#__PURE__*/React.createElement(Footer, null));
}
window.JournalPage = JournalPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/JournalPage.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing-site/PropertyPage.jsx
try { (() => {
function Placeholder({
  label,
  tone = 'light'
}) {
  const bg = tone === 'dark' ? 'var(--soft-black)' : 'var(--stone)';
  const fg = tone === 'dark' ? 'var(--text-inverse-muted)' : 'var(--text-muted)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: '100%',
      background: bg,
      display: 'flex',
      alignItems: 'flex-end',
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-caption)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: fg
    }
  }, label));
}
function PropertyPage({
  property,
  navigate
}) {
  const {
    NavBar,
    Footer,
    Button,
    Eyebrow,
    Badge,
    Input,
    Select
  } = window.YourHostDesignSystem_75d3b7;
  const p = property || {
    name: 'Hush',
    tagline: 'Slow down. Stay awhile.',
    location: 'Melkbosstrand'
  };
  const amenities = ['Sea views', 'Fireplace', 'Fibre wifi', 'Fully equipped kitchen', 'Private garden', 'Braai area'];
  const gallery = ['Living room', 'Deck at sunset', 'Bedroom', 'Kitchen'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)'
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    solid: true,
    active: "Stay",
    onNavigate: l => {
      if (l === 'Stay' || l === 'Host') navigate('home');
      if (l === 'Journal') navigate('journal');
      if (l === 'About') navigate('about');
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: '70vh',
      minHeight: 460
    }
  }, /*#__PURE__*/React.createElement(Placeholder, {
    label: `Photo — ${p.name}`,
    tone: "dark"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr',
      gap: 'var(--space-9)',
      padding: 'var(--space-9) var(--container-pad)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, p.location), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 56,
      margin: '14px 0 6px'
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontStyle: 'italic',
      fontSize: 22,
      color: 'var(--text-secondary)',
      marginBottom: 'var(--space-6)'
    }
  }, p.tagline), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--text-body-lg)',
      color: 'var(--text-secondary)',
      maxWidth: 560,
      marginBottom: 'var(--space-7)'
    }
  }, "A quiet retreat above the Atlantic, ", p.name, " pairs timber decks and soft linen with slow mornings and long golden afternoons \u2014 hosted, not just handed over."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--space-4)',
      marginBottom: 'var(--space-8)'
    }
  }, amenities.map(a => /*#__PURE__*/React.createElement("div", {
    key: a,
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-primary)',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "check",
    style: {
      width: 15,
      height: 15,
      color: 'var(--text-accent)'
    }
  }), a))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: 'var(--grid-gap)'
    }
  }, gallery.map((label, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      aspectRatio: '4/3',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(Placeholder, {
    label: `Photo — ${label}`
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'start',
      border: '1px solid var(--border-subtle)',
      padding: 'var(--space-6)',
      position: 'sticky',
      top: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-eyebrow)',
      letterSpacing: 'var(--letter-spacing-eyebrow)',
      textTransform: 'uppercase',
      color: 'var(--text-muted)',
      marginBottom: 4
    }
  }, "From"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 34,
      marginBottom: 'var(--space-5)'
    }
  }, "R 4,200 ", /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--text-body-sm)',
      color: 'var(--text-muted)'
    }
  }, "/ night")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 'var(--space-4)',
      marginBottom: 'var(--space-5)'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Check in",
    type: "date"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Check out",
    type: "date"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 'var(--space-6)'
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Guests"
  }, /*#__PURE__*/React.createElement("option", null, "2 guests"), /*#__PURE__*/React.createElement("option", null, "4 guests"), /*#__PURE__*/React.createElement("option", null, "6 guests"))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "md",
    href: "../booking-flow/index.html"
  }, "Book Direct"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--text-caption)',
      color: 'var(--text-muted)',
      marginTop: 12,
      textAlign: 'center'
    }
  }, "Better rates, always \u2014 no booking fees."))), /*#__PURE__*/React.createElement(Footer, null));
}
window.PropertyPage = PropertyPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing-site/PropertyPage.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.FeatureItem = __ds_scope.FeatureItem;

__ds_ns.JournalCard = __ds_scope.JournalCard;

__ds_ns.PropertyCard = __ds_scope.PropertyCard;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.NavBar = __ds_scope.NavBar;

})();
