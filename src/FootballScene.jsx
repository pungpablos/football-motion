import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, spring} from 'remotion';

const Player = ({x,y,shirt='#f4f4f4',scale=1}) => <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <circle cy="-38" r="13" fill="#d9a77f"/><path d="M-15 -20 Q0 -28 15 -20 L18 20 L-18 20Z" fill={shirt}/>
  <path d="M-12 18 L-17 55 L-5 55 L2 23 L8 55 L20 55 L14 18Z" fill="#172033"/>
  <path d="M-14 -13 L-30 12 M14 -13 L29 8" stroke="#d9a77f" strokeWidth="8" strokeLinecap="round"/>
</g>;

export const FootballScene = () => {
 const f=useCurrentFrame();
 const intro=spring({frame:f,fps:30,config:{damping:18}});
 const bx=interpolate(f,[0,150,178,245,330,449],[540,760,790,1430,1510,1510],{extrapolateRight:'clamp'});
 const by=interpolate(f,[0,150,178,245,330,449],[790,790,770,430,475,475],{extrapolateRight:'clamp'});
 const title=interpolate(f,[295,330,449],[0,1,1],{extrapolateLeft:'clamp'});
 const rot=f<175?0:(f-175)*11;
 return <AbsoluteFill style={{background:'#071b2a',fontFamily:'Arial',overflow:'hidden'}}>
  <svg viewBox="0 0 1920 1080" width="100%" height="100%">
   <defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#153a56"/><stop offset="1" stopColor="#071522"/></linearGradient><pattern id="grass" width="180" height="100" patternUnits="userSpaceOnUse"><rect width="180" height="100" fill="#147a4b"/><path d="M0 0H90V100H0Z" fill="#168653"/></pattern></defs>
   <rect width="1920" height="1080" fill="url(#sky)"/>
   {Array.from({length:70},(_,i)=><circle key={i} cx={(i*137)%1920} cy={300+(i*47)%210} r={2+i%3} fill="#d8f5ff" opacity=".35"/>)}
   <path d="M0 560H1920V1080H0Z" fill="url(#grass)"/>
   <path d="M0 610H1920M960 610V1080" stroke="#eafff1" strokeWidth="5" opacity=".55"/>
   <ellipse cx="960" cy="840" rx="160" ry="70" fill="none" stroke="#eafff1" strokeWidth="5" opacity=".5"/>
   <g opacity={intro}>
    <rect x="1370" y="330" width="390" height="270" fill="none" stroke="white" strokeWidth="14"/>
    {Array.from({length:12},(_,i)=><path key={i} d={`M${1370+i*32} 330V600`} stroke="white" opacity=".35"/>)}
    <Player x={610} y={770} scale={1.55}/><Player x={1030} y={650} shirt="#e84b4b"/><Player x={1260} y={680} shirt="#e84b4b"/><Player x={1470} y={700} shirt="#e84b4b"/><Player x={1640} y={540} shirt="#ffcf54" scale={1.2}/>
    <g transform={`translate(${bx} ${by}) rotate(${rot})`}><circle r="25" fill="white" stroke="#111" strokeWidth="4"/><path d="M0 -13L12 -4L8 11H-8L-12 -4Z" fill="#111"/></g>
   </g>
   <g opacity={title}><rect width="1920" height="1080" fill="#03111d" opacity=".3"/><text x="960" y="190" textAnchor="middle" fill="white" fontSize="34" letterSpacing="14">THE BEAUTIFUL GAME</text><text x="960" y="315" textAnchor="middle" fill="white" fontSize="112" fontWeight="900">GOAL!</text><path d="M660 355H1260" stroke="#43e0a0" strokeWidth="8"/><text x="960" y="420" textAnchor="middle" fill="#c8e7f2" fontSize="30" letterSpacing="7">ONE MOMENT. ONE MAGIC.</text></g>
  </svg>
  <div style={{position:'absolute',bottom:35,left:42,color:'rgba(255,255,255,.7)',fontSize:18,letterSpacing:4}}>FOOTBALL MOTION • EPISODE 001</div>
 </AbsoluteFill>;
};
