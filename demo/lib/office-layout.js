export const SHARED_ROOMS=[
  {id:'conference',name:'Conference room',position:[-14,-4.8],kind:'conference'},
  {id:'reception',name:'Reception',position:[-21,-4.8],kind:'reception'},
  {id:'break',name:'Break room',position:[-21,4.7],kind:'break'},
  {id:'production',name:'Production studio',position:[-14,4.7],kind:'production'}
];

export function buildingBounds(team){
  const xs=[...SHARED_ROOMS,...team].map(e=>e.position[0]);
  const min=Math.min(...xs)-3.55,max=Math.max(...xs)+3.55;
  return {min,max,width:max-min,center:(min+max)/2};
}
export function homeSpot(employee){return {position:[...employee.position],room:employee.position[0],pose:'standing',yaw:0}}
export function deskSpot(employee){const [x,z]=employee.position,front=z>0;return {position:[x,z+(front?.5:-.65)],room:x,pose:'typing',yaw:front?0:Math.PI}}
export function meetingSpot(index){
  const far=index>=6,seat=index%6,x=-14+(seat-2.5)*.83,z=-4.8+(far?-1.48:1.48);
  return {position:[x,z],room:-14,pose:'meeting',yaw:far?0:Math.PI,far};
}
export function visitSpot(employee,index,elapsed){
  // Slow, deliberately staggered office activity. These are only visual poses.
  const phase=Math.floor((elapsed+index*8)/28)%5;
  if(phase===0)return deskSpot(employee);
  if(phase===1)return {position:[-20.7+(index%3)*.68,2.65],room:-21,pose:'standing',yaw:Math.PI};
  if(phase===2)return {position:[-14+(index%5-2)*.65,2.5],room:-14,pose:'standing',yaw:0};
  if(phase===3)return {position:[-21+(index%5-2)*.65,-2.25],room:-21,pose:'standing',yaw:0};
  return homeSpot(employee);
}
export function corridorRoute(from,destination){
  const [x,z]=destination.position,room=destination.room;
  // Walk through the shared corridor and open room entrances; never cross the
  // side partitions directly. Far-side conference chairs use the side aisle.
  const fromRoom=Math.round(from[0]/7)*7;
  const points=fromRoom===-14&&from[1]<-5.8?[[fromRoom+2.89,from[1]],[fromRoom+2.89,0]]:[[from[0],0]];
  points.push([room,0]);
  if(destination.far)return [...points,[room+2.89,0],[room+2.89,z],[x,z]];
  return [...points,[x,Math.sign(z)*1.3],[x,z]];
}
