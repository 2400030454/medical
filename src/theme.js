export const G = {
  bg: "#0a0e1a", surface: "#111827", surfaceAlt: "#1a2235", border: "#1e2d45",
  accent: "#00d4ff", accentSoft: "#00d4ff22",
  green: "#00e5a0", greenSoft: "#00e5a022",
  amber: "#ffb547", amberSoft: "#ffb54722",
  rose: "#ff4d6d", roseSoft: "#ff4d6d22",
  purple: "#a78bfa", purpleSoft: "#a78bfa22",
  text: "#e2e8f0", textMuted: "#64748b", textDim: "#94a3b8",
};

export const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Outfit',sans-serif;background:#0a0e1a;color:#e2e8f0;min-height:100vh;overflow-x:hidden}
  ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#111827}::-webkit-scrollbar-thumb{background:#1e2d45;border-radius:3px}
  @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
  @keyframes tabIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
  select option{background:#111827;color:#e2e8f0}
`;
