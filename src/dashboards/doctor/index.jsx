import { useState } from "react";
import { G } from "../../theme";
import { Card, Btn, Badge, Avatar, Stat, Modal } from "../../components/ui";
import { Sidebar, Layout, PH } from "../../components/layout";
import { APPTS, RX_DATA } from "../../data/sampleData";

export default function DoctorDashboard({ user, onLogout }) {
  const [active, setActive] = useState("overview");
  const [rxModal, setRxModal] = useState(false);
  const [consultModal, setConsultModal] = useState(null);
  const nav = [
    { id: "overview",      icon: "📊", label: "Overview" },
    { id: "appointments",  icon: "📅", label: "Appointments" },
    { id: "patients",      icon: "👥", label: "My Patients" },
    { id: "prescriptions", icon: "💊", label: "E-Prescriptions" },
    { id: "consult",       icon: "🎥", label: "Virtual Consult" },
  ];
  const render = () => {
    switch (active) {
      case "overview":      return <DoctorOverview user={user} onConsult={() => setActive("consult")} />;
      case "appointments":  return <DoctorAppts onConsult={setConsultModal} />;
      case "patients":      return <DoctorPatients />;
      case "prescriptions": return <DoctorRx onNew={() => setRxModal(true)} />;
      case "consult":       return <DoctorConsult />;
      default:              return <DoctorOverview user={user} />;
    }
  };
  return (
    <Layout sidebar={<Sidebar items={nav} active={active} onSelect={setActive} role="doctor" user={user} onLogout={onLogout} />}>
      {render()}
      {rxModal && <Modal title="New E-Prescription" onClose={() => setRxModal(false)}><NewRxForm onClose={() => setRxModal(false)} /></Modal>}
      {consultModal && <Modal title="Virtual Consultation" onClose={() => setConsultModal(null)}><ConsultModal patient={consultModal} onClose={() => setConsultModal(null)} /></Modal>}
    </Layout>
  );
}

function DoctorOverview({ user, onConsult }) {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title={`Welcome, ${user.name}`} subtitle={user.specialty || "General Practice"} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 26 }}>
        <Stat label="Today's Appts"  value="8"   icon="📅" color={G.accent} />
        <Stat label="Total Patients" value="124" icon="👥" color={G.green} />
        <Stat label="Prescriptions"  value="56"  icon="💊" color={G.amber} />
        <Stat label="Consultations"  value="312" icon="🎥" color={G.purple} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Today's Schedule</h3>
          {APPTS.slice(0, 3).map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: i < 2 ? `1px solid ${G.border}` : "none" }}>
              <div style={{ minWidth: 52, textAlign: "center" }}><div style={{ fontSize: 12, fontWeight: 700, color: G.accent }}>{a.time}</div></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{a.patient}</div>
                <div style={{ fontSize: 12, color: G.textMuted }}>{a.type}</div>
              </div>
              <Btn variant="success" size="sm" onClick={onConsult}>Join</Btn>
            </div>
          ))}
        </Card>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Recent Prescriptions</h3>
          {RX_DATA.map((p, i) => (
            <div key={i} style={{ padding: "11px 0", borderBottom: i < 2 ? `1px solid ${G.border}` : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{p.patient}</span>
                <Badge color={p.status === "active" ? "green" : p.status === "dispensed" ? "accent" : "amber"}>{p.status}</Badge>
              </div>
              <div style={{ fontSize: 12, color: G.textMuted }}>{p.medications.join(", ")}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function DoctorAppts({ onConsult }) {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="My Appointments" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {APPTS.map(a => (
          <Card key={a.id} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 13, background: G.accentSoft, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: G.accent }}>MAR</div>
              <div style={{ fontSize: 18, fontWeight: 800, color: G.accent }}>{a.date.split("-")[2]}</div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{a.patient}</div>
              <div style={{ fontSize: 12, color: G.textMuted }}>{a.type} · {a.time}</div>
            </div>
            <Badge color={a.status === "confirmed" ? "green" : a.status === "pending" ? "amber" : "accent"}>{a.status}</Badge>
            {a.status !== "completed" && <Btn size="sm" onClick={() => onConsult(a.patient)}>🎥 Start</Btn>}
          </Card>
        ))}
      </div>
    </div>
  );
}

function DoctorPatients() {
  const pts = [
    { name: "Alex Rivera",   age: 35, condition: "Hypertension",       last: "Mar 5",  visits: 12 },
    { name: "Emma Johnson",  age: 28, condition: "Bacterial Infection", last: "Mar 1",  visits: 3  },
    { name: "Carlos Mendez", age: 52, condition: "Type 2 Diabetes",    last: "Feb 28", visits: 24 },
    { name: "Lily Chen",     age: 41, condition: "Anxiety Disorder",   last: "Feb 20", visits: 8  },
  ];
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="My Patients" subtitle={`${pts.length} active patients`} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
        {pts.map((p, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 11 }}>
              <Avatar name={p.name} size={42} color={G.accent} />
              <div><div style={{ fontWeight: 700 }}>{p.name}</div><div style={{ fontSize: 12, color: G.textMuted }}>Age: {p.age}</div></div>
            </div>
            <div style={{ fontSize: 13, color: G.textDim, marginBottom: 10 }}><span style={{ color: G.textMuted }}>Condition: </span>{p.condition}</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 12, color: G.textMuted }}>Last: {p.last}</span>
              <Badge color="accent">{p.visits} visits</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function DoctorRx({ onNew }) {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="E-Prescriptions" action={<Btn onClick={onNew}>+ New Prescription</Btn>} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {RX_DATA.map(p => (
          <Card key={p.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 11 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{p.patient}</div>
                <div style={{ fontSize: 12, color: G.textMuted, marginTop: 2 }}>Issued {p.date} · {p.diagnosis}</div>
              </div>
              <Badge color={p.status === "active" ? "green" : p.status === "dispensed" ? "accent" : "amber"}>{p.status}</Badge>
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

function DoctorConsult() {
  const [inCall, setInCall] = useState(false);
  const [notes, setNotes] = useState("");
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Virtual Consultation Room" />
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 18 }}>
        <Card>
          <div style={{ background: G.surfaceAlt, borderRadius: 12, height: 340, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
            {inCall ? (
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#0a1628,#0d1f3c)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 56, animation: "float 2s ease infinite" }}>🎥</div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: G.accent, marginTop: 8 }}>Alex Rivera</div>
                  <div style={{ fontSize: 12, color: G.textMuted }}>Connected · 00:04:32</div>
                  <div style={{ display: "flex", gap: 6, marginTop: 12, justifyContent: "center", alignItems: "center" }}>
                    <div style={{ width: 7, height: 7, borderRadius: "50%", background: G.green, animation: "pulse 1.5s infinite" }} />
                    <span style={{ fontSize: 12, color: G.green }}>Live</span>
                  </div>
                </div>
                <div style={{ position: "absolute", bottom: 14, right: 14, width: 90, height: 70, background: G.surface, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${G.border}`, fontSize: 22 }}>🩺</div>
              </div>
            ) : (
              <div style={{ textAlign: "center" }}><div style={{ fontSize: 46 }}>🎥</div><div style={{ color: G.textMuted, fontSize: 13, marginTop: 8 }}>No active consultation</div></div>
            )}
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginTop: 16 }}>
            <Btn onClick={() => setInCall(!inCall)} variant={inCall ? "danger" : "success"}>{inCall ? "🔴 End Call" : "🟢 Start Consultation"}</Btn>
            {inCall && <><Btn variant="ghost">🎤 Mute</Btn><Btn variant="ghost">📹 Cam Off</Btn></>}
          </div>
        </Card>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Card>
            <h3 style={{ fontWeight: 700, marginBottom: 11 }}>Session Notes</h3>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Consultation notes…" style={{ width: "100%", background: G.surfaceAlt, border: `1px solid ${G.border}`, borderRadius: 9, padding: 11, color: G.text, fontFamily: "'Outfit',sans-serif", fontSize: 13, resize: "vertical", minHeight: 110, outline: "none" }} />
            <Btn style={{ marginTop: 10, width: "100%", justifyContent: "center" }}>Save Notes</Btn>
          </Card>
          <Card>
            <h3 style={{ fontWeight: 700, marginBottom: 11 }}>Patient Info</h3>
            {[["Name", "Alex Rivera"], ["Age", "35"], ["Blood Type", "O+"], ["Allergies", "Penicillin"]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${G.border}`, fontSize: 13 }}>
                <span style={{ color: G.textMuted }}>{k}</span><span style={{ fontWeight: 500 }}>{v}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}

function NewRxForm({ onClose }) {
  const [pat, setPat] = useState("Alex Rivera"); const [diag, setDiag] = useState(""); const [meds, setMeds] = useState(""); const [done, setDone] = useState(false);
  if (done) return <div style={{ textAlign: "center", padding: "20px 0" }}><div style={{ fontSize: 42, marginBottom: 10 }}>✅</div><div style={{ fontWeight: 700, color: G.green }}>Prescription Issued!</div><Btn style={{ marginTop: 16 }} onClick={onClose}>Close</Btn></div>;
  return (
    <>
      <Sel label="Patient" value={pat} onChange={setPat} options={[{ value: "Alex Rivera", label: "Alex Rivera" }, { value: "Emma Johnson", label: "Emma Johnson" }, { value: "Carlos Mendez", label: "Carlos Mendez" }]} />
      <Inp label="Diagnosis" value={diag} onChange={setDiag} placeholder="e.g. Hypertension" />
      <Inp label="Medications" value={meds} onChange={setMeds} placeholder="e.g. Lisinopril 10mg" />
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn onClick={() => setDone(true)}>Issue Prescription</Btn>
      </div>
    </>
  );
}

function ConsultModal({ patient, onClose }) {
  return (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={{ fontSize: 48, marginBottom: 10, animation: "float 2s ease infinite" }}>🎥</div>
      <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 5 }}>Connecting to {patient}…</div>
      <div style={{ color: G.textMuted, fontSize: 13, marginBottom: 20 }}>Establishing secure connection</div>
      <div style={{ display: "flex", gap: 7, justifyContent: "center", marginBottom: 22 }}>
        {[0, 1, 2].map(i => <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: G.accent, animation: `pulse 1.2s ease ${i * .2}s infinite` }} />)}
      </div>
      <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
        <Btn variant="success">🎤 Join Call</Btn>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
      </div>
    </div>
  );
}
