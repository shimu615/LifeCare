import express from 'express';
import cors from 'cors';
import { v4 as uuid } from 'uuid';
import { readDb, writeDb } from './db.js';
import { suggestPriority } from './priority.js';

const app = express();
app.use(cors());
app.use(express.json({ limit:'1mb' }));
const port = process.env.PORT || 5000;
const allowedStatus = ['Pending staff review','Confirmed','Completed','Cancelled'];
const categories = ['Routine visit','Follow-up','Medication question','New concern','Post-discharge','Time-sensitive paperwork','Care-team callback'];

app.get('/api/health', (_req,res) => res.json({ ok:true, service:'LifeCare API' }));
app.get('/api/dashboard', (_req,res) => {
  const db = readDb();
  res.json({ appointments:db.appointments.length, pending:db.appointments.filter(a=>a.status==='Pending staff review').length, reports:db.reports.length, recent:db.appointments.slice().sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,5) });
});
app.get('/api/appointments', (_req,res) => res.json(readDb().appointments.slice().sort((a,b)=>a.requestedDate.localeCompare(b.requestedDate))));
app.post('/api/appointments', (req,res) => {
  const { patientName, phone, category, requestedDate, requestedTime, notes='' } = req.body;
  if (![patientName, phone, category, requestedDate, requestedTime].every(v=>typeof v==='string' && v.trim())) return res.status(400).json({ error:'Please complete all required appointment fields.' });
  if (!categories.includes(category)) return res.status(400).json({ error:'Choose a valid request category.' });
  const suggestion = suggestPriority(category);
  const db = readDb();
  const appointment = { id:uuid(), patientName:patientName.trim(), phone:phone.trim(), category, requestedDate, requestedTime, notes:String(notes).slice(0,1000), ...suggestion, status:'Pending staff review', createdAt:new Date().toISOString() };
  db.appointments.push(appointment); writeDb(db); res.status(201).json(appointment);
});
app.patch('/api/appointments/:id', (req,res) => {
  const db = readDb(); const item = db.appointments.find(a=>a.id===req.params.id);
  if (!item) return res.status(404).json({ error:'Appointment not found.' });
  const { status, priority } = req.body;
  if (status && !allowedStatus.includes(status)) return res.status(400).json({ error:'Invalid status.' });
  if (priority && !['Routine','Review soon','Staff review'].includes(priority)) return res.status(400).json({ error:'Invalid priority.' });
  if (status) item.status=status;
  if (priority) { item.priority=priority; item.priorityReason += ' Staff manually reviewed/overrode the suggestion.'; }
  item.updatedAt=new Date().toISOString(); writeDb(db); res.json(item);
});
app.get('/api/reports', (req,res) => {
  const q=String(req.query.q||'').toLowerCase(); const type=String(req.query.type||'');
  res.json(readDb().reports.filter(r=>(!type||r.type===type) && (!q||[r.patientName,r.title,r.notes,...r.tags].join(' ').toLowerCase().includes(q))).sort((a,b)=>b.reportDate.localeCompare(a.reportDate)));
});
app.post('/api/reports', (req,res) => {
  const { patientName,title,type,reportDate,tags=[],notes='' }=req.body;
  if (![patientName,title,type,reportDate].every(v=>typeof v==='string'&&v.trim())) return res.status(400).json({error:'Patient, title, type and date are required.'});
  const db=readDb(); const report={id:uuid(),patientName:patientName.trim(),title:title.trim(),type,reportDate,tags:Array.isArray(tags)?tags.map(String).slice(0,12):[],notes:String(notes).slice(0,2000),createdAt:new Date().toISOString()};
  db.reports.push(report); writeDb(db); res.status(201).json(report);
});
app.delete('/api/reports/:id', (req,res) => { const db=readDb(); const before=db.reports.length; db.reports=db.reports.filter(r=>r.id!==req.params.id); if(db.reports.length===before)return res.status(404).json({error:'Report not found.'}); writeDb(db); res.status(204).end(); });
app.listen(port,()=>console.log(`LifeCare API running at http://localhost:${port}`));
