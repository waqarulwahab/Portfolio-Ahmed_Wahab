import { motion } from 'framer-motion'
import { PROFILE } from '../data/profile'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
    {/* Hero Section */}
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-20 md:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left: Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block rounded-full bg-primary-500/10 px-4 py-2 text-sm font-medium text-primary-300 ring-1 ring-primary-500/20">
                🚀 Available for New Projects
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-4xl font-bold tracking-tight text-white lg:text-6xl"
            >
              <span className="bg-gradient-to-r from-white via-white to-neutral-300 bg-clip-text text-transparent">
                Hey, I'm {PROFILE.name.split(' ')[0]}
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 text-xl font-semibold text-primary-400 lg:text-2xl"
            >
              {PROFILE.role}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-lg leading-8 text-neutral-300"
            >
              I craft exceptional digital experiences with clean code, stunning UI/UX, and cutting-edge technology. 
              Specializing in Flutter, React, and modern web solutions that drive results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center rounded-lg bg-primary-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-lg border border-neutral-600 px-6 py-3 text-base font-semibold text-white hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
              >
                Let's Talk
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 grid grid-cols-3 gap-8 border-t border-neutral-800 pt-10"
            >
              <div>
                <div className="text-2xl font-bold text-white">3+</div>
                <div className="mt-1 text-sm text-neutral-400">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">50+</div>
                <div className="mt-1 text-sm text-neutral-400">Projects Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="mt-1 text-sm text-neutral-400">Client Satisfaction</div>
              </div>
            </motion.div>
          </div>

          {/* Right: Large Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:mx-auto"
          >
            <div className="relative">
              {/* Gradient Background */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500/20 to-cyan-500/20 blur-2xl"></div>
              
              {/* Profile Image */}
              <div className="relative">
                <img
                  src={PROFILE.photo}
                  alt={PROFILE.name}
                  className="mx-auto h-80 w-80 rounded-2xl object-cover shadow-2xl ring-1 ring-white/10 lg:h-96 lg:w-96"
                />
                
                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -right-4 rounded-lg bg-primary-500 p-4 shadow-lg">
                  <div className="text-sm font-semibold text-white">Available</div>
                  <div className="text-xs text-primary-100">for hire</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* About Section */}
    <section id="about" className="border-t border-neutral-800 bg-neutral-900/30 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-white lg:text-4xl">About Me</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-300">
              {PROFILE.summary}
            </p>
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📍</span>
                <span className="text-neutral-300">{PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎓</span>
                <span className="text-neutral-300">Computer Science Graduate</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-2xl">💼</span>
                <span className="text-neutral-300">3+ Years Professional Experience</span>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-white">Core Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                'Flutter Development',
                'React & Next.js',
                'TypeScript',
                'Firebase',
                'REST APIs',
                'UI/UX Design',
                'Mobile Apps',
                'Web Applications'
              ].map((skill) => (
                <div key={skill} className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-primary-500"></div>
                  <span className="text-sm text-neutral-300">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Skills Marquee */}
    <section className="py-16 overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white lg:text-4xl">Tech Stack & Skills</h2>
        <p className="mt-4 text-lg text-neutral-400">Technologies I work with daily</p>
      </div>
      
      <div className="relative">
        <div 
          className="flex gap-8 whitespace-nowrap"
          style={{
            animation: 'marquee 30s linear infinite'
          }}
        >
          {[
            '🚀 Flutter', '⚛️ React', '📱 TypeScript', '🔥 Firebase', 
            '🌐 Next.js', '💾 MongoDB', '🎨 Tailwind CSS', '⚡ Node.js',
            '📊 REST APIs', '🔐 Authentication', '☁️ Cloud Deploy', '🎯 UI/UX Design',
            '🚀 Flutter', '⚛️ React', '📱 TypeScript', '🔥 Firebase'
          ].map((skill, index) => (
            <div
              key={index}
              className="inline-flex items-center gap-3 rounded-2xl border border-neutral-700 bg-neutral-800/50 px-6 py-4 text-white backdrop-blur transform hover:scale-110 transition-all duration-300 hover:border-primary-500/50 hover:bg-primary-500/10"
              style={{
                animation: `floatSkill ${3 + (index % 3)}s ease-in-out infinite`,
                animationDelay: `${index * 0.2}s`
              }}
            >
              <span className="text-lg font-semibold">{skill}</span>
            </div>
          ))}
        </div>
      </div>

      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          @keyframes floatSkill {
            0%, 100% { transform: translateY(0px) rotateY(0deg); }
            50% { transform: translateY(-10px) rotateY(5deg); }
          }
        `}
      </style>
    </section>

    {/* Experience Section */}
    <section className="border-t border-neutral-800 bg-neutral-900/30 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">Professional Experience</h2>
          <p className="mt-4 text-lg text-neutral-400">My journey in software development</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-300"></div>
          
          <div className="space-y-12">
            {[
              {
                title: "Senior Flutter Developer",
                company: "TechSolutions Inc.",
                period: "2022 - Present",
                points: [
                  "Led development of 3 cross-platform mobile applications serving 100K+ users",
                  "Implemented real-time chat features using Firebase and WebRTC technologies",
                  "Reduced app loading time by 40% through optimization and caching strategies",
                  "Mentored junior developers and established coding best practices"
                ]
              },
              {
                title: "Full-Stack Developer",
                company: "Digital Innovations",
                period: "2021 - 2022",
                points: [
                  "Built responsive web applications using React, Node.js, and MongoDB",
                  "Developed RESTful APIs serving mobile and web applications",
                  "Integrated payment systems including Stripe and PayPal",
                  "Collaborated with UI/UX designers to implement pixel-perfect designs"
                ]
              },
              {
                title: "Mobile App Developer",
                company: "StartupHub",
                period: "2020 - 2021",
                points: [
                  "Created MVP mobile applications for 5+ startup clients",
                  "Worked directly with founders to translate ideas into functional products",
                  "Implemented push notifications and analytics tracking",
                  "Delivered projects on time and within budget constraints"
                ]
              }
            ].map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 top-6 h-4 w-4 rounded-full bg-primary-500 ring-4 ring-primary-500/20"></div>
                
                <div className="rounded-2xl border border-neutral-700 bg-neutral-800/30 p-8 backdrop-blur">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                    <span className="text-sm font-medium text-primary-300 bg-primary-500/10 px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                  
                  <p className="text-neutral-300 mb-4 font-medium">{exp.company}</p>
                  
                  <ul className="space-y-3">
                    {exp.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-3 text-neutral-400">
                        <span className="text-primary-400 mt-1">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials Section */}
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">What Clients Say</h2>
          <p className="mt-4 text-lg text-neutral-400">Feedback from satisfied clients and collaborators</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {[
            {
              name: "Sarah Johnson",
              role: "Product Manager at TechCorp",
              content: "Ahmed delivered an exceptional Flutter app that exceeded our expectations. His attention to detail and technical expertise are outstanding.",
              rating: 5
            },
            {
              name: "Michael Chen",
              role: "Startup Founder",
              content: "Working with Ahmed was a game-changer for our startup. He built our MVP quickly and efficiently, allowing us to launch ahead of schedule.",
              rating: 5
            },
            {
              name: "Lisa Rodriguez",
              role: "Design Director",
              content: "Ahmed's ability to translate design concepts into beautiful, functional applications is remarkable. Highly recommended!",
              rating: 5
            }
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="rounded-2xl border border-neutral-700 bg-neutral-800/30 p-8 backdrop-blur"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-neutral-300 mb-6 italic">"{testimonial.content}"</p>
              <div>
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-neutral-400">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats Section */}
    <section className="border-t border-neutral-800 bg-neutral-900/30 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 md:grid-cols-4">
          {[
            { number: "50+", label: "Projects Completed", icon: "🚀" },
            { number: "100%", label: "Client Satisfaction", icon: "😊" },
            { number: "3+", label: "Years Experience", icon: "⏰" },
            { number: "24/7", label: "Support Available", icon: "💪" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-neutral-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Services Section */}
    <section id="services" className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">Services I Offer</h2>
          <p className="mt-4 text-lg text-neutral-400">
            Comprehensive development solutions to bring your ideas to life
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="group relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-primary-500/50 hover:bg-neutral-900/80">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Mobile App Development</h3>
            <p className="mt-3 text-neutral-400">
              Native-quality Flutter apps for iOS and Android with beautiful UI, smooth animations, and offline capabilities.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li>• Cross-platform development</li>
              <li>• Custom UI components</li>
              <li>• App store deployment</li>
            </ul>
          </div>

          <div className="group relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-primary-500/50 hover:bg-neutral-900/80">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
              <span className="text-2xl">🌐</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Web Applications</h3>
            <p className="mt-3 text-neutral-400">
              Modern React web apps with TypeScript, responsive design, and optimal performance for all devices.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li>• React & Next.js</li>
              <li>• Responsive design</li>
              <li>• SEO optimization</li>
            </ul>
          </div>

          <div className="group relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-primary-500/50 hover:bg-neutral-900/80">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="text-xl font-semibold text-white">UI/UX Design</h3>
            <p className="mt-3 text-neutral-400">
              User-centered design with modern aesthetics, smooth animations, and intuitive user experiences.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li>• Design systems</li>
              <li>• Prototyping</li>
              <li>• User research</li>
            </ul>
          </div>

          <div className="group relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-primary-500/50 hover:bg-neutral-900/80">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold text-white">API Development</h3>
            <p className="mt-3 text-neutral-400">
              Scalable REST APIs and backend solutions with secure authentication and real-time features.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li>• REST API design</li>
              <li>• Database optimization</li>
              <li>• Authentication systems</li>
            </ul>
          </div>

          <div className="group relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-primary-500/50 hover:bg-neutral-900/80">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
              <span className="text-2xl">🚀</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Deployment & DevOps</h3>
            <p className="mt-3 text-neutral-400">
              Complete deployment pipeline with CI/CD, hosting setup, and ongoing maintenance support.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li>• Cloud deployment</li>
              <li>• CI/CD pipelines</li>
              <li>• Performance monitoring</li>
            </ul>
          </div>

          <div className="group relative rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8 transition-all hover:border-primary-500/50 hover:bg-neutral-900/80">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10 text-primary-500">
              <span className="text-2xl">💡</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Consulting</h3>
            <p className="mt-3 text-neutral-400">
              Technical consultation, code reviews, and architecture guidance to elevate your development process.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-500">
              <li>• Code reviews</li>
              <li>• Architecture planning</li>
              <li>• Performance optimization</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    {/* Work Process */}
    <section className="border-t border-neutral-800 bg-neutral-900/30 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">How I Work</h2>
          <p className="mt-4 text-lg text-neutral-400">
            A proven process that ensures successful project delivery
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Discovery',
              description: 'Understanding your goals, requirements, and target audience through detailed consultation.'
            },
            {
              step: '02',
              title: 'Planning',
              description: 'Creating detailed project roadmap, wireframes, and technical architecture.'
            },
            {
              step: '03',
              title: 'Development',
              description: 'Iterative development with regular updates and feedback integration.'
            },
            {
              step: '04',
              title: 'Delivery',
              description: 'Testing, deployment, and ongoing support to ensure project success.'
            }
          ].map((process, index) => (
            <div key={index} className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-500/10 text-2xl font-bold text-primary-500">
                {process.step}
              </div>
              <h3 className="text-lg font-semibold text-white">{process.title}</h3>
              <p className="mt-2 text-sm text-neutral-400">{process.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Featured Work */}
    <section id="work" className="py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">Featured Work</h2>
          <p className="mt-4 text-lg text-neutral-400">
            Recent projects that showcase my skills and expertise
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {[
            {
              title: 'E-commerce Mobile App',
              description: 'Flutter app with payment integration, user authentication, and real-time inventory.',
              tech: ['Flutter', 'Firebase', 'Stripe'],
              image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=500&q=80'
            },
            {
              title: 'Portfolio Website',
              description: 'Modern React portfolio with 3D animations, responsive design, and CMS integration.',
              tech: ['React', 'TypeScript', 'Tailwind'],
              image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=500&q=80'
            },
            {
              title: 'Task Management App',
              description: 'Collaborative task management with real-time updates and team communication.',
              tech: ['Flutter', 'Node.js', 'MongoDB'],
              image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=500&q=80'
            }
          ].map((project, index) => (
            <div key={index} className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 transition-all hover:border-primary-500/50">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-neutral-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full bg-primary-500/10 px-3 py-1 text-xs font-medium text-primary-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center rounded-lg border border-neutral-600 px-6 py-3 font-semibold text-white hover:bg-neutral-800"
          >
            View All Projects →
          </Link>
        </div>
      </div>
    </section>

    {/* FAQ Section with 3D Effects */}
    <section className="border-t border-neutral-800 bg-neutral-900/30 py-20 perspective-1000">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, rotateX: -30 }}
          whileInView={{ opacity: 1, rotateX: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white lg:text-5xl bg-gradient-to-r from-white via-primary-200 to-primary-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <p className="mt-6 text-xl text-neutral-400">Everything you need to know about working with me</p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {[
            {
              icon: "🚀",
              question: "What technologies do you specialize in?",
              answer: "I specialize in Flutter for mobile development, React/Next.js for web applications, TypeScript for type safety, and Firebase for backend services. I also work with Node.js, MongoDB, and various cloud platforms."
            },
            {
              icon: "⏰",
              question: "How long does a typical project take?",
              answer: "Project timelines vary based on complexity. A simple mobile app typically takes 4-8 weeks, while complex applications with custom features may take 3-6 months. I provide detailed timeline estimates during our initial consultation."
            },
            {
              icon: "🛠️",
              question: "Do you provide ongoing support after project completion?",
              answer: "Yes! I offer ongoing support and maintenance packages. This includes bug fixes, updates, performance monitoring, and feature enhancements to ensure your application continues to perform optimally."
            },
            {
              icon: "📱",
              question: "Can you help with app store deployment?",
              answer: "Absolutely! I handle the complete deployment process including app store optimization, submission to Google Play Store and Apple App Store, and ensuring compliance with all platform guidelines."
            },
            {
              icon: "🔄",
              question: "What's your development process like?",
              answer: "I follow an agile development approach with regular updates and feedback sessions. You'll receive weekly progress reports, have access to development builds, and can provide input throughout the development cycle."
            },
            {
              icon: "💼",
              question: "Do you work with startups or just established companies?",
              answer: "I work with both! I love helping startups bring their innovative ideas to life and also enjoy collaborating with established companies on scaling their digital presence. Each project gets the same level of dedication and quality."
            }
          ].map((faq, index) => (
            <motion.div
              key={index}
              initial={{ 
                opacity: 0, 
                rotateY: -45,
                rotateX: 30,
                scale: 0.9,
                z: -100
              }}
              whileInView={{ 
                opacity: 1, 
                rotateY: 0,
                rotateX: 0,
                scale: 1,
                z: 0
              }}
              whileHover={{
                rotateY: 5,
                rotateX: -5,
                scale: 1.03,
                z: 50,
                transition: { duration: 0.3 }
              }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              className="group relative rounded-3xl border border-neutral-700/50 bg-gradient-to-br from-neutral-800/60 to-neutral-900/80 p-8 backdrop-blur-xl transform-gpu"
              style={{
                transform: 'translateZ(0)',
                transformStyle: 'preserve-3d'
              }}
            >
              {/* Glowing background effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
              
              {/* Icon with 3D effect */}
              <motion.div 
                className="relative mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-primary-600/30 text-3xl backdrop-blur"
                whileHover={{ 
                  rotateY: 360,
                  scale: 1.1,
                  transition: { duration: 0.6 }
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <span className="relative z-10">{faq.icon}</span>
                <div className="absolute inset-0 rounded-2xl bg-primary-500/20 blur-md group-hover:blur-lg transition-all duration-300"></div>
              </motion.div>

              {/* Question with gradient text */}
              <h3 className="relative text-xl font-bold mb-4 bg-gradient-to-r from-white to-neutral-200 bg-clip-text text-transparent group-hover:from-primary-200 group-hover:to-white transition-all duration-500">
                {faq.question}
              </h3>
              
              {/* Answer with enhanced styling */}
              <p className="relative text-neutral-400 leading-relaxed group-hover:text-neutral-300 transition-colors duration-300">
                {faq.answer}
              </p>

              {/* Floating particles effect */}
              <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-primary-400/60 animate-pulse"></div>
              <div className="absolute bottom-6 left-6 h-1 w-1 rounded-full bg-cyan-400/40 animate-ping"></div>
            </motion.div>
          ))}
        </div>

        {/* 3D Floating decorative elements */}
        <div className="relative mt-16 flex justify-center">
          <motion.div
            animate={{
              rotateY: [0, 360],
              rotateX: [0, 15, 0],
              y: [0, -20, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            <div className="h-32 w-32 rounded-3xl bg-gradient-to-br from-primary-500/20 to-cyan-500/20 backdrop-blur border border-white/10 flex items-center justify-center text-4xl transform-gpu">
              💡
            </div>
            <div className="absolute inset-0 rounded-3xl bg-primary-500/10 blur-xl animate-pulse"></div>
          </motion.div>
        </div>
      </div>

      <style>
        {`
          .perspective-1000 {
            perspective: 1000px;
          }
        `}
      </style>
    </section>


    {/* Contact Section */}
    <section id="contact" className="border-t border-neutral-800 bg-neutral-900/30 py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white lg:text-4xl">Let's Work Together</h2>
          <p className="mt-4 text-lg text-neutral-400">
            Ready to bring your ideas to life? Let's discuss your project
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-white">Get in Touch</h3>
            <p className="mt-4 text-neutral-400">
              I'm currently available for new projects. Whether you have a specific idea or need consultation, 
              I'd love to hear from you.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10">
                  <span className="text-xl">📧</span>
                </div>
                <div>
                  <div className="font-medium text-white">Email</div>
                  <a href={`mailto:${PROFILE.email}`} className="text-primary-400 hover:text-primary-300">
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10">
                  <span className="text-xl">📱</span>
                </div>
                <div>
                  <div className="font-medium text-white">Phone</div>
                  <a href={`tel:${PROFILE.phone}`} className="text-primary-400 hover:text-primary-300">
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-500/10">
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <div className="font-medium text-white">Location</div>
                  <div className="text-neutral-400">{PROFILE.location}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-white placeholder-neutral-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-white placeholder-neutral-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="project" className="block text-sm font-medium text-white">
                  Project Type
                </label>
                <select
                  id="project"
                  name="project"
                  className="mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-white focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                >
                  <option>Mobile App Development</option>
                  <option>Web Application</option>
                  <option>UI/UX Design</option>
                  <option>Consulting</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="mt-2 block w-full rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-white placeholder-neutral-400 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-primary-500 px-4 py-3 font-semibold text-white hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
