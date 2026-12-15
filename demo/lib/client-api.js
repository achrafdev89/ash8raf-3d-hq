'use client';
import { DEFAULT_TEAM, normalizeEmployee, normalizeTeam, cleanMemory, cleanHistory, demoPlan, demoConversation, demoResponse, MAX_TEAM } from './workforce.js';

// Public static demonstration only. No fetch, secrets, auth, database,
// browser storage, file access or live model calls. A reload resets everything.
const goal='Launch a fictional collection of personalized desk nameplates.';
const sampleDate='2026-12-01T12:00:00.000Z';
const team=normalizeTeam(DEFAULT_TEAM);
const sampleTasks=[
  {id:'sample-design',employeeId:'luna',task:'Draft three color directions for a sample desk nameplate.',output:'Sample design brief: contrasting graphite and ivory, coral accents, and a clean rounded silhouette. Review the mockup before production.',status:'approved'},
  {id:'sample-model',employeeId:'nova',task:'Prepare a printability checklist for a sample nameplate.',output:'Sample checklist: confirm dimensions, create a small tolerance test, inspect first-layer contact, and review slicing before printing.',status:'review'},
  {id:'sample-web',employeeId:'max',task:'Outline a fictional product customization form.',output:'Sample form: name text, color and size options, preview, validation and order review. No order is submitted.',status:'review'}
].map(task=>({...task,mode:'demo',date:sampleDate}));
export function newDemo(){
  return {state:{team:structuredClone(team),memories:{nova:'Sample preference: use two contrasting colors and validate a test piece first.'},conversations:{},projects:[{id:'sample-project',createdAt:sampleDate,goal,mode:'demo',status:'draft',steps:demoPlan(goal,team.filter(p=>['luna','nova','max'].includes(p.id))).map(s=>({...s,status:'pending'}))}]},tasks:structuredClone(sampleTasks),mode:'demo',imported:false,legacyMigrated:false};
}
let snapshot, generation=0;
export function resetDemo(){snapshot=newDemo();generation++}
const copy=()=>structuredClone(snapshot??=newDemo());
const fail=msg=>{throw new Error(msg)};
const valid=(s,max)=>typeof s==='string'&&s.trim()&&s.length<=max?s.trim():fail('Enter a valid sample brief.');
export async function request(path,p={}){
  // Preserve the original UI's asynchronous transitions without contacting any server.
  const start=generation;
  await new Promise(resolve=>setTimeout(resolve,path==='/api/workspace'?80:450));
  if(start!==generation)fail('Demo reset.');
  const d=copy(),s=d.state;
  const employee=id=>s.team.find(e=>e.id===id)||fail('Choose a valid specialist.');
  const project=id=>s.projects.find(p=>p.id===id)||fail('Choose a valid project.');
  const addTask=(id,task,output,projectId)=>{const entry={id:crypto.randomUUID(),employeeId:id,task,output,mode:'demo',status:'review',date:new Date().toISOString(),...(projectId?{projectId}:{})};d.tasks.unshift(entry);return entry};
  let extra={};
  if(path==='/api/task'){const person=employee(p.employeeId),brief=valid(p.task,2500);extra.entry=addTask(person.id,brief,demoResponse(person,brief))}
  else if(path==='/api/workforce'){
    if(p.action==='chat'){
      const person=employee(p.employeeId),message=valid(p.message,2500),history=cleanHistory(s.conversations[person.id]),memory=cleanMemory(s.memories[person.id]);
      const reply=demoConversation(person,message,history,memory).replace('Configure an API model for natural conversation.','This public demo never contacts a live model.');
      s.conversations[person.id]=[...(s.conversations[person.id]||[]),{role:'user',content:message},{role:'assistant',content:reply,mode:'demo'}];
    }else if(p.action==='plan'){
      const goal=valid(p.goal,1800),ids=p.specialistIds;if(!Array.isArray(ids)||ids.length<2||ids.length>4||new Set(ids).size!==ids.length||ids.includes('atlas'))fail('Choose two to four distinct specialists.');
      const item={id:crypto.randomUUID(),goal,createdAt:new Date().toISOString(),mode:'demo',status:'draft',steps:demoPlan(goal,ids.map(employee)).map(row=>({...row,status:'pending'}))};
      s.projects.unshift(item);extra.projectId=item.id;
    }else{
      const item=project(p.projectId);if(!item.authorizedAt||item.status!=='paused')fail('Approve the sample project before running it.');
      const next=item.steps.find(step=>step.status!=='done');
      if(p.action==='step'){if(!next||next.employeeId!==p.employeeId)fail('Only the next approved step can run.');const person=employee(next.employeeId);const previous=item.steps.filter(step=>step.status==='done').map(step=>employee(step.employeeId).name);next.output=demoResponse(person,next.assignment)+'\n\nHandoff: '+(previous.length?'Review previous work from '+previous.join(', '):'First specialist contribution.');next.status='done';addTask(person.id,next.assignment,next.output,item.id)}
      else if(p.action==='summary'){if(next)fail('Complete each contribution first.');item.summary='DEMO CEO SUMMARY\n\n'+item.steps.map((step,i)=>'Step '+(i+1)+' · '+employee(step.employeeId).name+' — '+employee(step.employeeId).specialty).join('\n')+'\n\nReview the example deliverables before making decisions. This is simulated coordination only.';item.status='done';addTask('atlas','CEO summary: '+item.goal,item.summary,item.id)}
      else fail('Unknown demo operation.');
    }
  }else if(path==='/api/workspace'){
    if(p.action==='employee'){const old=s.team.find(e=>e.id===p.employee?.id),person=normalizeEmployee(p.employee,old?s.team.indexOf(old):s.team.length);if(!person||(!old&&s.team.length>=MAX_TEAM)||s.team.some(e=>e.id!==person.id&&e.name.toLowerCase()===person.name.toLowerCase()))fail('Invalid employee or team capacity reached.');s.team=normalizeTeam(old?s.team.map(e=>e.id===person.id?person:e):[...s.team,person])}
    else if(p.action==='memory'){employee(p.employeeId);s.memories[p.employeeId]=cleanMemory(p.memory)}
    else if(p.action==='authorize-project'){const item=project(p.projectId);if(!['draft','paused'].includes(item.status))fail('This project is already complete.');item.authorizedAt=new Date().toISOString();item.status='paused'}
    else if(p.action==='approve-project'){const item=project(p.projectId);if(item.status!=='done')fail('Complete the project first.');item.status='approved';d.tasks.filter(t=>t.projectId===item.id&&t.employeeId==='atlas').forEach(t=>t.status='approved')}
    else if(p.action==='approve-task'){const task=d.tasks.find(t=>t.id===p.taskId)||fail('Task not found.');task.status='approved'}
    else fail('The public demo does not handle real data or authentication.');
  }else fail('The browser-only demo has no external API.');
  snapshot=d;return {...copy(),...extra};
}
