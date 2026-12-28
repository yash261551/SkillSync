import {
  Target,
  FileText,
  Briefcase,
  TrendingUp,
  ArrowUpRight,
  ArrowRight,
  Code,
  MessageSquare,
  CheckCircle2,
  Clock,
  Plus,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Dashboard() {
  const stats = [
    {
      title: 'Readiness Score',
      value: '78%',
      change: '+8% this month',
      icon: Target,
      color: 'text-violet-400',
      bg: 'bg-violet-500/15',
    },
    {
      title: 'Resume Score',
      value: '85/100',
      change: 'Excellent progress',
      icon: FileText,
      color: 'text-blue-400',
      bg: 'bg-blue-500/15',
    },
    {
      title: 'Applications',
      value: '12',
      change: '3 interviews pending',
      icon: Briefcase,
      color: 'text-orange-400',
      bg: 'bg-orange-500/15',
    },
    {
      title: 'Skills Improved',
      value: '8',
      change: '+3 this month',
      icon: TrendingUp,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/15',
    },
  ]

  const skills = [
    { name: 'React.js', progress: 85 },
    { name: 'JavaScript', progress: 75 },
    { name: 'Data Structures', progress: 65 },
    { name: 'Communication', progress: 80 },
  ]

  const applications = [
    {
      company: 'Google',
      role: 'Frontend Developer',
      date: '20 Dec 2026',
      status: 'Interview',
      color: 'text-blue-400 bg-blue-500/10',
    },
    {
      company: 'Microsoft',
      role: 'Software Engineer',
      date: '18 Dec 2026',
      status: 'Applied',
      color: 'text-violet-400 bg-violet-500/10',
    },
    {
      company: 'Amazon',
      role: 'SDE Intern',
      date: '15 Dec 2026',
      status: 'Under Review',
      color: 'text-orange-400 bg-orange-500/10',
    },
  ]

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 px-5 py-12 md:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-violet-400">
                STUDENT WORKSPACE
              </p>

              <h1 className="mt-3 text-3xl font-bold text-white md:text-4xl">
                Welcome back, Yash!
              </h1>

              <p className="mt-2 text-slate-400">
                Here's an overview of your career preparation progress.
              </p>
            </div>

            <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-500">
              <Plus size={18} />
              Add Application
            </button>
          </div>

          {/* Statistics */}
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-white/10 bg-slate-900 p-6 transition hover:border-violet-500/40"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">{stat.title}</p>

                    <div className={`rounded-xl p-3 ${stat.bg}`}>
                      <Icon size={22} className={stat.color} />
                    </div>
                  </div>

                  <h2 className="mt-5 text-3xl font-bold text-white">
                    {stat.value}
                  </h2>

                  <p className={`mt-2 text-xs ${stat.color}`}>
                    {stat.change}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Main Dashboard */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">

            {/* Skill Progress */}
            <section className="rounded-2xl border border-white/10 bg-slate-900 p-7 lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Skill Development
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Track your technical and professional skills.
                  </p>
                </div>

                <Code className="text-violet-400" size={27} />
              </div>

              <div className="mt-8 space-y-7">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-3 flex justify-between">
                      <span className="text-sm font-medium text-slate-300">
                        {skill.name}
                      </span>

                      <span className="text-sm font-semibold text-violet-400">
                        {skill.progress}%
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-violet-500 transition-all"
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-violet-400 hover:text-violet-300">
                View Skill Analysis <ArrowRight size={16} />
              </button>
            </section>

            {/* Readiness */}
            <section className="rounded-2xl border border-white/10 bg-slate-900 p-7">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  Career Readiness
                </h2>

                <Target className="text-violet-400" size={25} />
              </div>

              <div className="mt-8 flex justify-center">
                <div
                  className="flex h-44 w-44 items-center justify-center rounded-full"
                  style={{
                    background:
                      'conic-gradient(#8b5cf6 0% 78%, #1e293b 78% 100%)',
                  }}
                >
                  <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-slate-900">
                    <span className="text-4xl font-bold text-white">78%</span>
                    <span className="mt-1 text-xs text-slate-400">
                      Overall Score
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-violet-500/10 p-4">
                <div className="flex items-center gap-2">
                  <TrendingUp size={18} className="text-violet-400" />
                  <span className="text-sm font-semibold text-violet-300">
                    Good progress!
                  </span>
                </div>

                <p className="mt-2 text-xs leading-6 text-slate-400">
                  Keep improving your technical skills and interview
                  preparation to become placement-ready.
                </p>
              </div>
            </section>
          </div>

          {/* Applications and Recommendations */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">

            {/* Applications */}
            <section className="rounded-2xl border border-white/10 bg-slate-900 p-7 lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Recent Applications
                  </h2>
                  <p className="mt-2 text-sm text-slate-400">
                    Monitor your job application activity.
                  </p>
                </div>

                <Briefcase className="text-violet-400" size={25} />
              </div>

              <div className="mt-7 space-y-4">
                {applications.map((application) => (
                  <div
                    key={application.company}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-white/5 bg-slate-950 p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="font-semibold text-white">
                        {application.company}
                      </h3>

                      <p className="mt-1 text-sm text-slate-400">
                        {application.role}
                      </p>

                      <p className="mt-2 text-xs text-slate-500">
                        {application.date}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1.5 text-xs font-medium ${application.color}`}
                    >
                      {application.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended Actions */}
            <section className="rounded-2xl border border-white/10 bg-slate-900 p-7">
              <h2 className="text-xl font-bold text-white">
                Recommended Next Steps
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Activities to improve your placement readiness.
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex gap-3">
                  <div className="h-fit rounded-lg bg-violet-500/15 p-2">
                    <FileText className="text-violet-400" size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Improve Resume
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Add relevant projects and technical skills.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-fit rounded-lg bg-blue-500/15 p-2">
                    <MessageSquare className="text-blue-400" size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Practice Interviews
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Complete a technical mock interview.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="h-fit rounded-lg bg-emerald-500/15 p-2">
                    <CheckCircle2 className="text-emerald-400" size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Learn New Skills
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                      Strengthen your problem-solving abilities.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Clock size={15} />
                  Keep your preparation consistent.
                </div>
              </div>
            </section>
          </div>

          {/* Bottom CTA */}
          <section className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-600/20 to-blue-600/10 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-white">
                Keep moving towards your dream career.
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Every improvement brings you one step closer to your goal.
              </p>
            </div>

            <ArrowUpRight className="hidden text-violet-400 sm:block" size={35} />
          </section>

          <p className="mt-8 text-center text-xs text-slate-600">
            Dashboard statistics and application records are illustrative demo data.
          </p>

        </div>
      </main>

      <Footer />
    </>
  )
}

export default Dashboard