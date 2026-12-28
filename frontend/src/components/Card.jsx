function Card({ icon: Icon, title, description, color, children }) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-slate-900 p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10">
      <div className={`mb-6 inline-flex rounded-xl p-3 ${color}`}>
        <Icon size={26} />
      </div>

      <h3 className="mb-3 text-xl font-bold text-white">
        {title}
      </h3>

      <p className="text-sm leading-7 text-slate-400">
        {description}
      </p>

      {children}
    </div>
  )
}

export default Card