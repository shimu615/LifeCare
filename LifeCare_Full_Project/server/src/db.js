import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(here, '../data');
const dbFile = path.join(dataDir, 'lifecare.json');
fs.mkdirSync(dataDir, { recursive: true });

const initial = {
  appointments: [
    { id:'apt-1001', patientName:'Amina Rahman', phone:'01700000001', category:'Follow-up', requestedDate:'2027-01-04', requestedTime:'10:00', notes:'Routine follow-up visit', priority:'Routine', priorityReason:'Patient selected a routine follow-up request.', status:'Pending staff review', createdAt:new Date().toISOString() },
    { id:'apt-1002', patientName:'Karim Ahmed', phone:'01700000002', category:'Medication question', requestedDate:'2027-01-04', requestedTime:'11:30', notes:'Would like to discuss a medication question with the care team.', priority:'Review soon', priorityReason:'Patient selected a medication question; staff should review scheduling.', status:'Pending staff review', createdAt:new Date().toISOString() }
  ],
  reports: [
    { id:'rep-2001', patientName:'Amina Rahman', title:'Blood test summary (demo)', type:'Lab', reportDate:'2026-12-20', tags:['blood test','follow-up'], notes:'Fictional sample metadata only. No actual clinical values.', createdAt:new Date().toISOString() },
    { id:'rep-2002', patientName:'Karim Ahmed', title:'Clinic visit note (demo)', type:'Visit note', reportDate:'2026-12-18', tags:['visit','general'], notes:'Fictional sample metadata only.', createdAt:new Date().toISOString() }
  ]
};

if (!fs.existsSync(dbFile)) fs.writeFileSync(dbFile, JSON.stringify(initial, null, 2));
export function readDb() { return JSON.parse(fs.readFileSync(dbFile, 'utf8')); }
export function writeDb(data) { fs.writeFileSync(dbFile, JSON.stringify(data, null, 2)); }
