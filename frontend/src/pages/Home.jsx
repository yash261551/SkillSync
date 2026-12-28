import { Link } from 'react-router-dom'
import {
  FileSearch,
  MessageSquare,
  Target,
  Briefcase,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Footer from '../components/Footer'

function Home() {
  const features = [
    {
      icon: FileSearch,
      title: 'AI Resume Analyzer',
      description:
        'Upload your resume and get instant AI-powered feedback, resume scoring, and suggestions to improve your chances of getting shortlisted.',
      color: 'bg-violet-500/15 text-violet-400',
      path: '/resume-analyzer',
    },
    {
      icon: MessageSquare,
      title: 'Interview Preparation',
      description:
        'Practice technical, HR, and behavioural interview questions with personalized AI feedback to build confidence.',
      color: 'bg-blue-500/15 text-blue-400',
      path: '/interview-prep',
    },
    {
      icon: Target,
      title: 'Skill Gap Analysis',
      description:
        'Discover the skills required for your dream role and identify areas where you need improvement.',
      color: 'bg-emerald-500/15 text-emerald-400',
      path: '/dashboard',
    },
    {
      icon: Briefcase,
      title: 'Job Application Tracker',
      description:
        'Organize your job applications, monitor application statuses, and stay on top of your placement journey.',
      color: 'bg-orange-500/15 text-orange-400',
      path: '/dashboard',
    },
  ]

  const benefits = [
    'Personalized career recommendations',
    'AI-powered resume improvement',
    'Role-specific interview questions',
    'Track your placement progress',
  ]

  return (
    <>
      <Navbar />
      <main>
        <Hero />

        <section className="bg-slate-950 px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
                Everything You Need
              </span>

              <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
                One Platform.
                <span className="text-violet-400"> Endless Possibilities.</span>
              </h2>

              <p className="mt-5 leading-7 text-slate-400">
                Get all the tools you need to prepare for placements and
                accelerate your professional journey.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                  color={feature.color}
                >
                  <Link
                    to={feature.path}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300"
                  >
                    Explore feature <ArrowRight size={16} />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-slate-900/60 px-6 py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
                Your Success, Simplified
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-white md:text-5xl">
                Turn your career goals into
                <span className="text-violet-400"> achievements.</span>
              </h2>

              <p className="mt-6 leading-8 text-slate-400">
                SkillSync brings your placement preparation into one
                intelligent workspace. Understand your strengths, improve
                your weaknesses, and prepare with confidence.
              </p>

              <div className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="shrink-0 text-violet-400" size={20} />
                    <span className="text-sm text-slate-300">{benefit}</span>
                  </div>
                ))}
              </div>

              <Link
                to="/dashboard"
                className="mt-10 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white transition hover:bg-violet-500"
              >
                Get Started <ArrowRight size={18} />
              </Link>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950 p-6 shadow-2xl shadow-violet-500/10">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Your Career Progress</p>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    Placement Readiness
                  </h3>
                </div>
                <Target className="text-violet-400" size={30} />
              </div>

              <div className="mb-8 flex items-center justify-center">
                <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border-[12px] border-violet-500/30">
                  <span className="text-4xl font-bold text-white">78%</span>
                  <span className="text-xs text-slate-400">Readiness Score</span>
                </div>
              </div>

              {[
                { name: 'Resume Quality', value: 85 },
                { name: 'Technical Skills', value: 72 },
                { name: 'Interview Skills', value: 68 },
              ].map((item) => (
                <div key={item.name} className="mb-5">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-300">{item.name}</span>
                    <span className="text-violet-400">{item.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-violet-500"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}

              <p className="mt-6 text-center text-xs text-slate-500">
                Illustrative dashboard preview
              </p>
            </div>
          </div>
        </section>

        <section className="bg-slate-950 px-6 py-24 text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Ready to build your future?
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              Take the next step towards your dream career with SkillSync.
            </p>

            <Link
              to="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-8 py-4 font-semibold text-white hover:bg-violet-500"
            >
              Start Your Journey <ArrowRight size={19} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home