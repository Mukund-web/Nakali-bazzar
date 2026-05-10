const features = [
  { icon: "🛒", label: "Fake product store" },
  { icon: "📦", label: "Cart management" },
  { icon: "📱", label: "Responsive design" },
  { icon: "🔌", label: "API integration" },
];

const techStack = [
  { icon: "⚛️", name: "React", desc: "UI framework", color: "text-cyan-400" },
  { icon: "🎨", name: "Tailwind CSS", desc: "Styling", color: "text-sky-400" },
  { icon: "🔌", name: "Axios", desc: "API requests", color: "text-violet-400" },
];

export default function AboutPage() {
  return (
    <div className="font-sans">

      {/* Hero */}
      <section className=" flex flex-col items-center justify-center gap-1 bg-red-700 px-6 py-16 text-center">
        <p className="text-xs font-semibold tracking-widest uppercase text-white/60 mb-3">
          About the project
        </p>
        <h1 className="text-4xl font-extrabold text-white mb-4">
          About Nakali Bazzar
        </h1>
        <p className="text-white/85 text-base max-w-md mx-auto leading-relaxed">
          Nakali Bazzar sells fake products for fun, learning, and creative practice only.
        </p>
      </section>

      {/* About the Project */}
      <section className=" flex flex-col items-center justify-center gap-1 bg-indigo-800 px-6 py-14 text-center">
        <h2 className="text-xl font-bold text-white mb-4">About the project</h2>
        <p className="text-white/80 text-sm max-w-xl mx-auto leading-relaxed mb-8">
          Nakali Bazzar is a fake e-commerce website made only for learning and practice
          purposes. All products and payments shown are not real. This project was created
          to improve React and frontend development skills.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          {features.map((f) => (
            <div
              key={f.label}
              className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-lg px-4 py-2.5 text-white text-sm"
            >
              <span>{f.icon}</span>
              {f.label}
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className=" flex flex-col items-center justify-center gap-1 bg-slate-900 px-6 py-14 text-center">
        <h2 className="text-xl font-bold text-white mb-2">Technologies Used</h2>
        <p className="text-white/40 text-sm mb-10">The tools that power Nakali Bazzar</p>
        <div className="flex flex-wrap gap-4 justify-center">
          {techStack.map((t) => (
            <div
              key={t.name}
              className="bg-slate-800 border border-white/8 rounded-xl px-7 py-5 text-center min-w-[140px]"
            >
              <div className="text-3xl mb-2">{t.icon}</div>
              <p className={`text-sm font-semibold mb-1 ${t.color}`}>{t.name}</p>
              <p className="text-xs text-white/40">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Me */}
      <section className=" flex flex-col items-center justify-center gap-1  bg-slate-800 px-6 py-14 text-center border-t border-white/5">
        <h2 className="text-xl font-bold text-white mb-6">About Me</h2>
        <div className="w-14 h-14 rounded-full bg-indigo-700 flex items-center justify-center text-xl font-bold text-white mx-auto mb-4">
          M
        </div>
        <p className="text-base font-semibold text-white mb-1">Mukund</p>
        <p className="text-xs text-white/40 mb-4">Frontend Developer · Delhi, India</p>
        <p className="text-sm text-white/60 max-w-sm mx-auto leading-relaxed">
          Final-year CS Engineering student building Nakali Bazzar to sharpen React
          skills and learn real-world frontend development through hands-on projects.
        </p>
      </section>

    </div>
  );
}