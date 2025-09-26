export type Education = {
  degree: string
  institution: string
  period: string
  location?: string
}

export type Profile = {
  name: string
  role: string
  email: string
  phone: string
  location: string
  summary: string
  summaryUrdu?: string
  photo?: string
  education: Education[]
}

export const PROFILE: Profile = {
  name: 'Ahmed Wahab',
  role: 'Full-Stack Flutter Developer',
  email: 'ahmedgaraj6@gmail.com',
  phone: '+92 307 8260484',
  location: 'Islamabad, Pakistan',
  photo: '/profile/profile_photo.jpg',
  summary:
    'As a skilled Full-Stack Flutter Developer with 3 years of hands-on experience, I specialize in building dynamic, scalable, and user-centric mobile and web applications. My expertise lies in crafting innovative solutions to real-world problems, ensuring seamless user experiences and robust functionality. I excel in collaborative environments, bringing strong teamwork and communication skills to every project. With a proven track record of delivering high-quality products within deadlines, I am passionate about driving innovation and contributing to the success of cutting-edge development teams.',
  summaryUrdu:
    'Aik maahir Full-Stack Flutter Developer ke taur par, 3 saal ke tajurbe ke sath, mai scalable aur user-centric applications banata hoon. Real-world masail ke liye innovative solutions par focus karta hoon jismein seamless user experience aur robust functionality shaamil ho.',
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Kohat University of Science and Technology (KUST)',
      period: '07/2020 – 07/2024',
      location: 'Kohat, Pakistan',
    },
  ],
}
