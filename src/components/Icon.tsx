const paths = {
  send: 'm3 10 18-7-6 18-4-7-8-4Zm8 4 10-11',
  linkedin: 'M3 3h18v18H3zM7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4',
  github: 'M9 21v-3c-3 .7-4-1-5-2m11 5v-3c0-.8-.2-1.5-.7-2 3.2-.4 5.7-1.6 5.7-6a4.5 4.5 0 0 0-1.3-3.2c.2-.8.2-2.2-.2-3.2-1.3 0-2.6.7-3.4 1.3a12 12 0 0 0-6.2 0C8.1 4.3 6.8 3.6 5.5 3.6c-.4 1-.4 2.4-.2 3.2A4.5 4.5 0 0 0 4 10c0 4.4 2.5 5.6 5.7 6-.5.5-.7 1.2-.7 2',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
  case: 'M3 8h18v12H3zM8 8V5h8v3M3 12q9 5 18 0',
  award: 'M18 9a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-10 5-2 7 4-2 2 2 1-6m2-1 3 7-4-2',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  terminal: 'm4 6 6 6-6 6m8 0h8',
  menu:'M3 6h18M3 12h18M3 18h18',
  top:'m5 14 7-7 7 7',
  network:'M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4m-6 4v-4h12v4',
  brackets:'M8 4H5v16h3m8-16h3v16h-3',
  book:'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1ZM12 6v14',
  cup:'M4 8h12v5a6 6 0 0 1-12 0Zm12 1h2a3 3 0 0 1 0 6h-2M3 21h15M8 5l2-3m2 3 2-3'
}
export type IconName = keyof typeof paths
export function Icon({name, size = 20}: {name: IconName; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>
}
