import React from 'react'
import { EXPERIENCE } from '../data/experience'

export default function Experience() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h2 className="text-3xl font-semibold">Experience</h2>
      <div className="mt-6 space-y-6">
        {EXPERIENCE.map((e) => (
          <div key={e.company} className="rounded-lg border border-neutral-800 bg-neutral-900/40 p-5">
            <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
              <h3 className="text-xl font-semibold text-neutral-100">{e.role}</h3>
              <div className="text-sm text-neutral-400">{e.period}</div>
            </div>
            <div className="mt-1 text-neutral-300">
              {e.company} — {e.location}
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-neutral-400">
              {e.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
