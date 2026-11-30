import {useEffect,useState} from 'react'
import {Nav} from './components/Nav'
import {Brand} from './components/Brand'
import {Hero} from './components/Hero'
import {Icon, type IconName} from './components/Icon'
import {Contact} from './components/Contact'
import {profile,skills,projects,certifications} from './data/portfolio'
import './App.css'
function Skills(){
  const [filter,setFilter]=useState('All')
  const icons:Record<string,IconName>={Guidewire:'layers',Languages:'code',Integration:'network',Tools:'terminal'}
  return <section id="skills" className="wrap block"><h2>Technical skills<span>.</span></h2><div className="filters" aria-label="Filter skills">{['All',...Object.keys(skills)].map(k=><button key={k} aria-pressed={filter===k} onClick={()=>setFilter(k)}>{k}</button>)}</div><div className="skillgrid">{Object.entries(skills).filter(([k])=>filter==='All'||k===filter).flatMap(([group,items])=>items.map(item=><article className="skill card" key={item}><i className="tile"><Icon name={icons[group]}/></i><div><h3>{item}</h3><small>{group}</small></div></article>))}</div></section>
}
function App(){
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target)}
    }),{threshold:0.02})
    document.querySelectorAll('.block').forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[])
  return <><Nav/><main id="main"><Hero/>
  <section id="about" className="wrap block duo about"><div><h2>About me<span>.</span></h2><p>I’m {profile.name}, a {profile.role} at {profile.company} based in {profile.location}.</p><p>{profile.summary}</p><div className="fact"><Icon name="book"/>{profile.degree}</div></div>
  <div className="editor"><div className="editorbar"><div className="lights"><i/><i/><i/></div><span>profile.ts</span><Icon name="code" size={15}/></div><pre><code><b>const</b> developer = {'{'}{'\n'}{Object.entries({name:profile.name,role:profile.role,company:profile.company,location:profile.location}).map(([k,v])=><span key={k}>{'  '}{k}: <em>"{v}"</em>,{'\n'}</span>)}{'}'}</code></pre></div></section>
  <Skills/>
  <section id="experience" className="wrap block">
    <h2>Work experience<span>.</span></h2>
    <div className="timeline">
      <article className="panel">
        <div className="category">{profile.company}</div>
        <h3>{profile.designation}</h3>
        <small><time dateTime={profile.careerStartDate}>{new Date(profile.careerStartDate).toLocaleDateString('en', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</time> – Present</small>
      </article>
    </div>
  </section>
  <section id="projects" className="wrap block"><h2>Enterprise Integration Experience<span>.</span></h2><div className="projectgrid">{projects.map(p=><article className="card proj" key={p.name}><div className="wiring"><Icon name="network" size={31}/></div><h3>{p.name}</h3><small>{p.summary}</small></article>)}</div></section>
  <section id="education" className="wrap block"><h2>Education<span>.</span></h2><article className="panel edu"><i className="tile"><Icon name="book"/></i><div><h3>{profile.degree}</h3><small>{profile.institution || 'Institution pending'}</small></div><strong>CGPA {profile.cgpa}</strong></article></section>
  <section id="certifications" className="wrap block"><h2>Certifications<span>.</span></h2><div className="certgrid">{certifications.map(c=><article className="card skill" key={c}><i className="tile"><Icon name="award"/></i><h3>{c}</h3></article>)}</div></section><Contact/></main>
  <footer><div className="wrap"><Brand/><small>© {new Date().getFullYear()} {profile.name}</small></div></footer></>
}
export default App
