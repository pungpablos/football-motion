import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame} from 'remotion';

const events = [
  {minute:"02'", scorer:"KYLIAN MBAPPÉ", team:"REAL MADRID", score:"0 — 1", shirt:"#f5f2e9", accent:"#d9b86c", number:"10", assist:"ASSIST: YAN DIOMANDE", joke:"BARU DUA MENIT. ARSENAL BELUM SELESAI PEMANASAN!"},
  {minute:"04'", scorer:"YAN DIOMANDE", team:"REAL MADRID", score:"0 — 2", shirt:"#f5f2e9", accent:"#d9b86c", number:"27", assist:"ASSIST: EDUARDO CAMAVINGA", joke:"EMPAT MENIT, DUA GOL. INI LAGA ATAU SPEEDRUN?"},
  {minute:"13'", scorer:"MARTIN ØDEGAARD", team:"ARSENAL", score:"1 — 2", shirt:"#d52d35", accent:"#fff", number:"8", assist:"ASSIST: MYLES LEWIS-SKELLY", joke:"KAPTEN MEMBANGUNKAN EMIRATES!"},
  {minute:"19'", scorer:"KYLIAN MBAPPÉ", team:"REAL MADRID", score:"1 — 3", shirt:"#f5f2e9", accent:"#d9b86c", number:"10", assist:"ASSIST: FEDERICO VALVERDE", joke:"ADA YANG CEK TOMBOL SPRINT MBAPPÉ?"},
  {minute:"38'", scorer:"VIKTOR GYÖKERES", team:"ARSENAL", score:"2 — 3", shirt:"#d52d35", accent:"#fff", number:"9", assist:"ASSIST: DECLAN RICE", joke:"GOONERS, JANGAN MATIKAN TV DULU!"},
  {minute:"45+3'", scorer:"JUDE BELLINGHAM", team:"REAL MADRID", score:"2 — 4", shirt:"#f5f2e9", accent:"#d9b86c", number:"5", assist:"ASSIST: DEAN HUIJSEN", joke:"BABAK PERTAMA SAJA SUDAH BIKIN PR!"},
];

const clamp = {extrapolateLeft:"clamp", extrapolateRight:"clamp"};
const Player = ({x,y,shirt,accent,number,scale=1,celebrate=false,flip=false,look="generic"}) => (
  // Distinctive stylized silhouettes: hair, beard and face shape help viewers identify each player.
  <g transform={`translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})`}>
    <ellipse cx="0" cy="66" rx="31" ry="8" fill="#001b12" opacity=".32"/>
    <path d="M-17 18 L-22 57 L-7 59 L0 31 L8 59 L23 57 L16 18Z" fill="#182033"/>
    <path d="M-22 57 L-30 75 L-8 75 L-5 59 M8 59 L10 75 L31 75 L22 57" fill="#101827"/>
    <path d="M-29 75 L-7 75 M10 75 L31 75" stroke="#fff" strokeWidth="6" strokeLinecap="round"/>
    <path d="M-24 -17 Q0 -30 24 -17 L29 22 Q0 34 -29 22Z" fill={shirt} stroke={accent} strokeWidth="3"/>
    <path d="M-8 -24 L0 -11 L8 -24" fill="none" stroke={accent} strokeWidth="4"/>
    <text x="0" y="10" textAnchor="middle" fontSize="18" fontWeight="900" fill={shirt==="#d52d35"?"#fff":"#202020"}>{number}</text>
    <path d={celebrate?"M-23 -12 L-47 -48 M23 -12 L47 -48":"M-23 -12 L-39 15 M23 -12 L39 15"} stroke="#bd8867" strokeWidth="10" strokeLinecap="round"/>
    <ellipse cx="0" cy="-39" rx={look==="odegaard"?24:25} ry={look==="gyokeres"?29:27} fill={look==="odegaard"?"#e6b98e":look==="mbappe"?"#985f46":look==="bellingham"?"#9a634c":"#bd8565"}/>
    {look==="mbappe"?<path d="M-24 -47 Q-22 -70 0 -69 Q23 -68 24 -47 L18 -51 L12 -60 L4 -53 L-5 -61 L-14 -52Z" fill="#171717"/>:null}
    {look==="diomande"?<path d="M-25 -45 Q-22 -72 0 -69 Q24 -67 25 -44 L15 -53 L6 -58 L-3 -52 L-15 -55Z" fill="#151515"/>:null}
    {look==="odegaard"?<path d="M-25 -45 Q-19 -75 5 -72 Q27 -67 24 -42 Q12 -56 1 -57 Q-12 -55 -25 -45Z" fill="#d5ad70"/>:null}
    {look==="gyokeres"?<g><path d="M-25 -44 Q-22 -72 5 -70 Q28 -63 24 -40 L12 -53 L-5 -55Z" fill="#35241d"/><path d="M-19 -29 Q0 -17 19 -29 L17 -18 Q0 -7 -17 -18Z" fill="#35241d"/></g>:null}
    {look==="bellingham"?<path d="M-26 -44 Q-28 -68 -10 -72 Q-2 -80 8 -70 Q27 -70 26 -44 L18 -51 L12 -57 L5 -51 L-2 -59 L-10 -52 L-18 -57Z" fill="#171412"/>:null}
    {look==="generic"?<path d="M-24 -44 Q-20 -75 7 -70 Q28 -66 25 -43 Q8 -57 -5 -54 Q-14 -49 -24 -44Z" fill="#241b18"/>:null}
    <ellipse cx="-9" cy="-39" rx="3.3" ry="4" fill="#171717"/><ellipse cx="9" cy="-39" rx="3.3" ry="4" fill="#171717"/>
    {look==="gyokeres"?<path d="M-13 -34 Q0 -29 13 -34" stroke="#35241d" strokeWidth="5" fill="none" strokeLinecap="round"/>:null}
    {look==="odegaard"?<path d="M-15 -47 L-3 -45 M4 -45 L16 -47" stroke="#8d5d3d" strokeWidth="2.5" fill="none"/>:null}
    <path d={celebrate?"M-9 -25 Q0 -13 10 -25":"M-7 -26 Q0 -21 8 -26"} stroke="#6c352d" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
  </g>
);

const Crowd = () => <g opacity=".65">{Array.from({length:150},(_,i)=><circle key={i} cx={(i*127)%1920} cy={255+(i*43)%235} r={2+(i%3)} fill={i%4===0?"#f7d76a":"#dcecf5"}/>)}</g>;

export const FootballScene = () => {
  const f=useCurrentFrame(), fps=30, introFrames=300, segment=1400;
  const idx=Math.min(5,Math.max(0,Math.floor(Math.max(0,f-introFrames)/segment)));
  const local=f<introFrames?f:((f-introFrames)%segment);
  const event=events[idx];
  const isIntro=f<introFrames;
  const isOutro=f>=introFrames+6*segment;
  const pop=spring({frame:local,fps,config:{damping:13,stiffness:100}});
  const goalFlash=interpolate(local,[520,540,580,640],[0,.9,0,0],clamp);
  const runIn=interpolate(local,[0,180,420,560,1399],[0,1,1,0,0],clamp);
  const celebration=interpolate(local,[500,570,650,1399],[0,1,1,1],clamp);
  const runnerX=interpolate(local,[0,180,420,560,1399],[350,520,760,760,760],clamp);
  const runnerY=interpolate(local,[0,180,420,560,1399],[0,-24,0,0,0],clamp)+Math.sin(local/5)*5*runIn;
  const defenderX=interpolate(local,[0,350,560,1399],[1160,1040,1010,1010],clamp);
  const defenderTilt=interpolate(local,[0,390,500,1399],[0,-.08,.28,.28],clamp);
  const ballX=interpolate(local,[0,180,350,500,560,1399],[260,470,820,1220,1510,1510],clamp);
  const ballY=interpolate(local,[0,180,350,500,560,1399],[755,730,660,510,420,420],clamp);
  const ballScale=interpolate(local,[0,350,560,1399],[1,1.12,.85,.85],clamp);
  const card=interpolate(local,[610,670,1399],[0,1,1],clamp);
  const title=interpolate(f,[0,35,260],[0,1,1],clamp);
  const showScore=!isIntro&&!isOutro;
  return <AbsoluteFill style={{background:"#071827",fontFamily:"Arial, sans-serif",overflow:"hidden"}}>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <defs>
        <linearGradient id="stadium" x2="0" y2="1"><stop stopColor="#183b58"/><stop offset="1" stopColor="#071827"/></linearGradient>
        <pattern id="grass" width="240" height="160" patternUnits="userSpaceOnUse"><rect width="240" height="160" fill="#126a43"/><rect width="120" height="160" fill="#16794d"/></pattern>
        <filter id="glow"><feGaussianBlur stdDeviation="18"/></filter>
      </defs>
      <rect width="1920" height="1080" fill="url(#stadium)"/>
      <g opacity=".24" fill="#d9f4ff"><path d="M0 220H1920V260H0Z"/><path d="M80 0L160 0L0 340H0Z"/><path d="M1760 0H1840L1920 340H1840Z"/></g>
      <Crowd/>
      <rect y="545" width="1920" height="535" fill="url(#grass)"/>
      <path d="M0 610H1920 M960 610V1080 M810 850a150 100 0 1 0 300 0a150 100 0 1 0 -300 0 M0 750H250V1080 M1920 750H1670V1080" stroke="#e8fff1" strokeWidth="5" opacity=".55" fill="none"/>
      <rect x="1390" y="335" width="350" height="245" fill="none" stroke="#fff" strokeWidth="13"/>
      {Array.from({length:11},(_,i)=><path key={i} d={`M${1420+i*30} 335V580`} stroke="#fff" opacity=".3" strokeWidth="3"/>)}
      {isIntro? <g opacity={title}>
        <text x="960" y="390" textAnchor="middle" fill="#f7d76a" fontSize="45" fontWeight="900" letterSpacing="12">CHAMPIONS LEAGUE NIGHT</text>
        <text x="960" y="540" textAnchor="middle" fill="#fff" fontSize="118" fontWeight="1000">ARSENAL</text>
        <text x="960" y="650" textAnchor="middle" fill="#f7d76a" fontSize="62" fontWeight="900">VS</text>
        <text x="960" y="780" textAnchor="middle" fill="#fff" fontSize="118" fontWeight="1000">REAL MADRID</text>
        <text x="960" y="900" textAnchor="middle" fill="#d8e7ef" fontSize="32" letterSpacing="8">6 GOALS • 1 WILD FIRST HALF</text>
      </g>:null}
      {!isIntro&&!isOutro?<g>
        <g transform={`translate(${runnerX-560} ${runnerY})`}>
          <Player x={560} y={790} shirt={event.shirt} accent={event.accent} number={event.number} scale={1.9} celebrate={celebration>.55} look={idx===0||idx===3?"mbappe":idx===1?"diomande":idx===2?"odegaard":idx===4?"gyokeres":"bellingham"}/>
        </g>
        <g transform={`translate(${defenderX} 750) rotate(${defenderTilt*35})`}>
          <Player x={0} y={0} shirt={idx%2===0?"#d52d35":"#f5f2e9"} number="4" scale={1.2}/>
        </g>
        <g transform={`translate(${1260+Math.sin(local/12)*18} ${730+Math.cos(local/10)*8}) rotate(${Math.sin(local/9)*12})`}>
          <Player x={0} y={0} shirt={idx%2===0?"#f5f2e9":"#d52d35"} number="2" scale={1.1}/>
        </g>
        <g transform={`translate(${ballX} ${ballY}) rotate(${local*8}) scale(${ballScale})`}>
          <ellipse cx="-38" cy="10" rx="48" ry="9" fill="#fff" opacity=".24"/>
          <circle r="24" fill="#fff" stroke="#111" strokeWidth="4"/>
          <path d="M0 -13L12 -4L8 11H-8L-12 -4Z" fill="#111"/>
        </g>
        <g opacity={interpolate(local,[520,560,720,850],[0,1,1,0],clamp)}>
          {Array.from({length:22},(_,i)=><circle key={i} cx={760+Math.sin(i*2.4)*180} cy={610+Math.cos(i*1.7)*130+((local-560)*.3)} r={5+i%4} fill={i%2?"#f7d76a":"#fff"}/>)}
        </g>
        <circle cx="960" cy="520" r="240" fill="#fff" opacity={goalFlash*.28} filter="url(#glow)"/>
        <g opacity={card} transform={`translate(0 ${(1-pop)*45})`}>
          <rect x="100" y="75" width="1720" height="275" rx="30" fill="#06111e" opacity=".94"/>
          <text x="160" y="145" fill="#f7d76a" fontSize="36" fontWeight="900" letterSpacing="5">GOAL • {event.minute}</text>
          <text x="160" y="235" fill="#fff" fontSize="76" fontWeight="900">{event.scorer}</text>
          <text x="160" y="295" fill="#b6d3e2" fontSize="25" letterSpacing="5">{event.team}  /  {event.assist}</text>
          <rect x="1450" y="120" width="300" height="135" rx="18" fill="#f7d76a"/>
          <text x="1600" y="207" fill="#111827" textAnchor="middle" fontSize="62" fontWeight="900">{event.score}</text>
          <rect x="180" y="900" width="1560" height="85" rx="18" fill="#06111e" opacity=".92"/>
          <text x="960" y="955" textAnchor="middle" fill="#fff" fontSize="34" fontWeight="900">{event.joke}</text>
        </g>
        <g transform="translate(70 70)"><rect width="270" height="72" rx="14" fill="#06111e" opacity=".9"/><text x="135" y="48" textAnchor="middle" fill="#f7d76a" fontSize="30" fontWeight="900">BOLALERR</text></g>
        <g transform="translate(1450 890)"><rect width="390" height="105" rx="18" fill="#06111e" opacity=".88"/><text x="195" y="43" textAnchor="middle" fill="#fff" fontSize="23" fontWeight="800">ARSENAL  2 — 4  REAL</text><text x="195" y="78" textAnchor="middle" fill="#f7d76a" fontSize="18" fontWeight="800">HALF-TIME • 45+3'</text></g>
      </g>:null}
      {isOutro?<g>
        <text x="960" y="390" textAnchor="middle" fill="#fff" fontSize="140" fontWeight="1000" letterSpacing="14">BOLALERR</text>
        <text x="960" y="520" textAnchor="middle" fill="#f7d76a" fontSize="64" fontWeight="900">ARSENAL 2 — 4 REAL MADRID</text>
        <text x="960" y="650" textAnchor="middle" fill="#fff" fontSize="38">ENAM GOL. BABAK PERTAMA YANG GILA!</text>
        <text x="960" y="790" textAnchor="middle" fill="#b6d3e2" fontSize="32" letterSpacing="8">SUBSCRIBE • LIKE • KOMEN</text>
      </g>:null}
    </svg>
  </AbsoluteFill>;
};
