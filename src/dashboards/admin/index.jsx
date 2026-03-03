import { useState } from "react";
import { G } from "../../theme";
import { Card, Btn, Inp, Sel, Badge, Avatar, Stat, Modal, AlertBox } from "../../components/ui";
import { Sidebar, Layout, PH } from "../../components/layout";
import { APPTS } from "../../data/sampleData";
import { isEmail } from "../../utils/validators";

export default function AdminDashboard({ user, onLogout, users, setUsers }) {
  const [active, setActive] = useState("overview");
  const [addModal, setAddModal] = useState(false);
  const nav = [
    { id: "overview",     icon: "📊", label: "Overview" },
    { id: "users",        icon: "👥", label: "User Management" },
    { id: "appointments", icon: "📅", label: "Appointments" },
    { id: "settings",     icon: "⚙️", label: "Settings" },
    { id: "security",     icon: "🔒", label: "Security" },
  ];
  const render = () => {
    switch (active) {
      case "overview":     return <AdminOverview />;
      case "users":        return <AdminUsers users={users} setUsers={setUsers} onAdd={() => setAddModal(true)} />;
      case "appointments": return <AdminAppts />;
      case "settings":     return <AdminSettings />;
      case "security":     return <AdminSecurity />;
      default:             return <AdminOverview />;
    }
  };
  return (
    <Layout sidebar={<Sidebar items={nav} active={active} onSelect={setActive} role="admin" user={user} onLogout={onLogout} />}>
      {render()}
      {addModal && <Modal title="Add New User" onClose={() => setAddModal(false)}><AddUserModal users={users} setUsers={setUsers} onClose={() => setAddModal(false)} /></Modal>}
    </Layout>
  );
}

function AdminOverview() {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Admin Dashboard" subtitle="Platform overview & metrics" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 26 }}>
        <Stat label="Total Users"       value="1,284" icon="👥" color={G.accent} />
        <Stat label="Appointments"      value="342"   icon="📅" color={G.green} />
        <Stat label="Prescriptions"     value="891"   icon="💊" color={G.amber} />
        <Stat label="Active Doctors"    value="47"    icon="🩺" color={G.rose} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Recent Activity</h3>
          {[
            { e: "New patient registered",           t: "2 min ago",  icon: "👤", c: G.green   },
            { e: "Prescription #P-2891 issued",      t: "8 min ago",  icon: "💊", c: G.amber   },
            { e: "Dr. Kim completed consultation",   t: "15 min ago", icon: "🩺", c: G.accent  },
            { e: "Lab report uploaded",              t: "23 min ago", icon: "🧪", c: G.purple  },
            { e: "System backup completed",          t: "1 hr ago",   icon: "💾", c: G.textDim },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 11, padding: "10px 0", borderBottom: i < 4 ? `1px solid ${G.border}` : "none" }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: `${a.c}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{a.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{a.e}</div>
                <div style={{ fontSize: 11, color: G.textMuted, marginTop: 2 }}>{a.t}</div>
              </div>
            </div>
          ))}
        </Card>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>System Health</h3>
          {[
            { label: "Server Uptime",    value: "99.9%", pct: 99, color: G.green  },
            { label: "Database Load",    value: "34%",   pct: 34, color: G.amber  },
            { label: "API Response",     value: "142ms", pct: 60, color: G.accent },
            { label: "Active Sessions",  value: "287",   pct: 72, color: G.purple },
          ].map((m, i) => (
            <div key={i} style={{ marginBottom: 15 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 13 }}>
                <span style={{ color: G.textDim }}>{m.label}</span>
                <span style={{ fontWeight: 700, color: m.color }}>{m.value}</span>
              </div>
              <div style={{ height: 5, background: G.surfaceAlt, borderRadius: 3 }}>
                <div style={{ height: "100%", borderRadius: 3, background: m.color, width: `${m.pct}%` }} />
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function AdminUsers({ users, setUsers, onAdd }) {
  const suspend = id => setUsers(prev => prev.map(u => u.id === id ? { ...u, suspended: !u.suspended } : u));
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="User Management" subtitle={`${users.length} registered accounts`} action={<Btn onClick={onAdd}>+ Add User</Btn>} />
      <Card style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${G.border}` }}>
              {["User", "Role", "Email", "Phone", "Status", "Joined", "Actions"].map(h => (
                <th key={h} style={{ textAlign: "left", padding: "9px 14px", fontSize: 11, color: G.textMuted, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 600 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map(u => {
              const rc = { patient: "green", doctor: "accent", pharmacist: "amber", admin: "rose" }[u.role];
              return (
                <tr key={u.id} style={{ borderBottom: `1px solid ${G.border}` }}
                  onMouseEnter={e => e.currentTarget.style.background = G.surfaceAlt}
                  onMouseLeave={e => e.currentTarget.style.background = ""}>
                  <td style={{ padding: "12px 14px" }}><div style={{ display: "flex", alignItems: "center", gap: 9 }}><Avatar name={u.name} size={30} color={G.accent} /><span style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</span></div></td>
                  <td style={{ padding: "12px 14px" }}><Badge color={rc}>{u.role}</Badge></td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: G.textDim }}>{u.email}</td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: G.textDim }}>{u.phone || "—"}</td>
                  <td style={{ padding: "12px 14px" }}><Badge color={u.suspended ? "rose" : "green"}>{u.suspended ? "suspended" : "active"}</Badge></td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: G.textMuted }}>{u.joined}</td>
                  <td style={{ padding: "12px 14px" }}>{u.role !== "admin" && <Btn variant={u.suspended ? "success" : "danger"} size="sm" onClick={() => suspend(u.id)}>{u.suspended ? "Restore" : "Suspend"}</Btn>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function AddUserModal({ users, setUsers, onClose }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [phone, setPhone] = useState(""); const [role, setRole] = useState("patient"); const [err, setErr] = useState("");
  const add = () => {
    if (!name || !email || !pw || !phone) { setErr("All fields are required."); return; }
    if (!isEmail(email)) { setErr("Invalid email."); return; }
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) { setErr("Email already registered."); return; }
    setUsers(prev => [...prev, { id: Date.now(), role, name, email, password: pw, phone, joined: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) }]);
    onClose();
  };
  return (
    <>
      <Inp label="Full Name" value={name} onChange={setName} placeholder="John Doe" required />
      <Inp label="Email" value={email} onChange={setEmail} type="email" required />
      <Inp label="Password" value={pw} onChange={setPw} type="password" required />
      <Inp label="Phone" value={phone} onChange={setPhone} required />
      <Sel label="Role" value={role} onChange={setRole} options={[{ value: "patient", label: "Patient" }, { value: "doctor", label: "Doctor" }, { value: "pharmacist", label: "Pharmacist" }, { value: "admin", label: "Admin" }]} />
      {err && <AlertBox type="error">{err}</AlertBox>}
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={add}>Create User</Btn>
      </div>
    </>
  );
}

function AdminAppts() {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="All Appointments" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {APPTS.map(a => (
          <Card key={a.id} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: G.accentSoft, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: G.accent }}>MAR</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: G.accent }}>{a.date.split("-")[2]}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{a.type}</div>
              <div style={{ fontSize: 12, color: G.textMuted, marginTop: 2 }}>{a.patient} with {a.doctor} · {a.time}</div>
            </div>
            <Badge color={a.status === "confirmed" ? "green" : a.status === "pending" ? "amber" : "accent"}>{a.status}</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AdminSettings() {
  const [notif, setNotif] = useState(true); const [maint, setMaint] = useState(false); const [saved, setSaved] = useState(false);
  const Toggle = ({ value, onChange, label }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: `1px solid ${G.border}` }}>
      <span style={{ fontSize: 14 }}>{label}</span>
      <div onClick={() => onChange(!value)} style={{ width: 42, height: 22, borderRadius: 11, background: value ? G.accent : G.surfaceAlt, position: "relative", cursor: "pointer", transition: "background .2s", border: `1px solid ${value ? G.accent : G.border}` }}>
        <div style={{ position: "absolute", top: 2, left: value ? 20 : 2, width: 16, height: 16, borderRadius: "50%", background: value ? "#0a0e1a" : G.textMuted, transition: "left .2s" }} />
      </div>
    </div>
  );
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Platform Settings" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>General</h3>
          <Inp label="Platform Name" value="MediConnect" onChange={() => {}} />
          <Inp label="Support Email" value="support@mediconnect.com" onChange={() => {}} />
          <Sel label="Language" value="en" onChange={() => {}} options={[{ value: "en", label: "English" }, { value: "es", label: "Spanish" }]} />
          <Btn onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}>{saved ? "✓ Saved!" : "Save Changes"}</Btn>
        </Card>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Platform Toggles</h3>
          <Toggle label="Email Notifications" value={notif} onChange={setNotif} />
          <Toggle label="Maintenance Mode" value={maint} onChange={setMaint} />
        </Card>
      </div>
    </div>
  );
}

function AdminSecurity() {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Security & Audit Logs" />
      <Card>
        <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Recent Events</h3>
        {[
          { e: "Failed login attempt",    u: "unknown@mail.com",         ip: "192.168.1.45", t: "Today 09:23",     s: "rose"  },
          { e: "Password changed",        u: "alex@gmail.com",           ip: "10.0.0.12",    t: "Today 08:10",     s: "amber" },
          { e: "Admin login",             u: "admin@mediconnect.com",    ip: "10.0.0.1",     t: "Today 07:55",     s: "green" },
          { e: "Data export requested",   u: "drwright@gmail.com",       ip: "10.0.0.15",    t: "Yesterday 16:30", s: "amber" },
        ].map((ev, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < 3 ? `1px solid ${G.border}` : "none" }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: G[ev.s], flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{ev.e}</div>
              <div style={{ fontSize: 11, color: G.textMuted, marginTop: 2 }}>{ev.u} · {ev.ip}</div>
            </div>
            <div style={{ fontSize: 11, color: G.textMuted, whiteSpace: "nowrap" }}>{ev.t}</div>
          </div>
        ))}
      </Card>
    </div>
  );
}
