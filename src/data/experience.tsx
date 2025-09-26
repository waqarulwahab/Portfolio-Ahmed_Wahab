export type ExperienceItem = {
  company: string
  location: string
  role: string
  period: string
  bullets: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Logic Craft Technologies',
    location: 'Kohat, Pakistan | On-site',
    role: 'Flutter Developer (Internship → Full-Time)',
    period: 'June 2021 – Present',
    bullets: [
      'Transitioned from internship to full-time by demonstrating strong technical skills and work ethic.',
      'Contributed to multiple mobile and web applications using Flutter and Firebase.',
      'Collaborated with cross-functional teams to design, implement, and deploy scalable solutions.',
      'Hands-on experience in backend integration, API development, and database management.',
      'Improved UX via rigorous testing, code reviews, and optimization across apps.',
    ],
  },
]
