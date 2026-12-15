'use client';
import { ShieldCheck,Database,LockKeyhole,Activity,Download } from 'lucide-react';
const capabilities=[
  [LockKeyhole,'Owner authentication','One-time setup code, scrypt password hashes, HttpOnly sessions, optional TOTP and recovery codes.'],
  [Database,'Encrypted local vault','SQLite business snapshot encrypted with AES-256-GCM on the private local server.'],
  [ShieldCheck,'Approval enforcement','The private server validates project order, owner approval and permitted mutations.'],
  [Activity,'Usage controls','Persistent daily/minute request caps, reported token counts and security event logs.'],
  [Download,'Portable backups','Passphrase-protected export and restore to an unused workspace.']
];
export default function SecurityCenter(){
  return <section className="board-card security-card"><div className="card-header"><div><h2><ShieldCheck size={20}/> Secure edition architecture</h2><p>Documentation preview · no authentication, vault or live API is connected to this public page.</p></div></div><div className="security-body"><div className="secure-status"><ShieldCheck size={18}/> This is an isolated, browser-only simulation. Do not enter passwords, API keys or business records.</div><div className="security-columns">{capabilities.map(([Icon,title,desc])=><div className="directory-card demo-capability" key={title}><div className="profile"><Icon size={23}/><h3>{title}</h3></div><p>{desc}</p><span className="micro-pill">Local edition feature</span></div>)}</div><p>See the GitHub source and the local setup guide to evaluate the real server implementation.</p></div></section>
}
