import React from 'react'
import { PROFILE } from '../data/profile'
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

export default function Contact() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="text-3xl font-semibold">Contact</h2>
      <div className="mt-6 space-y-4 rounded-lg border border-neutral-800 bg-neutral-900/40 p-6">
        <div className="flex items-center gap-3 text-neutral-300">
          <FaEnvelope className="text-primary-400" />
          <a href={`mailto:${PROFILE.email}`} className="hover:underline">
            {PROFILE.email}
          </a>
        </div>
        <div className="flex items-center gap-3 text-neutral-300">
          <FaPhone className="text-primary-400" />
          <a href={`https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="hover:underline">
            {PROFILE.phone}
          </a>
        </div>
        <div className="flex items-center gap-3 text-neutral-300">
          <FaMapMarkerAlt className="text-primary-400" />
          <span>{PROFILE.location}</span>
        </div>
      </div>
    </section>
  )
}
