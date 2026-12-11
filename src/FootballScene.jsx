import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, spring} from 'remotion';

const goals = [
  {minute:"02'", scorer:"KYLIAN MBAPPÉ", team:"REAL MADRID", score:"0 — 1", shirt:"#f5f2e9", accent:"#d9b86c", line:"BARU DUA MENIT! MADRID LANGSUNG MENYENGAT!"},
  {minute:"04'", scorer:"YAN DIOMANDE", team:"REAL MADRID", score:"0 — 2", shirt:"#f5f2e9", accent:"#d9b86c", line:"DUA GOL DALAM EMPAT MENIT! EMIRATES TERDIAM!"},
  {minute:"13'", scorer:"MARTIN ØDEGAARD", team:"ARSENAL", score:"1 — 2", shirt:"#d52d35", accent:"#ffffff", line:"ODEGAARD! ARSENAL MEMBALAS!"},
  {minute:"19'", scorer:"KYLIAN MBAPPÉ", team:"REAL MADRID", score:"1 — 3", shirt:"#f5f2e9", accent:"#d9b86c", line:"MBAPPÉ LAGI! PERTAHANAN ARSENAL KELELAHAN!"},
  {minute:"38'", scorer:"VIKTOR GYÖKERES", team:"ARSENAL", score:"2 — 3", shirt:"#d52d35", accent:"#ffffff", line:"GYÖKERES MENJAGA ASA THE GUNNERS!"},
  {minute:"45+3'", scorer:"JUDE BELLINGHAM", team:"REAL MADRID", score:"2 — 4", shirt:"#f5f2e9", accent:"#d9b86c", line:"BELLINGHAM! MADRID MENUTUP BABAK PERTAMA!"}
];

const Player = ({x,y,shirt,accent="#fff",number="9",scale=1,pose=0}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="60" rx="34" ry="9" fill="#001b12" opacity=".25"/>
    <path d="M-17 16 L-22 58 L-7 58 L0 29 L8 58 L23 58 L16 16Z" fill="#172033"/>
    <path d="M-22 58 L-27 73 L-5 73 L-5 59 M8 59 L9 73 L30 73 L22 58" fill="#101827"/>
    <path d="M-25 74 L-5 74 M9 74 L30 74" stroke="#f6f6f6" strokeWidth="6" strokeLinecap="round"/>
    <path d="M-23 -18 Q0 -31 23 -18 L29 22 Q0 34 -29 22Z" fill={shirt} stroke={accent} strokeWidth="3"/>
    <path d="M-9 -24 L0 -11 L9 -24" fill="none" stroke={accent} strokeWidth="4"/>
    <text x="0" y="10" textAnchor="middle" fontSize="18" fontWeight="900" fill={shirt==="#d52d35"?"#fff":"#202020"}>{number}</text>
    <path d={`M-23 -12 L-40 ${pose?-4:18} M23 -12 L40 ${pose?-4:18}`} stroke="#bd8867" strokeWidth="10" strokeLinecap="round"/>
    <path d="M-11 -35 Q-20 -57 -3 -68 Q17 -74 25 -52 L22 -31Z" fill="#241b18"/>
    <ellipse cx="0" cy="-39" rx="25" ry="28" fill="#c98f6c"/>
    <path d="M-24 -44 Q-20 -75 7 -70 Q28 -66 25 -43 Q8 -57 -5 -54 Q-14 -49 -24 -44Z" fill="#241b18"/>
    <ellipse cx="-9" cy="-39" rx="2.7" ry="3.2" fill="#1a1a1a"/><ellipse cx="9" cy="-39" rx="2.7" ry="3.2" fill="#1a1a1a"/>
    <path d="M-7 -26 Q0 -21 8 -26" stroke="#6c352d" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
  </g>
);

export const FootballScene = () => {
 const f=useCurrentFrame();
 const fps=30;
 const segment=1500;
 const idx=Math.min(5,Math.floor(f/segment));
 const local=f-idx*segment;
 const g=goals[idx];
 const intro=spring({frame:local,fps,config:{damping:16}});
 const ballX=interpolate(local,[0,500,760,920,1499],[220,660,920,1530,1530],{extrapolateRight:"clamp"});
 const ballY=interpolate(local,[0,500,760,920,1499],[760,740,660,420,420],{extrapolateRight:"clamp"});
 const flash=interpolate(local,[700,720,760,820],[0,1,0,0],{extrapolateRight:"clamp"});
 const textIn=interpolate(local,[850,900,1499],[0,1,1],{extrapolateRight:"clamp"});
 return <AbsoluteFill style={{background:"#071827",fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
  <svg viewBox="0 0 1920 1080" width="100%" height="100%">
   <defs><linearGradient id="bg" x2="0" y2="1"><stop stopColor="#142f4a"/><stop offset="1" stopColor="#071827"/></linearGradient><pattern id="pitch" width="220" height="140" patternUnits="userSpaceOnUse"><rect width="220" height="140" fill="#126a43"/><rect width="110" height="140" fill="#16794d"/></pattern></defs>
   <rect width="1920" height="1080" fill="url(#bg)"/>
   <g opacity=".55">{Array.from({length:90},(_,i)=><circle key={i} cx={(i*127)%1920} cy={250+(i*43)%260} r={1+i%3} fill="#e5f6ff"/>)}</g>
   <rect y="550" width="1920" height="530" fill="url(#pitch)"/>
   <path d="M0 610H1920 M960 610V1080 M960 845 m-150 0 a150 90 0 1 0 300 0 a150 90 0 1 0 -300 0" stroke="#e8fff1" strokeWidth="5" opacity=".55" fill="none"/>
   <rect x="1390" y="335" width="350" height="245" fill="none" stroke="#fff" strokeWidth="13"/>
   <path d="M1420 335V580 M1450 335V580 M1480 335V580 M1510 335V580 M1540 335V580 M1570 335V580 M1600 335V580 M1630 335V580 M1660 335V580 M1690 335V580 M1720 335V580" stroke="#fff" opacity=".3" strokeWidth="3"/>
   <g opacity={intro}>
    <Player x={560} y={790} shirt={g.shirt} accent={g.accent} number={idx===2?"8":idx===5?"5":idx===1?"27":idx===4?"9":"7"} scale={1.9} pose={local>750?1:0}/>
    <Player x={1060} y={750} shirt={idx%2===0?"#f5f2e9":"#d52d35"} number="4" scale={1.2}/>
    <Player x={1260} y={730} shirt={idx%2===0?"#d52d35":"#f5f2e9"} number="2" scale={1.1}/>
    <g transform={`translate(${ballX} ${ballY}) rotate(${local*2})`}><circle r="24" fill="#fff" stroke="#111" strokeWidth="4"/><path d="M0 -13L12 -4L8 11H-8L-12 -4Z" fill="#111"/></g>
   </g>
   <rect width="1920" height="1080" fill="#fff" opacity={flash*.28}/>
   <g opacity={textIn}>
    <rect x="100" y="80" width="1720" height="245" rx="28" fill="#06111e" opacity=".9"/>
    <text x="160" y="150" fill="#f7d76a" fontSize="36" fontWeight="900" letterSpacing="5">GOAL • {g.minute}</text>
    <text x="160" y="235" fill="#fff" fontSize="76" fontWeight="900">{g.scorer}</text>
    <text x="160" y="285" fill="#b6d3e2" fontSize="27" letterSpacing="5">{g.team}</text>
    <rect x="1450" y="120" width="300" height="135" rx="18" fill="#f7d76a"/>
    <text x="1600" y="207" fill="#111827" textAnchor="middle" fontSize="62" fontWeight="900">{g.score}</text>
    <text x="960" y="950" textAnchor="middle" fill="#fff" fontSize="40" fontWeight="900">{g.line}</text>
   </g>
   <text x="80" y="1030" fill="#fff" opacity=".72" fontSize="25" fontWeight="900" letterSpacing="5">BOLALERR</text>
  </svg>
  <div style={{position:"absolute",top:32,right:42,color:"rgba(255,255,255,.82)",fontSize:22,fontWeight:900,letterSpacing:5}}>BOLALERR</div>
  {f>8700?<div style={{position:"absolute",inset:0,background:"#071827",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column",color:"white",gap:24}}>
   <div style={{fontSize:112,fontWeight:1000,letterSpacing:16}}>BOLALERR</div><div style={{fontSize:36,color:"#f7d76a",letterSpacing:8}}>THE GAME NEVER ENDS</div><div style={{fontSize:26,letterSpacing:5}}>SUBSCRIBE FOR MORE FOOTBALL FUN!</div>
  </div>:null}
 </AbsoluteFill>;
};
