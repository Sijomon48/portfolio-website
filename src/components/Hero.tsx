import {useEffect,useState} from 'react'
import {profile, certifications, experienceYears} from '../data/portfolio'
import {Icon, type IconName} from './Icon'

function Title(){
  const [title,setTitle]=useState(profile.role)
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    let timer: ReturnType<typeof setTimeout>
    let index=0, length=profile.role.length, deleting=true
    function tick(){
      if(media.matches){setTitle(profile.role);return}
      const value=profile.titles[index]
      length+=deleting?-1:1
      setTitle(value.slice(0,length))
      let delay=deleting?28:54
      if(length===0){index=(index+1)%profile.titles.length;deleting=false;delay=160}
      if(!deleting && length===profile.titles[index].length){deleting=true;delay=3500}
      timer=setTimeout(tick,delay)
    }
    timer=setTimeout(tick,4500)
    return ()=>clearTimeout(timer)
  },[])
  return <div className="typed"><span className="sr">{profile.role}</span><span aria-hidden="true">{title}<b>|</b></span></div>
}
function Stat({icon,value,label}:{icon:IconName;value:string;label:string}){
  return <div className="stat"><i className="tile"><Icon name={icon} size={23}/></i><div><strong>{value}</strong><small>{label}</small></div></div>
}
export function Hero(){
  return <section id="home" className="hero"><div className="stars" aria-hidden="true">{Array.from({length:30},(_,i)=><i key={i} style={{left:(i*37.7%100)+'%',top:(i*21.1%100)+'%',animationDelay:(i%5)+'s'}}/>)}</div>
  <div className="wrap heroGrid"><div className="intro"><div className="hello"><span/>HELLO, WORLD!</div><h1>{profile.name}<em>.</em></h1><Title/><p>{profile.intro}</p>
  <div className="metadata"><span><Icon name="case" size={15}/>{profile.company}</span><span><Icon name="pin" size={15}/>{profile.location}</span></div>
  <div className="actions"><a className="button primary" href="/resume.pdf" download="Sijomon_Resume.pdf"><Icon name="download" size={17}/>Download Resume</a><a className="button" href="#contact"><Icon name="mail" size={17}/>Contact Me</a></div></div>
  <div className="art"><div className="orbit"/><img src="/workstation.jpg" alt="Isometric illustration of a developer at a neon-lit workstation" fetchPriority="high"/>{([['Guidewire','layers'],['Gosu','code'],['Java','cup'],['REST API','network']] as const).map(([n,i],k)=><span key={n} className={'badge b'+k}><Icon name={i} size={17}/>{n}</span>)}</div></div>
  <div className="wrap stats">
    <Stat icon="case" value={experienceYears()} label="Years of experience"/>
    <Stat icon="award" value={String(certifications.length)} label="Certifications"/>
  </div></section>
}
