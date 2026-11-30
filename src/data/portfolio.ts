export const profile = {
  name: 'Sijomon S',
  role: 'Guidewire Integration Developer',
  titles: ['Guidewire Integration Developer', 'ClaimCenter Integration Developer', 'PolicyCenter Integration Developer'],
  company: 'EY GDS',
  designation: 'Senior Software Engineer',
  careerStartDate: '2024-03-01',
  location: 'Kochi, Kerala, India',
  degree: 'B.Tech in Computer Science and Engineering',
  cgpa: '8.05/10',
  institution: 'APJ Abdul Kalam Technological University, Kerala',
  email: 'sijomons48@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sijomon/',
  github: 'https://github.com/sijomon48',
  intro: 'I build integrations that connect Guidewire insurance platforms with the systems around them.',
  summary: 'My work brings together insurance platforms, APIs, and event-driven messaging. I develop integrations across Guidewire ClaimCenter and PolicyCenter, working with Gosu and Java to connect applications.'
}
export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Integrations' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]
export const skills = {
  Guidewire: ['ClaimCenter', 'PolicyCenter', 'Integration Gateway', 'IDM', 'App Events'],
  Languages: ['Gosu', 'Java'],
  Integration: ['REST', 'SOAP', 'Asynchronous messaging'],
  Tools: ['Git', 'Bitbucket', 'TeamCity', 'Datadog', 'Postman']
}
export const projects = [
  { name: 'Claims Reporting', summary: 'Automated insurance reporting and batch processing.' },
  { name: 'Electronic Payments', summary: 'Payment processing and status synchronization.' },
  { name: 'Vehicle Salvage', summary: 'Third-party salvage service integration.' },
  { name: 'Automotive Repair', summary: 'Damage assessment and repair service integration.' },
  { name: 'Digital Fax', summary: 'Automated fax processing and status tracking.' },
]
export const certifications = ['Guidewire Certified Associate', 'Guidewire Certified Specialist – ClaimCenter', 'Guidewire Certified Specialist – PolicyCenter', 'GH 300 certification']
export function experienceYears(today = new Date()) {
  const start = Date.parse(profile.careerStartDate)
  const currentDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const elapsedDays = Math.max(0, currentDay - start) / 86_400_000
  return (elapsedDays / 365.2425).toFixed(1)
}

export function resumeText() {
  return [profile.name, profile.role, profile.location, profile.email,
    '\nEXPERIENCE', profile.company, experienceYears() + ' years of professional experience', profile.summary,
    '\nTECHNICAL SKILLS', ...Object.entries(skills).map(([group, items]) => group + ': ' + items.join(', ')),
    '\nINTEGRATION PROJECTS', projects.map(p => p.name).join(', '),
    '\nEDUCATION', profile.degree, 'CGPA: ' + profile.cgpa, profile.institution,
    '\nCERTIFICATIONS', ...certifications].filter(Boolean).join('\n')
}
