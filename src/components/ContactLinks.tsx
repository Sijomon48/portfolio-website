import { profile } from '../data/portfolio'
import { Icon } from './Icon'

const links = [
  { label: 'LinkedIn', value: profile.linkedin, icon: 'linkedin', external: true },
  { label: 'GitHub', value: profile.github, icon: 'github', external: true },
  { label: 'Email', value: profile.email, icon: 'mail', external: false },
] as const

export function ContactLinks({ iconsOnly = false }: { iconsOnly?: boolean }) {
  return links.filter(link => link.value).map(({ label, value, icon, external }) => (
    <a key={label} href={external ? value : 'mailto:' + value}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      aria-label={iconsOnly ? label : undefined} title={iconsOnly ? label : undefined}>
      {iconsOnly ? <Icon name={icon} /> : label}
    </a>
  ))
}