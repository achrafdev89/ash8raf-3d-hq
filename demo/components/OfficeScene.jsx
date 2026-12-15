'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, ContactShadows, useTexture } from '@react-three/drei';
import { useRef, useEffect, useMemo } from 'react';
import { MathUtils, CanvasTexture, SRGBColorSpace } from 'three';
import { SHARED_ROOMS, buildingBounds, homeSpot, deskSpot, meetingSpot, visitSpot, corridorRoute } from '../lib/office-layout';

function Block({ position, size, color, rotation, roughness = .75, metalness = 0, ...props }) {
  return <mesh position={position} rotation={rotation} castShadow receiveShadow {...props}><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={roughness} metalness={metalness}/></mesh>;
}
const PALETTE={carbon:'#252021', charcoal:'#363031', stone:'#82746e', cream:'#f1debf', red:'#e73527', darkRed:'#802b24', steel:'#514747'};

function LightTrim({ position,size,color=PALETTE.red,intensity=.6 }) {
  return <mesh position={position}><boxGeometry args={size}/><meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} roughness={.46}/></mesh>;
}

function MascotFrame({ texture,position,rotation=[0,0,0],size=1.5,stand=false }) {
  // Genuine supplied artwork on a plane inside a physical 3D frame.
  return <group position={position} rotation={rotation}>
    <Block position={[0,0,0]} size={[size+.21,size+.21,.12]} color={PALETTE.charcoal} roughness={.5}/>
    <Block position={[0,0,.068]} size={[size+.09,size+.09,.035]} color={PALETTE.cream}/>
    <mesh position={[0,0,.092]}><planeGeometry args={[size,size]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>
    <LightTrim position={[0,-size/2-.093,.091]} size={[size+.17,.032,.05]} intensity={.38}/>
    {stand&&<Block position={[0,-size/2-.17,0]} size={[size+.34,.1,.45]} color={PALETTE.carbon}/>}
  </group>;
}

function BrandSign({ position,rotation=[0,0,0],size=[3.25,.92] }) {
  const texture=useMemo(()=>{
    const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=288;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#211819';ctx.fillRect(0,0,1024,288);
    ctx.fillStyle='#e93d2d';ctx.fillRect(0,0,12,288);
    ctx.fillStyle='#fae6cc';ctx.font='bold 104px Arial, sans-serif';ctx.fillText('Ash8raf',58,132);
    ctx.fillStyle='#ff5140';ctx.fillText('3D',485,132);
    ctx.fillStyle='#e2baa2';ctx.font='bold 36px Arial, sans-serif';ctx.letterSpacing='6px';ctx.fillText('REDLINE STUDIO',63,220);
    ctx.strokeStyle='#a33b2e';ctx.lineWidth=4;ctx.strokeRect(16,10,996,268);
    const t=new CanvasTexture(canvas);t.colorSpace=SRGBColorSpace;return t;
  },[]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return <group position={position} rotation={rotation}>
    <Block position={[0,0,0]} size={[size[0]+.12,size[1]+.12,.1]} color={PALETTE.carbon}/>
    <mesh position={[0,0,.06]}><planeGeometry args={size}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>
  </group>;
}

function Spool({ position,color,radius=.23 }) {
  return <group position={position} rotation={[0,0,Math.PI/2]}>
    <mesh castShadow><cylinderGeometry args={[radius*.89,radius*.89,.24,20]}/><meshStandardMaterial color={color} roughness={.7}/></mesh>
    {[-.15,.15].map(y=><mesh key={y} position={[0,y,0]} castShadow><cylinderGeometry args={[radius,radius,.055,20]}/><meshStandardMaterial color={PALETTE.carbon}/></mesh>)}
    <mesh position={[0,.184,0]}><cylinderGeometry args={[radius*.34,radius*.34,.025,16]}/><meshStandardMaterial color={PALETTE.stone}/></mesh>
  </group>;
}

function FilamentRack({ position }) {
  return <group position={position}>
    <Block position={[0,.72,0]} size={[1.5,1.44,.12]} color={PALETTE.charcoal}/>
    {[.35,.99].map((height,i)=><group key={height}>
      <Block position={[0,height-.25,.28]} size={[1.53,.09,.65]} color={PALETTE.steel}/>
      {[-.43,0,.43].map((x,j)=><Spool key={x} position={[x,height,.28]} color={[PALETTE.red,PALETTE.cream,'#555052'][(j+i)%3]} radius={.27}/>)}
    </group>)}
    <LightTrim position={[0,1.46,.18]} size={[1.55,.045,.065]}/>
  </group>;
}

function Lamp({ x, z, color }) {
  return <group position={[x,0,z]}><Block position={[0,.035,0]} size={[.6,.07,.6]} color={PALETTE.carbon}/><Block position={[0,1,0]} size={[.08,2,.08]} color={PALETTE.steel}/><mesh position={[0,2.03,0]}><cylinderGeometry args={[.25,.37,.3,16]}/><meshStandardMaterial color={PALETTE.cream} emissive="#ffbd85" emissiveIntensity={.25}/></mesh></group>;
}
function Plant({ x,z }) {
  return <group position={[x,0,z]}><mesh castShadow position={[0,.22,0]}><cylinderGeometry args={[.23,.18,.44,12]}/><meshStandardMaterial color={PALETTE.cream}/></mesh>{[0,1,2,3,4].map(i=><mesh key={i} position={[Math.sin(i*1.5)*.16,.61+Math.sin(i*2)*.12,Math.cos(i*1.5)*.16]} rotation={[.5,i*1.3,.5]}><sphereGeometry args={[.22,8,8]}/><meshStandardMaterial color={i%2?'#72846d':'#415346'}/></mesh>)}</group>;
}
function Desk({ color, dual = false }) {
  return <group>
    <Block position={[0,.84,0]} size={[2.4,.17,1.05]} color={PALETTE.carbon}/>
    <LightTrim position={[0,.84,.535]} size={[2.4,.065,.035]} intensity={.35}/>
    {[-.99,.99].map(x=><Block key={x} position={[x,.43,0]} size={[.12,.84,.85]} color={PALETTE.steel}/>)}
    {(dual?[-.56,.56]:[0]).map(x=><group key={x} position={[x,0,-.29]}><Block position={[0,1.23,0]} size={[1.02,.64,.09]} color={PALETTE.carbon}/><Block position={[0,1.23,.052]} size={[.91,.53,.015]} color="#68433b"/><Block position={[0,1.23,.065]} size={[.8,.035,.018]} color={PALETTE.cream}/><Block position={[0,.99,0]} size={[.08,.25,.12]} color={PALETTE.stone}/></group>)}
    <Block position={[0,.946,.22]} size={[.67,.035,.24]} color={PALETTE.steel}/>
    <Block position={[.87,.99,.16]} size={[.16,.07,.22]} color={PALETTE.cream}/>
    <group position={[0,0,1]}><Block position={[0,.43,0]} size={[.65,.13,.65]} color={PALETTE.darkRed}/><Block position={[0,.75,.28]} size={[.65,.67,.13]} color={PALETTE.charcoal}/><Block position={[0,.23,0]} size={[.1,.45,.1]} color={PALETTE.stone}/><Block position={[0,.065,0]} size={[.65,.09,.65]} color={PALETTE.carbon}/></group>
  </group>;
}
function Printer({ position }) {
  return <group position={position}><Block position={[0,.43,0]} size={[1.1,.84,.98]} color={PALETTE.steel}/><Block position={[0,1.38,0]} size={[1.05,1.05,.95]} color={PALETTE.carbon}/><Block position={[0,1.4,.485]} size={[.85,.8,.025]} color="#8b817b" metalness={.25}/><Block position={[0,1.09,.51]} size={[.75,.07,.035]} color={PALETTE.darkRed}/><LightTrim position={[.32,1.84,.5]} size={[.18,.13,.035]} color={PALETTE.red}/><Block position={[0,2.05,0]} size={[1.05,.27,.92]} color={PALETTE.charcoal}/>{[-.34,-.11,.12,.35].map((x,i)=><mesh key={x} position={[x,2.23,0]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.13,.13,.27,12]}/><meshStandardMaterial color={[PALETTE.red,PALETTE.cream,'#464244','#eee5dc'][i]}/></mesh>)}</group>;
}
function Room({ employee, selected, mascotTexture }) {
  const [x,z]=employee.position, front=z>0;
  return <group position={[x,0,z]}>
    <Block position={[0,-.035,0]} size={[6.7,.12,7.6]} color={selected?'#67433a':'#393032'}/>
    <Block position={[0,.025,0]} size={[5.9,.025,6.8]} color={selected?'#60504a':'#49413f'}/>
    <Block position={[0,.049,0]} size={[3.65,.025,2.9]} color={selected?'#7c3531':'#3a3030'}/>
    {[-1.69,1.69].map(px=><Block key={px} position={[px,.063,0]} size={[.055,.015,2.75]} color={PALETTE.cream}/>)}
    <LightTrim position={[0,.065,front?-3.69:3.69]} size={[6.7,.07,.075]} color={selected?'#ff6b50':PALETTE.red} intensity={selected?1.15:.36}/>
    <RoomPlaque name={employee.office} position={[0,.08,front?-3.13:3.13]}/>
    <Block position={[0,.48,front?3.78:-3.78]} size={[6.7,.96,.12]} color={PALETTE.stone}/>
    <Block position={[-3.29,.36,0]} size={[.11,.72,7.5]} color={PALETTE.charcoal}/>
    <Block position={[3.29,.36,0]} size={[.11,.72,7.5]} color={PALETTE.charcoal}/>
    <Block position={[0,.965,front?3.78:-3.78]} size={[6.7,.08,.18]} color={PALETTE.cream}/>
    {[-3.29,3.29].map(px=><LightTrim key={px} position={[px,.748,0]} size={[.13,.045,7.45]} intensity={.27}/>)}
    {!front&&<group position={[0,0,-3.72]}><Block position={[0,1.61,0]} size={[4.85,1.55,.14]} color="#b4a28e"/><Block position={[0,2.42,0]} size={[5.03,.1,.22]} color={PALETTE.carbon}/><MascotFrame texture={mascotTexture} position={[-1.53,1.65,.12]} size={1.28}/><BrandSign position={[.89,1.68,.12]} size={[2.54,.72]}/><LightTrim position={[0,2.33,.13]} size={[4.7,.045,.045]} intensity={.62}/></group>}
    {front&&<MascotFrame texture={mascotTexture} position={[employee.id==='nova'?2.12:-2.15,.93,2.35]} rotation={[-.15,-.2,0]} size={1.28} stand/>}
    <group position={[0,0,front?1.5:-1.65]} rotation={[0,front?Math.PI:0,0]}><Desk color={employee.color} dual={employee.id==='max' || employee.id==='luna'}/></group>
    <Plant x={-2.61} z={front?-.9:-2.83}/><Lamp x={2.55} z={front?-.9:-2.6} color={employee.color}/>
    {employee.decor==='fabrication'?<><Printer position={[-2.05,0,front?1.1:-1.1]}/><FilamentRack position={[-2.04,0,front?3.15:-3.15]}/></>:<group position={[2.15,0,front?1.35:-1.3]}><Block position={[0,.41,0]} size={[.92,.8,.78]} color={PALETTE.charcoal}/><Block position={[0,.88,0]} size={[.75,.1,.63]} color={PALETTE.cream}/><mesh position={[0,1.21,0]} castShadow><torusKnotGeometry args={[.16,.055,48,8]}/><meshStandardMaterial color={PALETTE.red} roughness={.52}/></mesh></group>}
    {employee.decor==='executive'&&<group position={[-2,0,front?1.6:-1.6]}><Block position={[0,.32,0]} size={[1.05,.64,1.2]} color="#62362d"/><Block position={[0,.7,-.47]} size={[1.05,.6,.24]} color="#6e4238"/><Block position={[-.49,.55,0]} size={[.17,.38,1.1]} color="#81483a"/><Block position={[.49,.55,0]} size={[.17,.38,1.1]} color="#81483a"/></group>}
    {employee.decor==='creative'&&<group position={[-2.18,0,front?1.65:-1.65]}><Block position={[0,.65,0]} size={[.12,1.3,.7]} color={PALETTE.steel}/><Block position={[0,1.2,.02]} size={[1.25,.82,.07]} color={PALETTE.cream}/>{[PALETTE.red,'#69536a','#d9a77b'].map((c,i)=><Block key={c} position={[-.36+i*.36,1.2,.07]} size={[.28,.55,.03]} color={c}/>)}</group>}
  </group>;
}

function Chair({position,rotation=0}){return <group position={position} rotation={[0,rotation,0]}><Block position={[0,.43,0]} size={[.59,.12,.65]} color={PALETTE.darkRed}/><Block position={[0,.75,-.28]} size={[.59,.65,.12]} color={PALETTE.carbon}/><Block position={[0,.23,0]} size={[.13,.45,.13]} color={PALETTE.stone}/><Block position={[0,.065,0]} size={[.59,.09,.6]} color={PALETTE.carbon}/></group>}
function RoomPlaque({name,position}){
  const texture=useMemo(()=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#302322';ctx.fillRect(0,0,1024,256);ctx.fillStyle='#ed4935';ctx.fillRect(0,0,1024,12);ctx.fillStyle='#ffe8cf';ctx.font='bold 86px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name.toUpperCase(),512,135,940);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;return t},[name]);
  useEffect(()=>()=>texture.dispose(),[texture]);return <mesh position={position} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[3.7,.78]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>;
}
function SharedRoom({room,mascotTexture}){const [x,z]=room.position,front=z>0;return <group position={[x,0,z]}>
  <Block position={[0,-.035,0]} size={[6.7,.12,7.6]} color="#393032"/><Block position={[0,.025,0]} size={[5.9,.025,6.8]} color="#51443e"/>
  <Block position={[0,.58,front?3.78:-3.78]} size={[6.7,1.16,.12]} color={PALETTE.stone}/><Block position={[0,1.17,front?3.78:-3.78]} size={[6.7,.08,.2]} color={PALETTE.cream}/>
  {[-3.29,3.29].map(px=><group key={px}><Block position={[px,.36,0]} size={[.11,.72,7.5]} color={PALETTE.charcoal}/><LightTrim position={[px,.748,0]} size={[.13,.045,7.45]}/></group>)}
  <LightTrim position={[0,.065,front?-3.69:3.69]} size={[6.7,.07,.075]}/><RoomPlaque name={room.name} position={[0,.07,front?-3.13:3.13]}/>
  {room.kind==='conference'&&<><Block position={[0,.86,0]} size={[5.05,.17,1.65]} color={PALETTE.carbon}/><Block position={[0,.43,0]} size={[2.5,.86,.8]} color={PALETTE.steel}/><LightTrim position={[0,.96,.69]} size={[4.8,.035,.035]}/>{Array.from({length:12},(_,i)=><Chair key={i} position={[(i%6-2.5)*.83,0,i>=6?-1.48:1.48]} rotation={i>=6?0:Math.PI}/>)}<MascotFrame texture={mascotTexture} position={[0,1.36,-3.6]} size={1.3}/></>}
  {room.kind==='reception'&&<><Block position={[0,.62,-1.7]} size={[3.8,1.24,1.02]} color={PALETTE.carbon}/><Block position={[0,1.27,-1.7]} size={[4,.14,1.18]} color={PALETTE.cream}/><BrandSign position={[0,.75,-1.16]} size={[2.7,.76]}/><MascotFrame texture={mascotTexture} position={[0,1.48,-3.55]} size={1.65}/><Plant x={-2.65} z={2.2}/><Lamp x={2.55} z={-2.6}/></>}
  {room.kind==='break'&&<><Block position={[0,.32,2.75]} size={[3.7,.64,.92]} color="#743b35"/><Block position={[0,.74,3.09]} size={[3.7,.8,.24]} color="#81443b"/><Block position={[0,.59,1.44]} size={[1.7,.13,.8]} color={PALETTE.cream}/><Block position={[0,.29,1.44]} size={[.2,.58,.2]} color={PALETTE.steel}/><Block position={[-2.12,.55,1.1]} size={[1.02,1.1,.95]} color={PALETTE.carbon}/><Block position={[-2.12,1.21,1.1]} size={[.9,.32,.7]} color={PALETTE.steel}/><Plant x={2.64} z={2.3}/><MascotFrame texture={mascotTexture} position={[1.8,1.1,3.4]} size={1.18} stand/></>}
  {room.kind==='production'&&<>{[-2.2,0,2.2].map(px=><Printer key={px} position={[px,0,2.5]} />)}<FilamentRack position={[-2.28,0,.6]}/><FilamentRack position={[2.28,0,.6]}/><Block position={[0,.84,0]} size={[2.3,.17,1.05]} color={PALETTE.carbon}/><Block position={[0,.42,0]} size={[1.8,.84,.4]} color={PALETTE.steel}/><mesh position={[0,1.19,0]}><torusKnotGeometry args={[.22,.08,40,8]}/><meshStandardMaterial color={PALETTE.red}/></mesh></>}
  </group>}

function Face({ employee, headRef }) {
  const longHair=employee.hairStyle==='long';
  const eyeColor=employee.eyes;
  return <group ref={headRef} position={[0,1.56,0]}>
    <mesh castShadow><sphereGeometry args={[.385,28,20]}/><meshStandardMaterial color={employee.skin} roughness={.85}/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*.354,-.035,.01]} scale={[.63,1,.67]}><sphereGeometry args={[.115,12,10]}/><meshStandardMaterial color={employee.skin}/></mesh>)}
    {longHair&&<>
      <mesh position={[0,-.075,-.135]} scale={[1.04,1.34,.84]} castShadow><sphereGeometry args={[.39,20,14]}/><meshStandardMaterial color={employee.hair}/></mesh>
      {[-1,1].map(side=><mesh key={side} position={[side*.30,-.17,-.045]} scale={[.41,1.34,.66]}><sphereGeometry args={[.31,16,12]}/><meshStandardMaterial color={employee.hair}/></mesh>)}
    </>}
    {employee.hairStyle!=='bald'&&<mesh position={[0,.055,-.028]} scale={[1.035,1.09,1.025]} castShadow><sphereGeometry args={[.391,24,16,0,Math.PI*2,0,Math.PI*.43]}/><meshStandardMaterial color={employee.hair} roughness={.79}/></mesh>}
    {['swept','long'].includes(employee.hairStyle)&&<mesh position={[employee.id==='luna'?.08:-.09,.31,.13]} rotation={[.1,0,employee.id==='luna'?-.4:.37]} scale={[1.03,.36,.65]} castShadow><sphereGeometry args={[.31,20,12]}/><meshStandardMaterial color={employee.hair}/></mesh>}
    {[-1,1].map(side=><group key={side} position={[side*.143,.035,.339]}>
      <mesh scale={[1,1.12,.46]}><sphereGeometry args={[.093,16,12]}/><meshStandardMaterial color="#fef1e5" roughness={.57}/></mesh>
      <mesh position={[0,-.003,.047]} scale={[1,1.12,.40]}><sphereGeometry args={[.056,14,10]}/><meshStandardMaterial color={eyeColor} roughness={.42}/></mesh>
      <mesh position={[0,-.003,.066]} scale={[1,1.08,.35]}><sphereGeometry args={[.032,12,10]}/><meshBasicMaterial color="#171214"/></mesh>
      <mesh position={[-.015,.021,.081]}><sphereGeometry args={[.012,8,8]}/><meshBasicMaterial color="#ffffff"/></mesh>
      <mesh position={[0,.147,-.017]} rotation={[0,0,side*-.15]} scale={[1,.20,.38]}><sphereGeometry args={[.095,14,10]}/><meshStandardMaterial color={employee.hair}/></mesh>
      {employee.glasses&&<mesh position={[0,0,.055]}><torusGeometry args={[.117,.016,8,28]}/><meshStandardMaterial color="#242123"/></mesh>}
    </group>)}
    {employee.glasses&&<Block position={[0,.048,.407]} size={[.075,.024,.025]} color="#242123"/>}
    <mesh position={[0,-.077,.365]} scale={[.85,1,.8]}><sphereGeometry args={[.065,14,10]}/><meshStandardMaterial color={employee.skin}/></mesh>
    <mesh position={[0,-.145,.352]} rotation={[0,0,Math.PI*1.1]}><torusGeometry args={[.10,.013,8,20,Math.PI*.8]}/><meshStandardMaterial color="#653735"/></mesh>
    {[-1,1].map(side=><mesh key={side} position={[side*.227,-.113,.294]} scale={[1,.49,.13]}><sphereGeometry args={[.059,12,8]}/><meshStandardMaterial color="#d98173" transparent opacity={.5}/></mesh>)}
  </group>;
}

function Avatar({ employee,index,selected,active,walking,inspect,showLabels,onSelect,meetingSeat }) {
  const actor=useRef(),head=useRef(),body=useRef(),limbs=useRef([]),knees=useRef([]),label=useRef(),labelButton=useRef(),route=useRef([]),last=useRef(''),[x,z]=employee.position;
  const outfit=employee.outfit;
  useFrame(({clock,camera},delta)=>{
    if(!actor.current)return;const p=actor.current.position,dt=Math.min(delta,.09),t=clock.elapsedTime;
    const inspecting=inspect&&selected;
    const destination=inspecting?homeSpot(employee):meetingSeat>=0?meetingSpot(meetingSeat):active?deskSpot(employee):selected?homeSpot(employee):visitSpot(employee,index,t);
    const key=JSON.stringify(destination);let moving=false;
    if(inspecting){p.x=x;p.z=z;route.current=[];last.current=key;}
    else if(walking){
      if(last.current!==key){route.current=corridorRoute([p.x,p.z],destination);last.current=key;}
      let target=route.current[0];
      if(target){const dx=target[0]-p.x,dz=target[1]-p.z,d=Math.hypot(dx,dz),step=3.8*dt;
        if(d<=step+.035){p.x=target[0];p.z=target[1];route.current.shift();}
        else{p.x+=dx/d*step;p.z+=dz/d*step;actor.current.rotation.y=Math.atan2(dx,dz);moving=true;}
      }
    }
    const settled=!route.current.length&&Math.hypot(p.x-destination.position[0],p.z-destination.position[1])<.18;
    const seated=!inspecting&&settled&&destination.pose!=='standing';
    const cameraYaw=Math.atan2(camera.position.x-p.x,camera.position.z-p.z),stride=moving?Math.sin(t*9+index)*.48:0;
    if(!moving)actor.current.rotation.y=seated?destination.yaw:cameraYaw;
    const typing=seated&&destination.pose==='typing',talking=seated&&destination.pose==='meeting';
    if(body.current)body.current.position.y=MathUtils.damp(body.current.position.y,seated?.77:.82,17,dt);
    if(head.current){head.current.position.y=MathUtils.damp(head.current.position.y,seated?1.49:1.56,17,dt);const gaze=Math.atan2(Math.sin(cameraYaw-actor.current.rotation.y),Math.cos(cameraYaw-actor.current.rotation.y));head.current.rotation.y=inspecting?0:MathUtils.clamp(gaze,-.55,.55);}
    limbs.current.forEach((limb,i)=>{if(limb){const target=i<2?(typing?-1.13+Math.sin(t*13+i*1.7)*.12:talking?-.72+Math.sin(t*3+i+index)*.19:stride*(i%2?-1:1)):seated?-Math.PI/2:stride*(i%2?1:-1);limb.rotation.x=MathUtils.damp(limb.rotation.x,target,14,dt)}});
    knees.current.forEach(k=>{if(k)k.rotation.x=MathUtils.damp(k.rotation.x,seated?Math.PI/2:0,14,dt)});
    if(label.current)label.current.position.y=seated?2.18:2.43;
    const pose=moving?'walking':typing?'typing':talking?'meeting':'standing';
    if(labelButton.current&&labelButton.current.dataset.pose!==pose)labelButton.current.dataset.pose=pose;
    p.y=moving?Math.abs(Math.sin(t*9))*.035:0;
  });
  return <group ref={actor} position={[x,0,z]} onClick={e=>{e.stopPropagation();onSelect(employee.id)}}>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.079,0]}><ringGeometry args={[.43,.51,32]}/><meshBasicMaterial color={selected?'#ff5f45':PALETTE.cream} transparent opacity={selected?1:.4}/></mesh>
    <group ref={body} position={[0,.82,0]}>
      <mesh castShadow><capsuleGeometry args={[.27,.43,6,16]}/><meshStandardMaterial color={outfit==='lab'?'#e7d9c8':employee.color}/></mesh>
      <mesh position={[0,.39,0]}><cylinderGeometry args={[.125,.14,.22,16]}/><meshStandardMaterial color={employee.skin}/></mesh>
      <mesh position={[0,.28,.214]} rotation={[0,0,Math.PI/4]}><boxGeometry args={[.22,.22,.035]}/><meshStandardMaterial color={outfit==='hoodie'?employee.color:'#f1debf'}/></mesh>
      {outfit==='business'&&<Block position={[0,.05,.27]} size={[.09,.36,.033]} color="#5c201d"/>}
      {outfit==='hoodie'&&<mesh position={[0,.31,-.14]}><torusGeometry args={[.21,.068,8,20]}/><meshStandardMaterial color={employee.color}/></mesh>}
      {outfit==='lab'&&<Block position={[.02,-.02,.272]} size={[.055,.43,.025]} color={employee.color}/>}
      <Block position={[.13,.10,.245]} size={[.105,.075,.027]} color={PALETTE.red}/>
      {[-1,1].map((side,i)=><group key={side} position={[side*.31,.16,0]} ref={el=>{limbs.current[i]=el}}><mesh position={[0,-.21,0]} castShadow><capsuleGeometry args={[.075,.29,4,8]}/><meshStandardMaterial color={outfit==='lab'?'#e7d9c8':employee.color}/></mesh><mesh position={[0,-.43,0]}><sphereGeometry args={[.085,10,10]}/><meshStandardMaterial color={employee.skin}/></mesh></group>)}
      {[-1,1].map((side,i)=><group key={side} position={[side*.125,-.30,0]} ref={el=>{limbs.current[i+2]=el}}><mesh position={[0,-.117,0]} castShadow><capsuleGeometry args={[.102,.13,4,8]}/><meshStandardMaterial color="#243149"/></mesh><group position={[0,-.22,0]} ref={el=>{knees.current[i]=el}}><mesh position={[0,-.12,0]} castShadow><capsuleGeometry args={[.092,.15,4,8]}/><meshStandardMaterial color="#243149"/></mesh><Block position={[0,-.27,.06]} size={[.22,.12,.34]} color="#171e2b"/></group></group>)}
    </group>
    <Face employee={employee} headRef={head}/>
    <group ref={label} position={[0,2.43,0]}><Html center zIndexRange={[20,0]}>
      <button ref={labelButton} hidden={!showLabels||inspect} aria-label={`Select ${employee.name} in 3D office`} title={`${employee.name} · ${employee.role}`} className={'world-label '+(selected?'world-label-selected':'')} onClick={()=>onSelect(employee.id)}><i className={active?'working-dot':''}/>{employee.name}</button>
    </Html></group>
  </group>;
}

function World({ team,selected, active, walking, onSelect, reset, inspect, roomFocus, showLabels, attending=[] }) {
  const controls=useRef();
  const {camera,size}=useThree();
  const mascotTexture=useTexture((process.env.NEXT_PUBLIC_DEMO_BASE_PATH||'')+'/brand/ash8raf-mascot.webp');
  useEffect(()=>{mascotTexture.colorSpace=SRGBColorSpace;mascotTexture.needsUpdate=true},[mascotTexture]);
  const focusId=inspect?selected:null;
  const bounds=useMemo(()=>buildingBounds(team),[team]);
  useEffect(()=>{if(size.width&&size.height){camera.fov=Math.max(38,Math.min(68,38*1.25/(size.width/size.height)));camera.updateProjectionMatrix()}},[camera,size.width,size.height]);
  useEffect(()=>{
    if(!controls.current)return;
    if(focusId){const [x,z]=team.find(e=>e.id===focusId).position;camera.position.set(x+1.05,2.15,z+(z>0?-2.9:2.9));controls.current.target.set(x,1.12,z);}
    else if(roomFocus){const [x,z]=SHARED_ROOMS.find(r=>r.id===roomFocus).position;camera.position.set(x+7,11,z+9);controls.current.target.set(x,.6,z);}
    else{const d=Math.max(1,bounds.width/28);camera.position.set(bounds.center+17*d,24*d,22*d);controls.current.target.set(bounds.center,0,0);}
    controls.current.update();
  },[camera,focusId,roomFocus,reset,bounds.width,bounds.center]);
  return <>
    <color attach="background" args={['#171213']}/>
    <ambientLight intensity={1.25}/><directionalLight color="#ffe3c9" position={[bounds.center+5,22,10]} intensity={2.35} castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-bounds.width/2-5} shadow-camera-right={bounds.width/2+5} shadow-camera-top={25} shadow-camera-bottom={-25}/><hemisphereLight args={['#fff1e2','#412326',1.05]}/>
    <Block position={[bounds.center,-.24,0]} size={[bounds.width,.4,17.5]} color={PALETTE.carbon}/>
    <LightTrim position={[bounds.center,-.25,8.76]} size={[bounds.width,.085,.065]} intensity={.9}/><LightTrim position={[bounds.max,-.25,0]} size={[.06,.085,17.52]} intensity={.9}/>
    <Block position={[bounds.center,.015,0]} size={[bounds.width-.3,.05,1.85]} color="#9d8b7e"/>
    <Block position={[0,.053,0]} size={[5.3,.025,1.03]} color={PALETTE.darkRed}/>
    {[-.66,.66].map(z=><LightTrim key={z} position={[bounds.center,.052,z]} size={[bounds.width-.5,.02,.035]} intensity={.4}/>)}
    <BrandSign position={[0,.075,0]} rotation={[-Math.PI/2,0,0]} size={[4.7,.9]}/>
    {SHARED_ROOMS.map(room=><SharedRoom key={room.id} room={room} mascotTexture={mascotTexture}/>)}
    {team.map(employee=><Room employee={employee} selected={employee.id===selected} mascotTexture={mascotTexture} key={employee.id}/>)}
    {team.map((employee,index)=><Avatar key={employee.id} employee={employee} index={index} selected={employee.id===selected} active={active===employee.id} walking={walking} inspect={inspect} showLabels={showLabels} onSelect={onSelect} meetingSeat={attending.indexOf(employee.id)}/>)}
    <ContactShadows position={[bounds.center,-.46,0]} opacity={.35} scale={bounds.width+4} blur={2.8} far={5}/>
    <OrbitControls ref={controls} makeDefault enableDamping minDistance={1.9} maxDistance={bounds.width*2.5} minPolarAngle={.2} maxPolarAngle={Math.PI/2.05}/>
  </>;
}

export default function OfficeScene(props) {
  return <Canvas frameloop={props.visible?'always':'never'} camera={{position:[18,24,22],fov:38,near:.1,far:240}} dpr={[1,1.25]} shadows gl={{antialias:true}} fallback={<div className="webgl-fallback">3D requires WebGL. You can still select employees and assign tasks from the team directory.</div>}><World {...props}/></Canvas>;
}
