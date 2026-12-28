import { useState } from 'react'
import {
  MessageSquare,
  Sparkles,
  Code,
  Users,
  Brain,
  Clock,
  ArrowRight,
  CheckCircle2,
  Play,
  Target,
  Lightbulb,
} from 'lucide-react'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function InterviewPrep() {
  const [category, setCategory] = useState('Technical')
  const [difficulty, setDifficulty] = useState('Intermediate')
  const [answer, setAnswer] = useState('')
  const [showFeedback, setShowFeedback] = useState(false)

  const categories = [
    {
      name: 'Technical',
      description: 'Programming and computer science questions.',
      icon: Code,
      color: 'text-violet-400',
      bg: 'bg-violet-500/15',
    },
    {
      name: 'HR Interview',
      description: 'Personality, communication and workplace questions.',
      icon: Users,
      color: 'text-blue-400',
      bg: 'bg-blue-500/15',
    },
    {
      name: 'Behavioural',
      description: 'Situational questions about your experiences.',
      icon: Brain,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/15',
    },
  ]

  const questions = {
    Technical: [
      'What is the difference between let, const and var in JavaScript?',
      'Explain the concept of virtual DOM in React.',
      'What is the difference between an array and a linked list?',
    ],
    'HR Interview': [
      'Tell me about yourself.',
      'Why should we hire you?',
      'Where do you see yourself in five years?',
    ],
    Behavioural: [
      'Describe a challenging project you have worked on.',
      'How do you handle disagreements within a team?',
      'Tell me about a time you solved a difficult problem.',
    ],
  }

  const [questionIndex, setQuestionIndex] = useState(0)

  const currentQuestions = questions[category]
  const currentQuestion = currentQuestions[questionIndex]

  const changeCategory = (name) => {
    setCategory(name)
    setQuestionIndex(0)
    setAnswer('')
    setShowFeedback(false)
  }

  const nextQuestion = () => {
    setQuestionIndex((previous) => (previous + 1) % currentQuestions.length)
    setAnswer('')
    setShowFeedback(false)
  }

  const submitAnswer = () => {
    if (!answer.trim()) {
      alert('Please write your answer before submitting.')
      return
    }

    setShowFeedback(true)
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 px-5 py-14 md:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-12 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15">
              <MessageSquare className="text-violet-400" size={28} />
            </div>

            <span className="text-sm font-semibold uppercase tracking-widest text-violet-400">
              AI-Powered Interview Practice
            </span>

            <h1 className="mt-4 text-3xl font-bold text-white md:text-5xl">
              Prepare. Practice.
              <span className="text-violet-400"> Perform.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
              Improve your interview skills with role-specific questions,
              practice sessions, and personalized feedback.
            </p>
          </div>

          {/* Categories */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white">
                Choose Interview Category
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Select the type of interview you want to practice.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {categories.map((item) => {
                const Icon = item.icon
                const active = category === item.name

                return (
                  <button
                    key={item.name}
                    onClick={() => changeCategory(item.name)}
                    className={`rounded-2xl border p-6 text-left transition ${
                      active
                        ? 'border-violet-500 bg-violet-500/10'
                        : 'border-white/10 bg-slate-900 hover:border-violet-500/40'
                    }`}
                  >
                    <div className={`mb-5 inline-flex rounded-xl p-3 ${item.bg}`}>
                      <Icon size={25} className={item.color} />
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {item.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        3 Practice Questions
                      </span>

                      <ArrowRight
                        size={18}
                        className={active ? 'text-violet-400' : 'text-slate-500'}
                      />
                    </div>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Practice area */}
          <section className="mt-12 grid gap-7 lg:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-slate-900 p-7 lg:col-span-2">

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-sm font-semibold text-violet-400">
                    PRACTICE SESSION
                  </span>

                  <h2 className="mt-2 text-2xl font-bold text-white">
                    {category} Interview
                  </h2>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm text-slate-400">
                  <Clock size={17} />
                  Self-paced
                </div>
              </div>

              {/* Difficulty */}
              <div className="mt-8">
                <label className="mb-3 block text-sm font-semibold text-slate-300">
                  Select Difficulty
                </label>

                <div className="flex flex-wrap gap-3">
                  {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setDifficulty(level)}
                      className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                        difficulty === level
                          ? 'bg-violet-600 text-white'
                          : 'border border-white/10 bg-slate-950 text-slate-400 hover:border-violet-500'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question */}
              <div className="mt-9 rounded-xl border border-violet-500/20 bg-slate-950 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                    Question {questionIndex + 1} of {currentQuestions.length}
                  </span>

                  <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                    {difficulty}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold leading-8 text-white">
                  {currentQuestion}
                </h3>

                <p className="mt-4 text-sm text-slate-400">
                  Take your time and structure your answer clearly.
                </p>
              </div>

              {/* Answer */}
              <div className="mt-7">
                <label className="mb-3 block text-sm font-semibold text-slate-300">
                  Your Answer
                </label>

                <textarea
                  value={answer}
                  onChange={(e) => {
                    setAnswer(e.target.value)
                    setShowFeedback(false)
                  }}
                  placeholder="Write your answer here..."
                  rows={7}
                  className="w-full resize-y rounded-xl border border-white/10 bg-slate-950 p-5 text-sm leading-7 text-white outline-none placeholder:text-slate-600 focus:border-violet-500"
                />

                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={submitAnswer}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 py-3.5 font-semibold text-white transition hover:bg-violet-500"
                  >
                    <Sparkles size={18} />
                    Submit Answer
                  </button>

                  <button
                    onClick={nextQuestion}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3.5 font-semibold text-slate-300 transition hover:bg-white/5"
                  >
                    Next Question <ArrowRight size={17} />
                  </button>
                </div>
              </div>

              {/* Demo Feedback */}
              {showFeedback && (
                <div className="mt-7 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-emerald-400" size={21} />

                    <h3 className="font-bold text-white">
                      Answer Submitted!
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    Your response has been recorded in this practice
                    interface. AI-powered answer evaluation, communication
                    analysis, and personalized feedback will be integrated
                    with the backend.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">

              <div className="rounded-2xl border border-white/10 bg-slate-900 p-7">
                <div className="flex items-center gap-3">
                  <Target className="text-violet-400" size={24} />

                  <h2 className="text-lg font-bold text-white">
                    Session Overview
                  </h2>
                </div>

                <div className="mt-7 space-y-5">
                  <div>
                    <p className="text-xs text-slate-500">Category</p>
                    <p className="mt-1 font-semibold text-white">{category}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Difficulty</p>
                    <p className="mt-1 font-semibold text-white">{difficulty}</p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Questions Available</p>
                    <p className="mt-1 font-semibold text-white">
                      {currentQuestions.length}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Current Progress</p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-violet-500"
                        style={{
                          width: `${((questionIndex + 1) / currentQuestions.length) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-7">
                <Lightbulb className="mb-4 text-violet-400" size={27} />

                <h2 className="text-lg font-bold text-white">
                  Interview Tip
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  For behavioural questions, use the STAR method:
                  Situation, Task, Action, and Result. It helps you
                  communicate your experiences clearly.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-900 p-7">
                <div className="flex items-center gap-3">
                  <Play className="text-emerald-400" size={23} />

                  <h2 className="font-bold text-white">
                    Practice Reminder
                  </h2>
                </div>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Consistent practice helps improve confidence,
                  communication, and problem-solving skills.
                </p>
              </div>

            </div>
          </section>

          <div className="mt-10 rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
            <p className="text-xs leading-6 text-slate-400">
              Note: This is a frontend demonstration with sample interview
              questions. Actual Gemini-powered question generation and
              answer evaluation will be integrated during backend development.
            </p>
          </div>

        </div>
      </main>

      <Footer />
    </>
  )
}

export default InterviewPrep