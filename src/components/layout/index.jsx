import { G } from "../../theme";
import { Avatar, Badge, Btn } from "../ui";

export function Sidebar({ items, active, onSelect, role, user, onLogout }) {
  const rc = { admin: G.rose, doctor: G.accent, patient: G.green, pharmacist: G.amber };
  const c = rc[role];
  return (
    <div style={{ width: 255, background: G.surface, borderRight: `1px solid ${G.border}`, display: "flex", flexDirection: "column", height: "100vh", position: "fixed", left: 0, top: 0, zIndex: 100 }}>
      {/* Brand */}
      <div style={{ padding: "20px 18px", borderBottom: `1px solid ${G.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: `linear-gradient(135deg,${c},${c}88)`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, animation: "float 3s ease infinite" }}>⚕️</div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 15, letterSpacing: "-0.02em" }}>MediConnect</div>
            <div style={{ fontSize: 10, color: G.textMuted, fontFamily: "'Space Mono',monospace" }}>Virtual Health</div>
          </div>
        </div>
      </div>
      {/* User info */}
      <div style={{ padding: "13px 18px", borderBottom: `1px solid ${G.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Avatar name={user.name} color={c} size={36} />
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontWeight: 600, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{user.name}</div>
            <Badge color={role === "admin" ? "rose" : role === "doctor" ? "accent" : role === "patient" ? "green" : "amber"}>{role}</Badge>
          </div>
        </div>
      </div>
      {/* Nav */}
      <nav style={{ flex: 1, padding: "10px 0", overflowY: "auto" }}>
        {items.map(item => (
          <button key={item.id} onClick={() => onSelect(item.id)}
            style={{ width: "100%", display: "flex", alignItems: "center", gap: 11, padding: "10px 18px", background: active === item.id ? `${c}18` : "transparent", border: "none", borderLeft: active === item.id ? `3px solid ${c}` : "3px solid transparent", color: active === item.id ? c : G.textMuted, fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: active === item.id ? 600 : 400, cursor: "pointer", transition: "all .2s", textAlign: "left" }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>
      {/* Logout */}
      <div style={{ padding: 14, borderTop: `1px solid ${G.border}` }}>
        <Btn onClick={onLogout} variant="ghost" style={{ width: "100%", justifyContent: "center" }}>🚪 Sign Out</Btn>
      </div>
    </div>
  );
}

export function Layout({ children, sidebar }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {sidebar}
      <main style={{ flex: 1, marginLeft: 255, padding: 28, overflowY: "auto", minHeight: "100vh" }}>
        {children}
      </main>
    </div>
  );
}

export function PH({ title, subtitle, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 26, animation: "fadeUp .4s ease" }}>
      <div>
        <h1 style={{ fontSize: 25, fontWeight: 800, letterSpacing: "-0.03em" }}>{title}</h1>
        {subtitle && <p style={{ color: G.textMuted, marginTop: 3, fontSize: 13 }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
