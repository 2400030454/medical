import { useState } from "react";
import { G } from "../../theme";
import { Card, Btn, Badge, Avatar, Stat } from "../../components/ui";
import { Sidebar, Layout, PH } from "../../components/layout";
import { RX_DATA } from "../../data/sampleData";

export default function PharmacistDashboard({ user, onLogout }) {
  const [active, setActive] = useState("overview");
  const nav = [
    { id: "overview",      icon: "📊", label: "Overview" },
    { id: "prescriptions", icon: "📋", label: "Prescriptions Queue" },
    { id: "orders",        icon: "📦", label: "Order Tracking" },
    { id: "inventory",     icon: "🏪", label: "Inventory" },
    { id: "patients",      icon: "👤", label: "Patient Queries" },
  ];
  const render = () => {
    switch (active) {
      case "overview":      return <PharmaOverview user={user} />;
      case "prescriptions": return <PharmaRx />;
      case "orders":        return <PharmaOrders />;
      case "inventory":     return <PharmaInventory />;
      case "patients":      return <PharmaPatients />;
      default:              return <PharmaOverview user={user} />;
    }
  };
  return <Layout sidebar={<Sidebar items={nav} active={active} onSelect={setActive} role="pharmacist" user={user} onLogout={onLogout} />}>{render()}</Layout>;
}

function PharmaOverview({ user }) {
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Pharmacy Dashboard" subtitle={`${user.pharmacy || "Pharmacy"} · ${user.name}`} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 26 }}>
        <Stat label="Pending Orders"        value="12" icon="⏳" color={G.amber} />
        <Stat label="Dispensed Today"       value="47" icon="✅" color={G.green} />
        <Stat label="Active Prescriptions"  value="89" icon="📋" color={G.accent} />
        <Stat label="Low Stock Items"       value="5"  icon="⚠️" color={G.rose} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Prescription Queue</h3>
          {RX_DATA.map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 11, padding: "11px 0", borderBottom: i < 2 ? `1px solid ${G.border}` : "none" }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13 }}>{p.patient}</div>
                <div style={{ fontSize: 12, color: G.textMuted }}>{p.medications.join(", ")}</div>
              </div>
              <Badge color={p.status === "active" ? "amber" : p.status === "dispensed" ? "green" : "accent"}>{p.status}</Badge>
              {p.status === "active" && <Btn size="sm" variant="amber">Dispense</Btn>}
            </div>
          ))}
        </Card>
        <Card>
          <h3 style={{ fontWeight: 700, marginBottom: 14 }}>Today's Stats</h3>
          {[
            { label: "Received",  value: 23, max: 30 },
            { label: "Dispensed", value: 47, max: 60 },
            { label: "Pending",   value: 12, max: 20 },
          ].map((s, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, fontSize: 13 }}>
                <span style={{ color: G.textDim }}>{s.label}</span>
                <span style={{ fontWeight: 700, color: G.amber }}>{s.value}</span>
              </div>
              <div style={{ height: 5, background: G.surfaceAlt, borderRadius: 3 }}>
                <div style={{ height: "100%", borderRadius: 3, background: G.amber, width: `${(s.value / s.max) * 100}%` }} />
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

function PharmaRx() {
  const [rxList, setRxList] = useState(RX_DATA);
  const dispense = id => setRxList(prev => prev.map(r => r.id === id ? { ...r, status: "dispensed" } : r));
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Prescriptions Queue" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {rxList.map(p => (
          <Card key={p.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 700 }}>Rx #{p.id.toString().padStart(4, "0")}</div>
                <div style={{ fontSize: 12, color: G.textMuted, marginTop: 2 }}>{p.patient} · {p.doctor} · {p.date}</div>
                <div style={{ fontSize: 12, color: G.textDim, marginTop: 2 }}>Diagnosis: {p.diagnosis}</div>
              </div>
              <Badge color={p.status === "active" ? "amber" : p.status === "dispensed" ? "green" : "accent"}>{p.status}</Badge>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 11 }}>
              {p.medications.map((m, i) => <span key={i} style={{ background: G.surfaceAlt, border: `1px solid ${G.border}`, borderRadius: 8, padding: "4px 11px", fontSize: 12 }}>💊 {m}</span>)}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {p.status === "active" && <Btn variant="success" size="sm" onClick={() => dispense(p.id)}>✓ Mark Dispensed</Btn>}
              <Btn variant="ghost" size="sm">📋 Details</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PharmaOrders() {
  const orders = [
    { id: "ORD-001", patient: "Alex Rivera",   items: ["Lisinopril 10mg x30", "Aspirin 81mg x90"],      status: "shipped",     date: "Mar 6", tracking: "TRK-82741" },
    { id: "ORD-002", patient: "Emma Johnson",  items: ["Amoxicillin 500mg x21"],                        status: "processing",  date: "Mar 7", tracking: "TRK-82742" },
    { id: "ORD-003", patient: "Carlos Mendez", items: ["Metformin 500mg x60", "Vitamin D3 x90"],        status: "pending",     date: "Mar 8", tracking: "—" },
  ];
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Order Tracking" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {orders.map(o => (
          <Card key={o.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{o.id} · {o.patient}</div>
                <div style={{ fontSize: 12, color: G.textMuted, marginTop: 2 }}>Ordered {o.date} · {o.tracking}</div>
              </div>
              <Badge color={o.status === "shipped" ? "green" : o.status === "processing" ? "accent" : "amber"}>{o.status}</Badge>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {o.items.map((item, i) => <span key={i} style={{ background: G.surfaceAlt, borderRadius: 8, padding: "4px 11px", fontSize: 12, color: G.textDim }}>📦 {item}</span>)}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function PharmaInventory() {
  const inv = [
    { name: "Lisinopril 10mg",   stock: 243, threshold: 50,  unit: "tablets"   },
    { name: "Amoxicillin 500mg", stock: 18,  threshold: 50,  unit: "capsules"  },
    { name: "Metformin 500mg",   stock: 512, threshold: 100, unit: "tablets"   },
    { name: "Aspirin 81mg",      stock: 8,   threshold: 100, unit: "tablets"   },
    { name: "Vitamin D3 2000IU", stock: 340, threshold: 50,  unit: "softgels"  },
    { name: "Atorvastatin 20mg", stock: 155, threshold: 80,  unit: "tablets"   },
  ];
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Inventory Management" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {inv.map((item, i) => {
          const low = item.stock < item.threshold;
          return (
            <Card key={i} style={{ border: low ? `1px solid ${G.rose}44` : `1px solid ${G.border}` }}>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 8 }}>{item.name}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 9 }}>
                <span style={{ fontSize: 22, fontWeight: 800, color: low ? G.rose : G.green }}>{item.stock}</span>
                <span style={{ fontSize: 12, color: G.textMuted }}>{item.unit}</span>
              </div>
              <div style={{ height: 4, background: G.surfaceAlt, borderRadius: 2, marginBottom: 7 }}>
                <div style={{ height: "100%", borderRadius: 2, background: low ? G.rose : G.green, width: `${Math.min((item.stock / 600) * 100, 100)}%` }} />
              </div>
              {low && <div style={{ fontSize: 11, color: G.rose }}>⚠️ Low stock — reorder</div>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function PharmaPatients() {
  const qs = [
    { patient: "Alex Rivera",   query: "Can I take Lisinopril with ibuprofen?", time: "10 min ago", urgent: true  },
    { patient: "Emma Johnson",  query: "Side effects of Amoxicillin?",          time: "1 hr ago",  urgent: false },
    { patient: "Carlos Mendez", query: "Metformin dosage instructions",          time: "2 hr ago",  urgent: false },
  ];
  return (
    <div style={{ animation: "fadeUp .4s ease" }}>
      <PH title="Patient Queries" />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {qs.map((q, i) => (
          <Card key={i} style={{ border: q.urgent ? `1px solid ${G.amber}44` : `1px solid ${G.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Avatar name={q.patient} size={34} color={G.amber} />
                <div>
                  <div style={{ fontWeight: 700 }}>{q.patient}</div>
                  <div style={{ fontSize: 11, color: G.textMuted }}>{q.time}</div>
                </div>
              </div>
              {q.urgent && <Badge color="amber">Urgent</Badge>}
            </div>
            <div style={{ fontSize: 13, color: G.textDim, marginBottom: 12 }}>"{q.query}"</div>
            <div style={{ display: "flex", gap: 8 }}>
              <Btn size="sm">💬 Respond</Btn>
              <Btn variant="ghost" size="sm">📞 Call</Btn>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
