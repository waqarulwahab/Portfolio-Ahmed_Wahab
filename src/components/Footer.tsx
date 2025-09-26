import React from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800/80 bg-neutral-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-neutral-400 md:flex-row">
        <p>
          © {new Date().getFullYear()} <span className="text-neutral-200">Ahmed Wahab</span>. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" target="_blank" rel="noreferrer" className="hover:text-neutral-200">
            <FaGithub />
          </a>
          <a href="#" target="_blank" rel="noreferrer" className="hover:text-neutral-200">
            <FaLinkedin />
          </a>
        </div>
      </div>
    </footer>
  )
}
