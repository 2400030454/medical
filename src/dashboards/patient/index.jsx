import { useState } from "react";
import { G } from "../../theme";
import { Card, Btn, Badge, Stat, Modal, Sel, Inp } from "../../components/ui";
import { Sidebar, Layout, PH } from "../../components/layout";
import { APPTS, RX_DATA, LABS } from "../../data/sampleData";

export default function PatientDashboard({ user, onLogout }) {
  const [active, setActive] = useState("overview");
  const [bookModal, setBookModal] = useState(false);
  const nav = [
    { id: "overview",      icon: "🏠", label: "Home" },
    { id: "appointments",  icon: "📅", label: "Appointments" },
    { id: "records",       icon: "📋", label: "Medical Records" },
    { id: "prescriptions", icon: "💊", label: "Prescriptions" },
    { id: "labs",          icon: "🧪", label: "Lab Reports" },
    { id: "consult",       icon: "🎥", label: "Virtual Consult" },
  ];
  const render = () => {
    switch (active) {
      case "overview":      return <PatientOverview user={user} onBook={() => setBookModal(true)} />;
      case "appointments":  return <PatientAppts onBook={() => setBookModal(true)} />;
      case "records":       return <PatientRecords user={user} />;
      case "prescriptions": return <PatientRx />;
      case "labs":          return <PatientLabs />;
      case "consult":       return <PatientConsult />;
      default:              return <PatientOverview user={user} />;
    }
  };
  return (
    <Layout sidebar={<Sidebar items={nav} active={active} onSelect={setActive} role="patient" user={user} onLogout={onLogout} />}>
      {render()}
      {bookModal && <Modal title="Book Appointment" onClose={() => setBookModal(false)}><BookForm onClose={() => setBookModal(false)} /></Modal>}
    </Layout>
  );
}

function PatientOverview({ user, onBook }) {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title={`Hello, ${user.name.split(" ")[0]} 👋`} subtitle="Your personal health dashboard" action={<Btn onClick={onBook}>+ Book Appointment</Btn>} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 26 }}>
        <Stat label="Upcoming Appts" value="2"  icon="📅" color={G.green} />
        <Stat label="Active Rx"      value="2"  icon="💊" color={G.amber} />
        <Stat label="Lab Reports"    value="3"  icon="🧪" color={G.accent} />
        <Stat label="Total Visits"   value="12" icon="🏥" color={G.purple} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Next Appointment</h3>
          <div style={{ background: G.accentSoft, border: `1px solid ${G.accent}33`, borderRadius: 12, padding: 16 }}>
            <div style={{ fontWeight: 700, fontSize: 17 }}>Cardiology Checkup</div>
            <div style={{ color: G.textMuted, fontSize: 13, marginTop: 4 }}>Dr. James Wright</div>
            <div style={{ color: G.accent, fontWeight: 700, marginTop: 10, fontSize: 14 }}>📅 March 10 · 10:00 AM</div>
            <Btn size="sm" style={{ marginTop: 12 }}>🎥 Join Virtual Consult</Btn>
          </div>
        </Card>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Health Summary</h3>
          {[
            { label: "Blood Pressure", value: "128/82 mmHg", color: G.amber },
            { label: "Blood Sugar",    value: "95 mg/dL",    color: G.green },
            { label: "BMI",            value: "23.4",        color: G.green },
            { label: "Heart Rate",     value: "72 bpm",      color: G.green },
          ].map((m, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: i < 3 ? `1px solid ${G.border}` : "none", fontSize: 13 }}>
              <span style={{ color: G.textDim }}>{m.label}</span>
              <span style={{ fontWeight: 700, color: m.color }}>{m.value}</span>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function PatientAppts({ onBook }) {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="My Appointments" action={<Btn onClick={onBook}>+ Book Appointment</Btn>} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {APPTS.filter(a => a.patient === "Alex Rivera").map(a => (
          <Card key={a.id} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: G.greenSoft, border: `1px solid ${G.green}44`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: G.green }}>MAR</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: G.green }}>{a.date.split("-")[2]}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{a.type}</div>
              <div style={{ fontSize: 13, color: G.textMuted, marginTop: 2 }}>{a.doctor} · {a.time}</div>
            </div>
            <Badge color={a.status === "confirmed" ? "green" : "amber"}>{a.status}</Badge>
            {a.status === "confirmed" && <Btn size="sm">🎥 Join</Btn>}
          </Card>
        ))}
      </div>
    </div>
  );
}

function PatientRecords({ user }) {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Medical Records" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Personal Info</h3>
          {[["Full Name", user.name], ["Phone", user.phone || "—"], ["Email", user.email], ["Blood Type", "O+"], ["Allergies", "Penicillin, Pollen"]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${G.border}`, fontSize: 13 }}>
              <span style={{ color: G.textMuted }}>{k}</span><span style={{ fontWeight: 500 }}>{v}</span>
            </div>
          ))}
        </Card>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Medical History</h3>
          {[
            { c: "Hypertension",       d: "2022", s: "ongoing"  },
            { c: "Seasonal Allergies", d: "2015", s: "managed"  },
            { c: "Appendectomy",       d: "2010", s: "resolved" },
          ].map((r, i) => (
            <div key={i} style={{ padding: "11px 0", borderBottom: i < 2 ? `1px solid ${G.border}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{r.c}</span>
                <Badge color={r.s === "ongoing" ? "amber" : r.s === "managed" ? "accent" : "green"}>{r.s}</Badge>
              </div>
              <div style={{ fontSize: 12, color: G.textMuted }}>Diagnosed: {r.d}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function PatientRx() {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="My Prescriptions" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {RX_DATA.filter(p => p.patient === "Alex Rivera").map(p => (
          <Card key={p.id} style={{ border: p.status === "active" ? `1px solid ${G.green}44` : `1px solid ${G.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 11 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{p.diagnosis}</div>
                <div style={{ fontSize: 12, color: G.textMuted, marginTop: 2 }}>By {p.doctor} · {p.date}</div>
              </div>
              <Badge color={p.status === "active" ? "green" : "accent"}>{p.status}</Badge>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {p.medications.map((m, i) => <span key={i} style={{ background: G.surfaceAlt, border: `1px solid ${G.border}`, borderRadius: 8, padding: "4px 11px", fontSize: 12 }}>💊 {m}</span>)}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PatientLabs() {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Lab Reports" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {LABS.map(r => (
          <Card key={r.id} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: G.purpleSoft, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🧪</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700 }}>{r.test}</div>
              <div style={{ fontSize: 12, color: G.textMuted, marginTop: 2 }}>{r.date}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: r.result.includes("High") ? G.amber : G.green }}>{r.result}</div>
              <Badge color="green">Ready</Badge>
            </div>
            <Btn variant="ghost" size="sm">📥 Download</Btn>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PatientConsult() {
  const [inCall, setInCall] = useState(false);
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Virtual Consultation" />
      <Card>
        <div style={{ background: G.surfaceAlt, borderRadius: 12, height: 360, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {inCall
            ? <div style={{ textAlign: "center" }}><div style={{ fontSize: 56, animation: "float 2s ease infinite" }}>👨‍⚕️</div><div style={{ fontSize: 17, fontWeight: 700, marginTop: 12, color: G.accent }}>Dr. James Wright</div><div style={{ fontSize: 12, color: G.textMuted }}>Cardiology · 🟢 Connected</div></div>
            : <div style={{ textAlign: "center" }}><div style={{ fontSize: 52 }}>🎥</div><div style={{ color: G.textMuted, fontSize: 13, marginTop: 8 }}>Ready for your consultation</div></div>}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 18 }}>
          <Btn onClick={() => setInCall(!inCall)} variant={inCall ? "danger" : "success"} size="lg">{inCall ? "🔴 End Consultation" : "🟢 Join Consultation"}</Btn>
          {inCall && <Btn variant="ghost">🎤 Mute</Btn>}
        </div>
      </Card>
    </div>
  );
}

function BookForm({ onClose }) {
  const [doc, setDoc] = useState("dr-wright"); const [type, setType] = useState("consultation"); const [date, setDate] = useState(""); const [booked, setBooked] = useState(false);
  if (booked) return (
    <div style={{ textAlign: "center", padding: "24px 0" }}>
      <div style={{ fontSize: 48, marginBottom: 10 }}>✅</div>
      <div style={{ fontWeight: 700, color: G.green, fontSize: 17 }}>Appointment Booked!</div>
      <div style={{ color: G.textMuted, fontSize: 13, marginTop: 6 }}>You'll receive a confirmation shortly.</div>
      <Btn style={{ marginTop: 18 }} onClick={onClose}>Done</Btn>
    </div>
  );
  return (
    <>
      <Sel label="Select Doctor" value={doc} onChange={setDoc} options={[{ value: "dr-wright", label: "Dr. James Wright — Cardiology" }, { value: "dr-park", label: "Dr. Sarah Park — General" }, { value: "dr-kim", label: "Dr. David Kim — Neurology" }]} />
      <Sel label="Appointment Type" value={type} onChange={setType} options={[{ value: "consultation", label: "General Consultation" }, { value: "followup", label: "Follow-up" }, { value: "lab-review", label: "Lab Review" }, { value: "emergency", label: "Urgent Care" }]} />
      <Inp label="Preferred Date" value={date} onChange={setDate} type="date" required />
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn variant="success" onClick={() => setBooked(true)}>✓ Confirm Booking</Btn>
      </div>
    </>
  );
}
