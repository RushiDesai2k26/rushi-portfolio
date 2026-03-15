export default function Experience() {
  const experiences = [
    {
      company: "Appstride Technologies",
      role: "Salesforce Developer",
      period: "Jan 2026 - Present",
      description: "Working on Salesforce application development involving custom objects, Apex programming, SOQL queries, validation rules, and automation. Gaining hands-on experience in building business logic and data modeling.",
    },
    {
      company: "Amici Infotech",
      role: "Web Developer Intern",
      period: "July 2025 - Aug 2025",
      description: "Worked on full-stack web development using HTML, CSS, PHP, and MySQL. Implemented categorized PDF upload/retrieval, responsive design, form handling, and basic CRUD operations.",
    }
  ];

  return (
    <section id="about" className="relative z-20 bg-[#121212] text-white py-24 px-6 md:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Experience</h2>
        <div className="flex flex-col gap-10">
          {experiences.map((exp, i) => (
            <div key={i} className="flex flex-col gap-4 group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:justify-between w-full gap-2 md:gap-0">
                <div className="flex flex-col">
                  <h3 className="text-2xl font-semibold group-hover:text-blue-400 transition-colors">{exp.company}</h3>
                  <p className="text-gray-300 italic mt-1 text-lg">{exp.role}</p>
                </div>
                <div className="flex flex-col text-left md:text-right mt-1 md:mt-0">
                  <p className="font-mono text-sm text-gray-400">{exp.period}</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed font-light hover:text-gray-200 transition-colors">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
