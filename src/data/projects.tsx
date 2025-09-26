export type Project = {
  title: string
  platform: string
  technologies: string[]
  description: string
  highlights?: string[]
  links?: { label: string; url: string }[]
}

export const PROJECTS: Project[] = [
  {
    title: 'Zebra Comics',
    platform: 'Google Play Store',
    technologies: ['Flutter', 'Firebase', 'Flutterwave', 'PIX'],
    description:
      'Dynamic comic app where users can browse and purchase content. Integrated multiple payment gateways and resolved key bugs to improve performance and satisfaction.',
    highlights: ['Payment integrations', 'Bug fixing', 'Store deployment'],
  },
  {
    title: 'Amal App',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'Firebase', 'Notifications'],
    description:
      'Islamic lifestyle app focusing on daily Zikr tracking with admin tools for monitoring and content management. Includes participation tracking and missed-activity alerts.',
  },
  {
    title: 'Kaicure',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'Stripe', 'Firebase'],
    description:
      'Medical assistant app enabling doctors to record health data, generate clinical reports, and share via WhatsApp. Stripe integration for in-app purchases and patient history.',
  },
  {
    title: 'Secure Pulse',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'Firebase', 'WebSocket', 'E2E Encryption', 'AI'],
    description:
      'Secure messaging and file-sharing platform with end-to-end encryption, ChatGPT-based AI assistance, and offline file sharing. Supports group chat and real-time comms.',
  },
  {
    title: 'Amazing Urdu',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'Firebase'],
    description:
      'Poetry app with free and premium content, plus an admin panel for content uploads and subscriptions.',
  },
  {
    title: 'Potolo',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'Firebase', 'Payments'],
    description:
      'All-in-one restaurant and grocery platform with 7 modules including delivery, inventory, and shop manager apps. Resolved 150+ bugs and optimized functionality.',
  },
  {
    title: 'Feel Pro',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'AI', 'Voice Assistant'],
    description:
      'Productivity app that offers AI-powered task suggestions based on user profile, with chatbots and voice assistants. Users can submit progress through text, voice, or images.',
  },
  {
    title: 'Talksy',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'WebSocket', 'Google Translate API'],
    description:
      'Feature-rich messaging app with voice translation, text-to-speech, offline file sharing, group music, voice bot, audio/video calls, and hidden file storage.',
  },
  {
    title: 'KUST Transport Monitor',
    platform: 'Android / iOS',
    technologies: ['Flutter', 'Geolocation', 'Firebase'],
    description:
      'Transport monitoring system with geolocation tracking and digital meters for petrol consumption and driver activity. Admin can assign drivers, view graphs, and export PDF reports.',
  },
]
