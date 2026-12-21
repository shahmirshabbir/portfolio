"use client";

import { useState } from "react";
import { ArrowUpRight, ArrowRight, Mail } from "lucide-react";
import TopNav from "../components/TopNav";
import data from "../data/data.json";

const {profile, projects, skills} = data;
const frames = [
  {time:"18:10", label:"Session starts", point:[110,105], note:"Open a session when play begins."},
  {time:"18:24", label:"Play in progress", point:[235,149], note:"Keep one session as the balls change position."},
  {time:"18:42", label:"Pause detected", point:[307,102], note:"Ask staff to review the pause before closing the session."}
];

function TablePreview() {
  const [index, setIndex] = useState(1);
  const frame = frames[index];
  const [x,y] = frame.point;
  return <figure className="monitor">
    <figcaption><strong>IntelliCue</strong><span className="micro">Sample replay · Table 04</span></figcaption>
    <svg viewBox="0 0 440 237" role="img" aria-label={"Illustrated snooker table at " + frame.time + ", " + frame.label}>
      <rect x="6" y="7" width="428" height="223" rx="13" fill="#354152"/>
      <rect x="16" y="17" width="408" height="203" rx="6" fill="#195749" stroke="#609d89" strokeWidth="3"/>
      <path d="M97 17V220 M97 82a36 36 0 0 0 0 72" fill="none" stroke="#ffffff66"/>
      {[16,220,424].map(cx=>[17,220].map(cy=><circle key={cx+"-"+cy} cx={cx} cy={cy} r="8" fill="#09111b"/>))}
      {[[97,82,"#58bf74"],[97,118,"#af7350"],[97,154,"#ffd968"],[220,118,"#4d87ff"],[305,118,"#fa98bf"],[388,118,"#081119"]].map(([a,b,color])=><circle key={color} cx={a} cy={b} r="5" fill={color}/>)}
      {Array.from({length:15},(_,i)=>{
        const col=Math.floor((Math.sqrt(8*i+1)-1)/2);
        const row=i-col*(col+1)/2;
        const moved=index>0 && i<6;
        return <circle key={i} cx={moved?150+i*35+8*index:318+10*col} cy={moved?60+(i*83)%129:118+11*row-5.5*col} r="5" fill="#ff514a"/>;
      })}
      <circle cx={x} cy={y} r="5.4" fill="white"/>
      <g transform={"translate("+x+" "+y+")"} fill="none" stroke="#bbdcff" strokeWidth="2">
        <path d="M-14 -6V-14H-6 M6 -14H14V-6 M14 6V14H6 M-6 14H-14V6"/>
      </g>
    </svg>
    <div className="frames">{frames.map((f,i)=><button key={f.time} aria-pressed={index===i} onClick={()=>setIndex(i)}>{f.time}</button>)}</div>
    <div className="readout" aria-live="polite"><strong>{frame.label}</strong><p>{frame.note}</p></div>
  </figure>;
}

export default function Portfolio() {
  return <>
    <TopNav/>
    <main className="folio wrap">
      <header id="top" className="intro">
        <div>
          <p className="micro ink">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.tagline}</p>
          <p className="summary">My work helps restaurants take orders, clubs track table usage and shoppers find products from a photo.</p>
          <div className="actions"><a className="primary" href="#work">Explore work <ArrowRight size={17}/></a><a href="#contact">Discuss a project ↗</a></div>
        </div>
        <TablePreview/>
      </header>
      <section id="work">
        <p className="micro ink">01 / Projects</p>
        <h2>Selected work</h2>
        {projects.map(p=><article key={p.slug}>
          <div><p className="micro">{p.status}</p><h3><a href={"/projects/"+p.slug}>{p.title} <ArrowUpRight size={19}/></a></h3></div>
          <div><p>{p.desc}</p><p className="stack">{p.tech.join(" · ")}</p></div>
          <div className="links">{p.demo && <a className="ink" href={p.demo}>Try demo ↗</a>}{p.github && <a href={p.github}>GitHub ↗</a>}<a href={"/projects/"+p.slug} aria-label={"Details for "+p.title}>Details →</a></div>
        </article>)}
      </section>
      <section id="services" className="split">
        <div id="case-studies"><p className="micro ink">02 / Services</p><h2>What can I build for you?</h2></div>
        <div>{[["Automate orders and customer requests","yavar"],["Analyze video from existing cameras","snooker-auto-analysis"],["Add product search to your store","semantic-image-search"],["Build or extend a Python API",null]].map(([label,slug])=><a key={label} className="service" href={slug?"/projects/"+slug:"mailto:"+profile.email+"?subject=Python%20API%20project"}>{label}<ArrowUpRight size={19}/></a>)}</div>
      </section>
      <section id="about" className="split">
        <div id="experience"><p className="micro ink">03 / Background</p><h2>Engineering practice</h2><p>{profile.bio}</p>
          <div className="actions" id="resume"><a href={profile.resume_url}>Résumé (PDF) ↗</a><a href={profile.github}>GitHub ↗</a></div>
        </div>
        <div id="skills">{skills.map(s=><div key={s.group} className="skill"><strong>{s.group}</strong><p>{s.tags.join(" · ")}</p></div>)}</div>
      </section>
      <section id="contact">
        <p className="micro ink">04 / Contact</p><h2>What are you working on?</h2>
        <p>Tell me about your current workflow and the part you want to improve.</p>
        <div className="actions"><a className="primary" href={"mailto:"+profile.email}><Mail size={16}/>{profile.email}</a><a href={profile.linkedin}>LinkedIn ↗</a></div>
      </section>
    </main>
  </>;
}
