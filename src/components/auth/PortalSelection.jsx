import { G } from "../../theme";

export default function PortalSelection({ onSelect }) {
  const portals = [
    { role: "admin",      icon: "🛡️", label: "Admin",      desc: "Manage platform & data security",   color: G.rose   },
    { role: "doctor",     icon: "🩺", label: "Doctor",     desc: "Consultations & e-prescriptions",   color: G.accent },
    { role: "patient",    icon: "🏥", label: "Patient",    desc: "Book appointments & access records", color: G.green  },
    { role: "pharmacist", icon: "💊", label: "Pharmacist", desc: "Manage prescriptions & inventory",   color: G.amber  },
  ];
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: G.bg, padding: 24, position: "relative", overflow: "hidden" }}>
      {[G.rose, G.accent, G.green, G.amber].map((c, i) => (
        <div key={i} style={{ position: "absolute", top: `${[14, 10, 74, 80][i]}%`, left: `${[10, 80, 14, 75][i]}%`, width: 240, height: 240, borderRadius: "50%", background: `${c}07`, filter: "blur(70px)", pointerEvents: "none" }} />
      ))}
      <div style={{ textAlign: "center", marginBottom: 44, animation: "fadeUp .5s ease", position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 54, marginBottom: 10, animation: "float 3s ease infinite" }}>⚕️</div>
        <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-0.04em" }}>MediConnect</h1>
        <p style={{ color: G.textMuted, fontSize: 15, marginTop: 8, maxWidth: 380 }}>Virtual healthcare platform — select a portal to sign in or register.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18, width: "min(680px,92vw)", position: "relative", zIndex: 1 }}>
        {portals.map((p, i) => (
          <div key={p.role} style={{ animation: `fadeUp ${.4 + i * .08}s ease` }}>
            <button onClick={() => onSelect(p.role)}
              style={{ width: "100%", background: G.surface, border: `1px solid ${G.border}`, borderRadius: 20, padding: 24, cursor: "pointer", textAlign: "left", transition: "all .3s", fontFamily: "'Outfit',sans-serif" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = p.color; e.currentTarget.style.background = `${p.color}0a`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = G.border; e.currentTarget.style.background = G.surface; }}>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: `${p.color}22`, border: `1.5px solid ${p.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 14 }}>{p.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 17, color: G.text, marginBottom: 5 }}>{p.label} Portal</div>
              <div style={{ fontSize: 13, color: G.textMuted, marginBottom: 14 }}>{p.desc}</div>
              <div style={{ color: p.color, fontSize: 13, fontWeight: 600 }}>Login / Register →</div>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
