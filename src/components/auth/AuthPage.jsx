import { useState } from "react";
import { G } from "../../theme";
import { Card, Inp, Sel, Btn, AlertBox } from "../ui";
import { isGmail, isEmail, isPhone } from "../../utils/validators";

const ROLE_CFG = {
  admin:      { icon: "🛡️", color: G.rose,   label: "Admin Portal",      bg: "radial-gradient(ellipse at top left,#ff4d6d1a 0%,transparent 55%)" },
  doctor:     { icon: "🩺", color: G.accent, label: "Doctor Portal",     bg: "radial-gradient(ellipse at top right,#00d4ff1a 0%,transparent 55%)" },
  patient:    { icon: "🏥", color: G.green,  label: "Patient Portal",    bg: "radial-gradient(ellipse at bottom left,#00e5a01a 0%,transparent 55%)" },
  pharmacist: { icon: "💊", color: G.amber,  label: "Pharmacist Portal", bg: "radial-gradient(ellipse at bottom right,#ffb5471a 0%,transparent 55%)" },
};

export default function AuthPage({ role, onLogin, onBack, users, setUsers }) {
  const [tab, setTab] = useState("login");
  const cfg = ROLE_CFG[role];

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: G.bg, position: "relative", overflow: "hidden", padding: 20 }}>
      <div style={{ position: "absolute", inset: 0, background: cfg.bg, pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: "12%", right: "7%", width: 300, height: 300, borderRadius: "50%", background: `${cfg.color}06`, filter: "blur(90px)", pointerEvents: "none" }} />
      <div style={{ width: "min(470px,100%)", animation: "fadeUp .5s ease", position: "relative", zIndex: 1 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: G.textMuted, cursor: "pointer", fontSize: 13, marginBottom: 20, display: "flex", alignItems: "center", gap: 5 }}>← Back to portal selection</button>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ width: 66, height: 66, borderRadius: 18, background: `${cfg.color}22`, border: `2px solid ${cfg.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 12px", animation: "float 3s ease infinite" }}>{cfg.icon}</div>
          <h1 style={{ fontSize: 23, fontWeight: 800, letterSpacing: "-0.03em" }}>{cfg.label}</h1>
          <p style={{ color: G.textMuted, fontSize: 13, marginTop: 4 }}>{tab === "login" ? "Sign in to your account" : "Create a new account"}</p>
        </div>
        <div style={{ display: "flex", background: G.surfaceAlt, borderRadius: 12, padding: 4, marginBottom: 20, border: `1px solid ${G.border}` }}>
          {[{ id: "login", label: "🔑 Sign In" }, { id: "register", label: "✏️ Register" }].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ flex: 1, padding: "9px", borderRadius: 9, background: tab === t.id ? `${cfg.color}22` : "transparent", border: tab === t.id ? `1px solid ${cfg.color}44` : "1px solid transparent", color: tab === t.id ? cfg.color : G.textMuted, fontFamily: "'Outfit',sans-serif", fontWeight: tab === t.id ? 700 : 500, fontSize: 13, cursor: "pointer", transition: "all .2s" }}>
              {t.label}
            </button>
          ))}
        </div>
        <Card style={{ border: `1px solid ${cfg.color}33`, animation: "tabIn .25s ease" }}>
          {tab === "login"
            ? <LoginForm key="login" role={role} cfg={cfg} users={users} onLogin={onLogin} />
            : <RegisterForm key="register" role={role} cfg={cfg} users={users} setUsers={setUsers} onSuccess={() => setTab("login")} />}
        </Card>
      </div>
    </div>
  );
}

function LoginForm({ role, cfg, users, onLogin }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (!email || !pw) { setErr("Please fill in all fields."); return; }
    setLoading(true); setErr("");
    setTimeout(() => {
      const u = users.find(u => u.role === role && u.email.toLowerCase() === email.toLowerCase().trim() && u.password === pw && !u.suspended);
      if (u) { onLogin(u); }
      else {
        const exists = users.find(u => u.role === role && u.email.toLowerCase() === email.toLowerCase().trim());
        setErr(exists?.suspended ? "Account suspended. Contact admin." : (exists ? "Incorrect password." : "No account found. Please register first."));
        setLoading(false);
      }
    }, 700);
  };

  const demo = users.find(u => u.role === role);
  return (
    <>
      <Inp label="Email Address" value={email} onChange={setEmail} type="email" placeholder="Enter your email" required />
      <Inp label="Password" value={pw} onChange={setPw} type="password" placeholder="Enter your password" required />
      {err && <AlertBox type="error">{err}</AlertBox>}
      <Btn onClick={submit} disabled={loading} style={{ width: "100%", justifyContent: "center", background: `linear-gradient(135deg,${cfg.color},${cfg.color}bb)`, color: "#0a0e1a", border: "none" }}>
        {loading ? "Signing in…" : "Sign In →"}
      </Btn>
      {demo && (
        <div style={{ marginTop: 14, padding: "10px 13px", background: G.surfaceAlt, borderRadius: 9, fontSize: 12, color: G.textMuted, fontFamily: "'Space Mono',monospace" }}>
          <div style={{ color: cfg.color, marginBottom: 3, fontWeight: 700 }}>Demo credentials:</div>
          <div>📧 {demo.email}</div>
          <div>🔑 {demo.password}</div>
        </div>
      )}
    </>
  );
}

function RegisterForm({ role, cfg, users, setUsers, onSuccess }) {
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [cpw, setCpw] = useState(""); const [phone, setPhone] = useState("");
  const [specialty, setSpecialty] = useState("General Practice"); const [licenseNo, setLicenseNo] = useState(""); const [dob, setDob] = useState(""); const [pharmacy, setPharmacy] = useState(""); const [adminCode, setAdminCode] = useState("");
  const [errs, setErrs] = useState({}); const [done, setDone] = useState(false); const [loading, setLoading] = useState(false);
  const needsGmail = role === "patient" || role === "doctor";

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Full name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (needsGmail && !isGmail(email)) e.email = `${role === "doctor" ? "Doctor" : "Patient"} accounts must use a @gmail.com address.`;
    else if (!needsGmail && !isEmail(email)) e.email = "Enter a valid email address.";
    else if (users.find(u => u.email.toLowerCase() === email.toLowerCase().trim() && u.role === role)) e.email = "This email is already registered for this role.";
    if (!pw) e.pw = "Password is required.";
    else if (pw.length < 8) e.pw = "Password must be at least 8 characters.";
    if (pw !== cpw) e.cpw = "Passwords do not match.";
    if (!phone.trim()) e.phone = "Phone number is required.";
    else if (!isPhone(phone)) e.phone = "Enter a valid phone number.";
    if (role === "doctor" && !licenseNo.trim()) e.licenseNo = "Medical license number is required.";
    if (role === "patient" && !dob) e.dob = "Date of birth is required.";
    if (role === "pharmacist") { if (!pharmacy.trim()) e.pharmacy = "Pharmacy name is required."; if (!licenseNo.trim()) e.licenseNo = "License number is required."; }
    if (role === "admin" && adminCode !== "ADMIN2025") e.adminCode = "Invalid admin invitation code.";
    return e;
  };

  const submit = () => {
    const e = validate(); setErrs(e);
    if (Object.keys(e).length > 0) return;
    setLoading(true);
    setTimeout(() => {
      const newUser = {
        id: Date.now(), role, name: name.trim(), email: email.trim(), password: pw, phone: phone.trim(),
        joined: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        ...(role === "doctor" && { specialty, licenseNo: licenseNo.trim() }),
        ...(role === "patient" && { dob }),
        ...(role === "pharmacist" && { pharmacy: pharmacy.trim(), licenseNo: licenseNo.trim() }),
      };
      setUsers(prev => [...prev, newUser]);
      setDone(true); setLoading(false);
      setTimeout(() => { setDone(false); onSuccess(); }, 2200);
    }, 900);
  };

  if (done) return (
    <div style={{ textAlign: "center", padding: "28px 0" }}>
      <div style={{ fontSize: 52, marginBottom: 12, animation: "float 1s ease" }}>✅</div>
      <div style={{ fontWeight: 700, fontSize: 18, color: G.green, marginBottom: 8 }}>Account Created!</div>
      <div style={{ color: G.textMuted, fontSize: 13 }}>Redirecting to sign in…</div>
    </div>
  );

  return (
    <div style={{ maxHeight: 500, overflowY: "auto", paddingRight: 2 }}>
      {needsGmail && <AlertBox type="info">{role === "doctor" ? "Doctor" : "Patient"} accounts require a <strong>@gmail.com</strong> address.</AlertBox>}
      <Inp label="Full Name" value={name} onChange={setName} placeholder="John Doe" error={errs.name} required />
      <Inp label={needsGmail ? "Gmail Address" : "Email Address"} value={email} onChange={setEmail} type="email"
        placeholder={needsGmail ? "yourname@gmail.com" : "your@email.com"} error={errs.email}
        hint={needsGmail ? "Only @gmail.com is accepted for this portal." : ""} required />
      <Inp label="Password" value={pw} onChange={setPw} type="password" placeholder="Min. 8 characters" error={errs.pw} hint="At least 8 characters." required />
      <Inp label="Confirm Password" value={cpw} onChange={setCpw} type="password" placeholder="Re-enter password" error={errs.cpw} required />
      <Inp label="Phone Number" value={phone} onChange={setPhone} placeholder="+1 555 000 0000" error={errs.phone} required />
      {role === "doctor" && <>
        <Sel label="Medical Specialty" value={specialty} onChange={setSpecialty} required options={[
          { value: "General Practice", label: "General Practice" }, { value: "Cardiology", label: "Cardiology" }, { value: "Neurology", label: "Neurology" },
          { value: "Pediatrics", label: "Pediatrics" }, { value: "Dermatology", label: "Dermatology" }, { value: "Psychiatry", label: "Psychiatry" },
          { value: "Orthopedics", label: "Orthopedics" }, { value: "Oncology", label: "Oncology" },
        ]} />
        <Inp label="Medical License No." value={licenseNo} onChange={setLicenseNo} placeholder="e.g. ML-123456" error={errs.licenseNo} required />
      </>}
      {role === "patient" && <Inp label="Date of Birth" value={dob} onChange={setDob} type="date" error={errs.dob} required />}
      {role === "pharmacist" && <>
        <Inp label="Pharmacy Name" value={pharmacy} onChange={setPharmacy} placeholder="e.g. City MedPharm" error={errs.pharmacy} required />
        <Inp label="Pharmacist License No." value={licenseNo} onChange={setLicenseNo} placeholder="e.g. PH-789012" error={errs.licenseNo} required />
      </>}
      {role === "admin" && <Inp label="Admin Invitation Code" value={adminCode} onChange={setAdminCode} type="password" placeholder="Enter invitation code" error={errs.adminCode} hint="Demo code: ADMIN2025" required />}
      <Btn onClick={submit} disabled={loading} style={{ width: "100%", justifyContent: "center", marginTop: 6, background: `linear-gradient(135deg,${cfg.color},${cfg.color}bb)`, color: "#0a0e1a", border: "none" }}>
        {loading ? "Creating Account…" : "Create Account →"}
      </Btn>
    </div>
  );
}
