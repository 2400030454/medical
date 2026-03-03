export const isGmail = (e) => /^[a-zA-Z0-9._%+\-]+@gmail\.com$/i.test(e.trim());
export const isEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
export const isPhone = (p) => /^[+\d\s\-(). ]{7,}$/.test(p.trim());
