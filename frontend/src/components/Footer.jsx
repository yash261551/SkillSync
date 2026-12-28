import { GraduationCap, Mail, ExternalLink } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        
        <div className="flex items-center gap-2">
          <GraduationCap className="text-violet-400" size={25} />
          <span className="text-xl font-bold text-white">
            Skill<span className="text-violet-400">Sync</span>
          </span>
        </div>

        <p className="text-center text-sm text-slate-500">
          © {new Date().getFullYear()} SkillSync. All rights reserved.
        </p>

        <div className="flex gap-5 text-slate-400">
          <a href="mailto:hello@skillsync.example" aria-label="Email">
            <Mail size={19} />
          </a>

          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
            <ExternalLink size={19} />
          </a>

          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <ExternalLink size={19} />
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer