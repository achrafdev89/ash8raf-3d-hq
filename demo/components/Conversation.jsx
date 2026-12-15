'use client';
import { useState,useEffect,useRef } from 'react';
import { Brain, Send, MessageCircle } from 'lucide-react';

export default function Conversation({ employee, messages, memory, onMemory, onSend, busy, mode }){
  const [text,setText]=useState(''),[error,setError]=useState(''),[draft,setDraft]=useState(memory),[saving,setSaving]=useState(false);
  const lastSaved=useRef(memory),pending=useRef(Promise.resolve());
  useEffect(()=>{if(draft===lastSaved.current){setDraft(memory);lastSaved.current=memory}},[memory]);
  function saveMemory(){
    const value=draft;
    if(value===lastSaved.current)return pending.current;
    lastSaved.current=value;setSaving(true);
    const promise=pending.current.catch(()=>{}).then(()=>onMemory(value));
    pending.current=promise;
    promise.catch(err=>{lastSaved.current=memory;setError(err.message)}).finally(()=>setSaving(false));
    return promise;
  }
  async function submit(e){e.preventDefault();if(!text.trim()||busy)return;const value=text.trim();setError('');try{await saveMemory();await onSend(value);setText('')}catch(err){setError(err.message)}}
  return <section className="conversation-panel"><div className="workforce-heading"><div><h3><MessageCircle size={17}/> Conversation with {employee.name}</h3><p>{mode==='ai'?'Model-powered conversation':'Demo responses · API not configured'}</p></div></div><div className="memory-box"><label htmlFor="memory-notes"><Brain size={15}/> Employee memory notes</label><textarea id="memory-notes" maxLength={1800} rows={3} value={draft} disabled={busy} onChange={e=>setDraft(e.target.value)} onBlur={()=>saveMemory().catch(()=>{})} placeholder="Add business preferences, materials, recurring tasks or important decisions. Kept in memory for this demo session."/><small>{saving?'Saving demo note…':draft!==lastSaved.current?'Changes not saved yet · leave the field or click Save memory':'Stored in this demo session · do not enter sensitive data.'}</small><button type="button" className="outline-btn" disabled={busy||saving||draft===lastSaved.current} onClick={()=>saveMemory().catch(()=>{})}>Save memory</button></div><div className="chat-history" role="log" aria-live="polite">{messages.length?messages.map((m,i)=><div className={'chat-message '+m.role} key={i}><strong>{m.role==='user'?'You':employee.name} {m.role==='assistant'&&m.mode&&<span className="micro-pill">{m.mode==='ai'?'AI':'Demo'}</span>}</strong><p>{m.content}</p></div>):<div className="chat-empty">Start a conversation. Recent messages and the memory notes will be used in follow-up responses.</div>}</div><form className="assign-form" onSubmit={submit}><label htmlFor="chat-input">MESSAGE</label><textarea id="chat-input" maxLength={2500} value={text} onChange={e=>setText(e.target.value)} placeholder={`Ask ${employee.name} a question...`} rows={3}/><button type="submit" disabled={busy||!text.trim()} className="primary-btn submit">{busy?'Please wait…':'Send message'} <Send size={15}/></button>{error&&<p role="alert" className="error">{error}</p>}</form></section>
}
