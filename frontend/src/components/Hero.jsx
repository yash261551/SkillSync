import { ArrowRight, Sparkles, PlayCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 px-6 py-24 md:py-32">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl text-center">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
          <Sparkles size={16} />
          AI-Powered Career Development Platform
        </div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl lg:text-7xl">
          Your Career.
          <br />
          Your Future.
          <span className="block text-violet-400">
            Your SkillSync.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
          Prepare for your dream job with AI-powered resume analysis,
          personalized interview preparation, and intelligent skill gap
          insights. Your journey to career success starts here.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-7 py-4 font-semibold text-white transition hover:bg-violet-500"
          >
            Explore Dashboard <ArrowRight size={19} />
          </Link>

          <Link
            to="/resume-analyzer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
          >
            <PlayCircle size={19} /> Analyze My Resume
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
          <div>
            <h3 className="text-3xl font-bold text-white">AI</h3>
            <p className="mt-2 text-sm text-slate-400">Smart Resume Analysis</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-white">24/7</h3>
            <p className="mt-2 text-sm text-slate-400">Interview Preparation</p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-white">1 Goal</h3>
            <p className="mt-2 text-sm text-slate-400">Your Career Success</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero