import { useState } from 'react'
import {
  FileText,
  UploadCloud,
  Sparkles,
  Target,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  TrendingUp,
  X,
  FileCheck,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [role, setRole] = useState('Frontend Developer')
  const [analyzed, setAnalyzed] = useState(false)
  const [dragging, setDragging] = useState(false)

  const handleFile = (selectedFile) => {
    if (!selectedFile) return

    const validType =
      selectedFile.type === 'application/pdf' ||
      selectedFile.name.endsWith('.docx')

    if (!validType) {
      alert('Please upload a PDF or DOCX resume.')
      return
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5 MB.')
      return
    }

    setFile(selectedFile)
    setAnalyzed(false)
  }

  const handleAnalyze = () => {
    if (!file) {
      alert('Please upload your resume first.')
      return
    }

    setAnalyzed(true)
  }

  const skills = [
    { name: 'React.js', match: 'Strong', color: 'text-emerald-400' },
    { name: 'JavaScript', match: 'Strong', color: 'text-emerald-400' },
    { name: 'CSS & Tailwind', match: 'Good', color: 'text-blue-400' },
    { name: 'TypeScript', match: 'Needs Improvement', color: 'text-orange-400' },
    { name: 'Testing', match: 'Missing', color: 'text-red-400' },
  ]

  const suggestions = [
    'Add measurable achievements to your project descriptions.',
    'Include relevant technical keywords for your target role.',
    'Highlight your internship and practical development experience.',
    'Add a dedicated technical skills section.',
  ]

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 px-5 py-14 md:px-8">
        <div className="mx-auto max-w-6xl">

          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15">
              <Sparkles className="text-violet-400" size={28} />
            </div>

            <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
              Intelligent Resume Analysis
            </span>

            <h1 className="mt-4 text-3xl font-bold text-white md:text-5xl">
              Make Your Resume
              <span className="text-violet-400"> Stand Out.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
              Upload your resume and discover how well it matches your dream
              job. Get actionable suggestions to improve your career profile.
            </p>
          </div>

          {/* Upload section */}
          <section className="rounded-2xl border border-white/10 bg-slate-900 p-6 md:p-9">
            <div className="mb-7">
              <h2 className="text-xl font-bold text-white">
                Upload Your Resume
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Supported formats: PDF and DOCX. Maximum size: 5 MB.
              </p>
            </div>

            <label
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragging(false)
                handleFile(e.dataTransfer.files[0])
              }}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition md:p-16 ${
                dragging
                  ? 'border-violet-400 bg-violet-500/10'
                  : 'border-slate-700 bg-slate-950 hover:border-violet-500/60'
              }`}
            >
              <input
                type="file"
                accept=".pdf,.docx"
                className="hidden"
                onChange={(e) => handleFile(e.target.files[0])}
              />

              <UploadCloud size={42} className="mb-5 text-violet-400" />

              <h3 className="text-lg font-semibold text-white">
                Drop your resume here
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                or click to browse files
              </p>

              <span className="mt-5 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white">
                Browse Files
              </span>
            </label>

            {file && (
              <div className="mt-5 flex items-center justify-between rounded-xl border border-violet-500/20 bg-violet-500/10 p-4">
                <div className="flex items-center gap-3">
                  <FileCheck className="text-violet-400" size={25} />

                  <div>
                    <p className="text-sm font-semibold text-white">
                      {file.name}
                    </p>

                    <p className="text-xs text-slate-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setFile(null)
                    setAnalyzed(false)
                  }}
                  aria-label="Remove file"
                  className="text-slate-400 hover:text-red-400"
                >
                  <X size={20} />
                </button>
              </div>
            )}

            <div className="mt-8">
              <label className="mb-3 block text-sm font-semibold text-slate-300">
                Target Job Role
              </label>

              <select
                value={role}
                onChange={(e) => {
                  setRole(e.target.value)
                  setAnalyzed(false)
                }}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-4 text-sm text-white outline-none focus:border-violet-500"
              >
                <option>Frontend Developer</option>
                <option>Backend Developer</option>
                <option>Full Stack Developer</option>
                <option>Software Engineer</option>
                <option>Data Analyst</option>
                <option>AI/ML Engineer</option>
              </select>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={!file}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-4 font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Sparkles size={19} />
              Analyze My Resume
            </button>
          </section>

          {/* Analysis Results */}
          {analyzed && (
            <section className="mt-10 space-y-7">

              <div className="rounded-2xl border border-violet-500/20 bg-slate-900 p-7">
                <div className="flex flex-col items-center gap-7 md:flex-row">
                  <div className="flex h-36 w-36 shrink-0 flex-col items-center justify-center rounded-full border-[10px] border-violet-500">
                    <span className="text-4xl font-bold text-white">85</span>
                    <span className="text-xs text-slate-400">Out of 100</span>
                  </div>

                  <div>
                    <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
                      Resume Analysis Report
                    </span>

                    <h2 className="mt-3 text-2xl font-bold text-white">
                      Your Resume Score
                    </h2>

                    <p className="mt-3 leading-7 text-slate-400">
                      Your resume has a promising profile for the
                      <span className="font-semibold text-violet-300">
                        {' '}{role}
                      </span>
                      {' '}role. Focus on strengthening your technical
                      skills and project descriptions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-7">
                <div className="flex items-center gap-3">
                  <Target className="text-violet-400" size={24} />

                  <h2 className="text-xl font-bold text-white">
                    Skill Match Analysis
                  </h2>
                </div>

                <div className="mt-7 space-y-4">
                  {skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex flex-col justify-between gap-2 rounded-xl bg-slate-950 p-4 sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-slate-300">
                        {skill.name}
                      </span>

                      <span className={`text-sm font-semibold ${skill.color}`}>
                        {skill.match}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-7">
                <div className="flex items-center gap-3">
                  <Lightbulb className="text-yellow-400" size={24} />

                  <h2 className="text-xl font-bold text-white">
                    Improvement Suggestions
                  </h2>
                </div>

                <div className="mt-7 space-y-4">
                  {suggestions.map((suggestion, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle2
                        className="mt-0.5 shrink-0 text-emerald-400"
                        size={19}
                      />

                      <p className="text-sm leading-6 text-slate-300">
                        {suggestion}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
                <div className="flex gap-3">
                  <AlertCircle className="shrink-0 text-orange-400" size={20} />

                  <p className="text-xs leading-6 text-slate-400">
                    This is a demonstration interface using sample analysis
                    results. Actual AI-powered resume analysis will be
                    integrated with the backend later.
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Bottom information */}
          {!analyzed && (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-slate-900 p-5">
                <FileText className="mb-4 text-violet-400" size={25} />
                <h3 className="font-semibold text-white">Resume Scoring</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Evaluate your resume against industry expectations.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-900 p-5">
                <Target className="mb-4 text-blue-400" size={25} />
                <h3 className="font-semibold text-white">Skill Matching</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Identify relevant skills for your target job role.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-slate-900 p-5">
                <TrendingUp className="mb-4 text-emerald-400" size={25} />
                <h3 className="font-semibold text-white">Smart Suggestions</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Discover ways to improve your professional profile.
                </p>
              </div>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  )
}

export default ResumeAnalyzer