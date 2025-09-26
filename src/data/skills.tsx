import { IconType } from 'react-icons'
import {
  SiFlutter,
  SiDart,
  SiFirebase,
  SiSqlite,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiGitlab,
  SiPostman,
  SiGooglecloud,
  SiAndroidstudio,
  SiStripe,
} from 'react-icons/si'

export type SkillItem = { name: string; icon: IconType }
export type SkillCategory = { title: string; items: SkillItem[] }

export const SKILLS: SkillCategory[] = [
  {
    title: 'Mobile Development',
    items: [
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Dart', icon: SiDart },
    ],
  },
  {
    title: 'State Management',
    items: [
      { name: 'GetX', icon: SiFlutter },
      { name: 'Provider', icon: SiFlutter },
    ],
  },
  {
    title: 'API Integration',
    items: [
      { name: 'REST APIs', icon: SiPostman },
      { name: 'Web Services', icon: SiPostman },
    ],
  },
  {
    title: 'Payments',
    items: [
      { name: 'Stripe', icon: SiStripe },
      { name: 'Flutterwave', icon: SiFlutter },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'Firebase', icon: SiFirebase },
      { name: 'SQLite', icon: SiSqlite },
    ],
  },
  {
    title: 'Web Stack',
    items: [
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'GitLab', icon: SiGitlab },
      { name: 'Postman', icon: SiPostman },
      { name: 'Android Studio', icon: SiAndroidstudio },
      { name: 'GCP', icon: SiGooglecloud },
    ],
  },
]
