import { Employee } from '../types';

const KEY = 'foodcast_employees_v1';
const uid = () => Math.random().toString(36).slice(2,9);

const seed = (): Employee[] => {
  const now = new Date();
  const later = new Date(now); later.setMonth(now.getMonth()+4);
  const expired = new Date(now); expired.setMonth(now.getMonth()-3);
  return [
    { id: uid(), nip: '1001', name: 'Agus Santoso', email: 'agus@example.com', jobTitle: 'Producer',
      certification: { validFrom: now.toISOString().slice(0,10), validUntil: later.toISOString().slice(0,10), status: 'DUE', fileUrl: '' } },
    { id: uid(), nip: '1002', name: 'Siti Rahma', email: 'siti@example.com', jobTitle: 'Distributor',
      certification: { validFrom: now.toISOString().slice(0,10), validUntil: expired.toISOString().slice(0,10), status: 'EXPIRED', fileUrl: '' } },
    { id: uid(), nip: '1003', name: 'Budi Gunawan', email: 'budi@example.com', jobTitle: 'Operator', certification: null }
  ];
};

const read = (): Employee[] => {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const data = seed();
    localStorage.setItem(KEY, JSON.stringify(data));
    return data;
  }
  try { return JSON.parse(raw); } catch { const data = seed(); localStorage.setItem(KEY, JSON.stringify(data)); return data; }
};

export const api = {
  listEmployees: async (): Promise<Employee[]> => { await new Promise(r=>setTimeout(r,200)); return read(); },
  getEmployee: async (id: string) => { await new Promise(r=>setTimeout(r,200)); return read().find(e=>e.id===id); },
  uploadCertFile: async (id: string, fileName: string) => {
    const arr = read(); const i = arr.findIndex(e=>e.id===id); if (i===-1) return null;
    const now = new Date(); const validUntil = new Date(now); validUntil.setFullYear(now.getFullYear()+1);
    arr[i].certification = { validFrom: now.toISOString().slice(0,10), validUntil: validUntil.toISOString().slice(0,10), status: 'ACTIVE', fileUrl: `file:///${fileName}` };
    localStorage.setItem(KEY, JSON.stringify(arr)); await new Promise(r=>setTimeout(r,200)); return arr[i];
  },
  importCSV: async (csvText: string) => {
    const rows = csvText.trim().split('\n').map(r=>r.split(',').map(c=>c.trim()));
    const headers = rows.shift();
    if (!headers) return { inserted:0, updated:0 };
    const nipIndex = headers.indexOf('nip'), nameIndex = headers.indexOf('name'), emailIndex = headers.indexOf('email'), jobIndex = headers.indexOf('jobTitle');
    const arr = read(); let inserted=0, updated=0;
    for (const r of rows) {
      const nip = r[nipIndex], name = r[nameIndex], email = r[emailIndex]||'', job = r[jobIndex]||'';
      const exist = arr.find(e=>e.nip===nip);
      if (exist) { exist.name = name; exist.email = email; exist.jobTitle = job; updated++; } else { arr.push({ id: uid(), nip, name, email, jobTitle: job, certification: null }); inserted++; }
    }
    localStorage.setItem(KEY, JSON.stringify(arr)); await new Promise(r=>setTimeout(r,200)); return { inserted, updated };
  },
  getForecast: async (horizon = 14) => {
    const base = 60; const arr:number[]=[]; let cur = base;
    for (let i=0;i<horizon;i++){ cur = Math.max(0, Math.round(cur + (Math.random()*30-10))); arr.push(cur); }
    await new Promise(r=>setTimeout(r,200)); return arr;
  },
  listNotifications: async () => {
    const employees = read();
    const notifs = employees.flatMap(e => {
      if (!e.certification) return [];
      if (e.certification.status === 'DUE') return [{ id: `n-${e.id}`, title: `${e.name} certificate due soon`, meta: e.certification.validUntil }];
      if (e.certification.status === 'EXPIRED') return [{ id: `n-${e.id}`, title: `${e.name} certificate expired`, meta: e.certification.validUntil }];
      return [];
    });
    await new Promise(r=>setTimeout(r,150)); return notifs;
  }
};
