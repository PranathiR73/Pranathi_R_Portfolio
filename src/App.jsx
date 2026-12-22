import {links,skills,projects,jobs,certs} from './data'
import {Navbar,Section,Ext,Tags,Socials,ProjectCard} from './components'
export default function App(){
 return <><a className="skip" href="#main">Skip to content</a><Navbar/>
 <main id="main">
 <div className="hero" id="top"><div>
  <h1>Pranathi R</h1><p className="role">Python Backend Developer | AI &amp; Machine Learning Enthusiast</p>
  <p>I build intelligent applications and practical software with Python, REST APIs and machine learning. Based in Mysore, India.</p>
  <div className="actions"><a className="btn" href="#projects">View Projects</a><a className="btn ghost" href={links.resume} download>Download Resume</a></div><Socials/></div>
  <pre className="code" aria-label="Python summary of Pranathi's focus"><code>{`class Developer:
    name = "Pranathi R"
    backend = ["Django", "FastAPI"]
    data = ["MySQL", "SQLite"]
    ai = ["NLP", "RAG", "LangChain"]

    def build(self):
        return "useful software"`}</code></pre></div>
 <Section id="About" title="About me"><div className="prose">
  <p>I am an Information Science and Engineering undergraduate at Maharaja Institute of Technology, Mysore, graduating in 2027, with internship experience in Generative AI and Machine Learning.</p>
  <p>My work centres on Python backend development, REST APIs, SQL, NLP and AI. I want to grow as a backend developer who can put machine learning and language models to use in real applications.</p></div></Section>
 <Section id="Skills" title="Technical skills"><div className="grid">{Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><Tags items={v}/></div>)}</div></Section>
 <Section id="Projects"><div className="projects">{projects.map(p=><ProjectCard key={p.title} p={p}/>)}</div></Section>
 <Section id="Experience"><ol className="timeline">{jobs.map(j=><li key={j.org}><h3>{j.role}</h3><p className="meta">{j.org}, {j.when}</p><ul className="points">{j.points.map(x=><li key={x}>{x}</li>)}</ul></li>)}</ol></Section>
 <Section id="Education"><div className="card"><h3>B.E. Information Science and Engineering</h3><p>Maharaja Institute of Technology, Mysore</p><p className="meta">Graduating 2027. CGPA 8.19</p></div></Section>
 <Section id="Certifications"><div className="grid">{certs.map(([t,o])=><div className="card" key={t}><h3>{t}</h3><p className="meta">{o}</p></div>)}</div></Section>
 <Section id="Contact" title="Get in touch"><p>Email me about internships, entry-level roles or projects.</p>
  <div className="actions"><a className="btn" href={'mailto:'+links.email}>{links.email}</a><Ext className="btn ghost" href={links.github}>GitHub</Ext><Ext className="btn ghost" href={links.linkedin}>LinkedIn</Ext></div></Section>
 </main>
 <footer><p>© {new Date().getFullYear()} Pranathi R</p><Socials/></footer></>}
