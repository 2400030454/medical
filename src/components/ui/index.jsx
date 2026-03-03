import { useState, useEffect } from "react";
import { G, STYLES } from "../../theme";

export function StyleInject() {
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = STYLES;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
  return null;
}

export function Badge({ children, color = "accent" }) {
  const m = {
    accent:  { bg: G.accentSoft,  fg: G.accent  },
    green:   { bg: G.greenSoft,   fg: G.green   },
    amber:   { bg: G.amberSoft,   fg: G.amber   },
    rose:    { bg: G.roseSoft,    fg: G.rose    },
    purple:  { bg: G.purpleSoft,  fg: G.purple  },
  };
  const c = m[color] || m.accent;
  return (
    <span style={{ background: c.bg, color: c.fg, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", fontFamily: "'Space Mono',monospace", whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
}

export function Card({ children, style = {} }) {
  return (
    <div style={{ background: G.surface, border: `1px solid ${G.border}`, borderRadius: 16, padding: 24, ...style }}>
      {children}
    </div>
  );
}

export function Btn({ children, onClick, variant = "primary", size = "md", style = {}, disabled = false, color: c }) {
  const vmap = {
    primary: { background: `linear-gradient(135deg,${G.accent},#0099cc)`, color: "#0a0e1a", border: "none" },
    ghost:   { background: "transparent", color: G.textDim, border: `1px solid ${G.border}` },
    danger:  { background: G.roseSoft,   color: G.rose,   border: `1px solid ${G.rose}44`  },
    success: { background: G.greenSoft,  color: G.green,  border: `1px solid ${G.green}44` },
    amber:   { background: G.amberSoft,  color: G.amber,  border: `1px solid ${G.amber}44` },
    custom:  { background: c ? `${c}22` : G.accentSoft, color: c || G.accent, border: `1px solid ${c ? c + "44" : G.accentSoft}` },
  };
  const smap = { sm: "7px 14px", md: "11px 22px", lg: "14px 28px" };
  const v = vmap[variant] || vmap.primary;
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{ ...v, padding: smap[size], borderRadius: 10, fontFamily: "'Outfit',sans-serif", fontWeight: 600, fontSize: size === "sm" ? 12 : 14, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? .5 : 1, transition: "all .2s", display: "inline-flex", alignItems: "center", gap: 6, ...style }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; }}
    >
      {children}
    </button>
  );
}

export function Inp({ label, value, onChange, type = "text", placeholder = "", error = "", hint = "", required = false }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ marginBottom: error ? 6 : 14 }}>
      {label && (
        <label style={{ display: "block", fontSize: 13, color: G.textDim, marginBottom: 5, fontWeight: 500 }}>
          {label}{required && <span style={{ color: G.rose }}> *</span>}
        </label>
      )}
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={{ width: "100%", background: G.surfaceAlt, border: `1px solid ${error ? G.rose : focus ? G.accent : G.border}`, borderRadius: 10, padding: "11px 14px", color: G.text, fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none", transition: "border-color .2s" }}
      />
      {error && <div style={{ fontSize: 12, color: G.rose, marginTop: 3 }}>⚠ {error}</div>}
      {hint && !error && <div style={{ fontSize: 11, color: G.textMuted, marginTop: 3 }}>{hint}</div>}
    </div>
  );
}

export function Sel({ label, value, onChange, options, required = false }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && (
        <label style={{ display: "block", fontSize: 13, color: G.textDim, marginBottom: 5, fontWeight: 500 }}>
          {label}{required && <span style={{ color: G.rose }}> *</span>}
        </label>
      )}
      <select value={value} onChange={e => onChange(e.target.value)}
        style={{ width: "100%", background: G.surfaceAlt, border: `1px solid ${G.border}`, borderRadius: 10, padding: "11px 14px", color: G.text, fontFamily: "'Outfit',sans-serif", fontSize: 14, outline: "none", cursor: "pointer" }}>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

export function Avatar({ name, size = 36, color = G.accent }) {
  const ini = name ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";
  return (
    <div style={{ width: size, height: size, borderRadius: "50%", background: `${color}22`, border: `2px solid ${color}44`, display: "flex", alignItems: "center", justifyContent: "center", color, fontSize: size * .34, fontWeight: 700, fontFamily: "'Space Mono',monospace", flexShrink: 0 }}>
      {ini}
    </div>
  );
}

export function Stat({ label, value, icon, color = G.accent }) {
  return (
    <Card style={{ textAlign: "center" }}>
      <div style={{ fontSize: 26, marginBottom: 4 }}>{icon}</div>
      <div style={{ fontSize: 26, fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 11, color: G.textMuted, marginTop: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</div>
    </Card>
  );
}

export function Modal({ title, children, onClose }) {
  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, backdropFilter: "blur(4px)", animation: "fadeUp .2s ease" }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <Card style={{ width: "min(500px,92vw)", maxHeight: "88vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ fontSize: 17, fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: G.textMuted, fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>
        {children}
      </Card>
    </div>
  );
}

export function AlertBox({ type = "error", children }) {
  const m = {
    error:   { bg: G.roseSoft,   c: G.rose,   icon: "⚠" },
    success: { bg: G.greenSoft,  c: G.green,  icon: "✓" },
    info:    { bg: G.accentSoft, c: G.accent, icon: "ℹ" },
  };
  const x = m[type] || m.error;
  return (
    <div style={{ background: x.bg, border: `1px solid ${x.c}44`, borderRadius: 9, padding: "10px 14px", marginBottom: 14, color: x.c, fontSize: 13, display: "flex", gap: 8, alignItems: "flex-start" }}>
      <span>{x.icon}</span><span>{children}</span>
    </div>
  );
}
