'use client';
import { useState } from 'react';
import { X, UserPlus, Save, Palette } from 'lucide-react';
import { ROLES, HAIR_STYLES, OUTFITS, DECORS, newEmployee, normalizeEmployee } from '../lib/workforce';

export default function TeamEditor({ employee, team, onSave, onClose }) {
  const [draft,setDraft]=useState(()=>employee?{...employee}:newEmployee()),[error,setError]=useState('');
  const change=(key,value)=>setDraft(v=>({...v,[key]:value}));
  function roleChange(role){const preset=newEmployee(role);setDraft(v=>({...v,role:preset.role,duties:preset.duties,specialty:preset.specialty}))}
  function save(e){e.preventDefault();const id=employee?.id||crypto.randomUUID();const normalized=normalizeEmployee({...draft,id},employee?team.findIndex(p=>p.id===id):team.length);if(!normalized){setError('Enter an employee name and role.');return}if(team.some(p=>p.id!==id&&p.name.toLowerCase()===normalized.name.toLowerCase())){setError('Please use a unique employee name.');return}onSave(normalized)}
  return <div className="modal-backdrop" onClick={onClose}><section className="modal team-editor" role="dialog" aria-modal="true" aria-labelledby="employee-editor-title" onClick={e=>e.stopPropagation()}><button className="icon-btn close" aria-label="Close employee editor" onClick={onClose}><X size={20}/></button><div className="brand-emblem"><Palette size={22}/></div><h2 id="employee-editor-title">{employee?`Customize ${employee.name}`:'Hire a specialist'}</h2><p>{employee?'Changes preserve this employee’s ID and saved work.':'Your new hire gets a private office in the expansion wing.'}</p>
  <form className="editor-form" onSubmit={save}>
    <div className="editor-grid"><label>Name<input value={draft.name} onChange={e=>change('name',e.target.value)} required maxLength={32} placeholder="e.g. Leo"/></label><label>Role preset<select disabled={employee?.id==='atlas'} onChange={e=>roleChange(e.target.value)} value={ROLES.some(r=>r[0]===draft.role)?draft.role:''}><option value="">Current / custom role</option>{ROLES.map(r=><option key={r[0]}>{r[0]}</option>)}</select></label><label>Job title<input disabled={employee?.id==='atlas'} value={draft.role} onChange={e=>change('role',e.target.value)} required maxLength={48}/></label><label>Office name<input value={draft.office} onChange={e=>change('office',e.target.value)} required maxLength={48}/></label><label>Specialty<input value={draft.specialty} onChange={e=>change('specialty',e.target.value)} maxLength={90}/></label><label>Office decor<select value={draft.decor} onChange={e=>change('decor',e.target.value)}>{DECORS.map(s=><option key={s}>{s}</option>)}</select></label></div>
    <label>Responsibilities<textarea value={draft.duties} maxLength={800} onChange={e=>change('duties',e.target.value)} rows={3}/></label>
    <div className="editor-grid"><label>Hairstyle<select value={draft.hairStyle} onChange={e=>change('hairStyle',e.target.value)}>{HAIR_STYLES.map(s=><option key={s}>{s}</option>)}</select></label><label>Outfit<select value={draft.outfit} onChange={e=>change('outfit',e.target.value)}>{OUTFITS.map(s=><option key={s}>{s}</option>)}</select></label></div>
    <div className="color-fields">{[['color','Clothing'],['skin','Skin'],['hair','Hair'],['eyes','Eyes']].map(([key,label])=><label key={key}>{label}<input type="color" value={draft[key]} onChange={e=>change(key,e.target.value)}/></label>)}</div>
    <label className="check-label"><input type="checkbox" checked={draft.glasses} onChange={e=>change('glasses',e.target.checked)}/> Glasses</label>
    {error&&<p role="alert" className="error">{error}</p>}<button className="primary-btn" type="submit">{employee?<Save size={16}/>:<UserPlus size={16}/>} {employee?'Save employee':'Hire employee'}</button>
  </form></section></div>;
}
