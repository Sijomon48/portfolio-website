import { Icon } from './Icon'

export function Brand({ showIcon = false, onClick }: { showIcon?: boolean; onClick?: () => void }) {
  return (
    <a className="brand" href="#home" aria-label="Sijomon S home" onClick={onClick}>
      {showIcon && <i><Icon name="code" /></i>}
      <b><span>&lt;</span>Sijomon<span> /&gt;</span></b>
    </a>
  )
}
