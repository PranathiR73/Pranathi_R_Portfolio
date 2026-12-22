import {useState,useEffect} from 'react'
import {nav,links} from './data'
export const Section=({id,title,children})=><section id={id.toLowerCase()} className="section" aria-labelledby={id+'-h'}><h2 id={id+'-h'}>{title||id}</h2>{children}</section>
export const Ext=({href,children,...p})=><a href={href} target="_blank" rel="noopener noreferrer" {...p}>{children}</a>
export const Tags=({items})=><ul className="tags">{items.map(t=><li key={t}>{t}</li>)}</ul>
export const Socials=()=><div className="socials"><Ext href={links.github}>GitHub</Ext><Ext href={links.linkedin}>LinkedIn</Ext><a href={'mailto:'+links.email}>Email</a></div>
export function Navbar(){
 const [open,set]=useState(false)
 useEffect(()=>{const k=e=>e.key==='Escape'&&set(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[])
 return <header className="bar"><a href="#top" className="logo" onClick={()=>set(false)}>Pranathi R</a>
 <button className="menu" aria-expanded={open} aria-controls="nav" onClick={()=>set(!open)}>{open?'Close':'Menu'}</button>
 <nav id="nav" className={open?'open':''} aria-label="Main">{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>set(false)}>{n}</a>)}</nav></header>}
const flow=['Profile text, MBTI, demographics','TF-IDF and cosine similarity','Feedback-based ranking','Top 5 matches']
export function ProjectCard({p}){
 return <article className={'card project'+(p.featured?' featured':'')}>
 <div className="art" role="img" aria-label={'Illustration of '+p.title}>{p.featured?<ol>{flow.map(f=><li key={f}>{f}</li>)}</ol>:p.art.map(a=><span key={a}>{a}</span>)}</div>
 <div className="body"><h3>{p.title}</h3><p>{p.text}</p><ul className="points">{p.points.map(x=><li key={x}>{x}</li>)}</ul><Tags items={p.tech}/>
 <Ext className="btn ghost" href={p.repo} aria-label={p.title+' source on GitHub'}>View code on GitHub</Ext></div></article>}
