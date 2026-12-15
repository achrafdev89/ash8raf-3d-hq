'use client';
import { useState } from 'react';
import { ShieldCheck,RotateCcw } from 'lucide-react';
import Headquarters from './WorkforceHQ';
import { newDemo } from '../lib/client-api';
export default function DemoApp(){
  const [initial]=useState(()=>newDemo());
  function reset(){if(window.confirm('Reset this demo to its sample records?'))window.location.reload()}
  return <><div className="demo-banner"><div><ShieldCheck size={16}/><strong>Interactive portfolio demo</strong><span> · Simulated AI · Fictional data · No API or database access</span></div><button onClick={reset}><RotateCcw size={14}/> Reset demo</button></div><Headquarters initial={initial} onLogout={reset}/></>
}
