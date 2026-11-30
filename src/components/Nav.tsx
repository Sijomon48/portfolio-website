import { useEffect, useState } from 'react'
import { sections } from '../data/portfolio'
import { Icon } from './Icon'
import { Brand } from './Brand'
export function Nav() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'))
    function update() {
      const last = nodes.filter(node => node.getBoundingClientRect().top <= 135).at(-1)
      setActive(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 ? 'contact' : last?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return <><a href="#main" className="skip">Skip to content</a><header><div className="navwrap">
    <Brand showIcon onClick={() => setOpen(false)} />
    <button className="menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="menu"/></button>
    <nav id="navigation" className={open ? 'open' : ''} onKeyDown={e => {if(e.key === 'Escape') setOpen(false)}}>
    {sections.map(({ id, label }) => <a href={'#'+id} key={id} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}</nav></div></header>
    {active !== 'home' && <a className="back" href="#home" aria-label="Back to top"><Icon name="top"/></a>}</>
}
