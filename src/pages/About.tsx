import React from 'react'
import { PROFILE } from '../data/profile'

export default function About() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-col items-start gap-8 md:flex-row">
        {PROFILE.photo && (
          <img
            src={PROFILE.photo}
            alt={PROFILE.name}
            className="h-40 w-40 rounded-lg border border-neutral-800 object-cover"
          />
        )}
        <div>
          <h2 className="text-3xl font-semibold">About</h2>
          <p className="mt-4 max-w-prose text-neutral-300">{PROFILE.summary}</p>
          {PROFILE.summaryUrdu && (
            <p className="mt-4 max-w-prose text-neutral-400">{PROFILE.summaryUrdu}</p>
          )}
          <div className="mt-6">
            <h3 className="text-xl font-medium">Education</h3>
            <ul className="mt-2 space-y-2 text-neutral-300">
              {PROFILE.education.map((e) => (
                <li key={e.degree}>
                  <div className="font-medium">{e.degree}</div>
                  <div className="text-sm text-neutral-400">
                    {e.institution} — {e.period}
                    {e.location ? ` | ${e.location}` : ''}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
