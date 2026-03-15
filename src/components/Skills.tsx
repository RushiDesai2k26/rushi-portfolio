export default function Skills() {
  const skillCategories = [
    {
      title: "Core Development",
      skills: ["Apex (classes, triggers, OOP concepts)", "SOQL & SOSL queries"]
    },
    {
      title: "Automation & Logic",
      skills: ["Flows", "Process Builder", "Validation Rules"]
    },
    {
      title: "UI Development",
      skills: ["Lightning Web Components (LWC)"]
    },
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Java", "HTML", "CSS", "PHP", "JavaScript", "SQL"]
    },
    {
      title: "Data & Security",
      skills: ["Data Modeling", "Security & Sharing Rules"]
    },
    {
      title: "Analytics & Reporting",
      skills: ["Reports & Dashboards"]
    },
    {
      title: "Certifications",
      skills: ["Oracle Cloud Certified"]
    }
  ];

  return (
    <section className="relative z-20 bg-[#0a0a0a] text-white py-24 px-6 md:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, i) => (
            <div key={i} className="flex flex-col gap-2 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300">
              <h3 className="text-xl font-semibold text-white/90">{category.title}</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {category.skills.map((skill, j) => (
                  <span key={j} className="px-3 py-1 text-sm bg-white/10 rounded-full text-gray-300 hover:text-white hover:bg-white/20 transition-all cursor-default">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
