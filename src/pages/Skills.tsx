import React from 'react'
import { SKILLS } from '../data/skills'

export default function Skills() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-3xl font-semibold">Skills</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((cat) => (
          <div key={cat.title} className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-5">
            <h3 className="text-lg font-semibold text-neutral-200">{cat.title}</h3>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {cat.items.map((s) => (
                <li key={s.name} className="flex items-center gap-3">
                  <s.icon className="h-5 w-5 text-primary-400" />
                  <span className="text-neutral-300">{s.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
