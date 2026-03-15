export default function Education() {
  const education = [
    {
      institution: "Government Engineering College, Dahod",
      degree: "Bachelor's in Computer Engineering",
      period: "2023 - 2026",
      score: "CGPA: 8.11",
      location: "Dahod, India"
    },
    {
      institution: "Government Polytechnic College, Dahod",
      degree: "Diploma in Computer Engineering",
      period: "2020 - 2023",
      score: "CGPA: 9.08",
      location: "Dahod, India"
    }
  ];

  return (
    <section className="relative z-20 bg-[#121212] text-white py-24 px-6 md:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">Education</h2>
        <div className="flex flex-col gap-10">
          {education.map((edu, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-4 md:gap-12 group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300">
              <div className="flex flex-col w-full md:w-3/4">
                <h3 className="text-2xl font-semibold group-hover:text-blue-400 transition-colors">{edu.institution}</h3>
                <p className="text-gray-300 italic mt-1 text-lg">{edu.degree}</p>
              </div>
              <div className="flex flex-col w-full md:w-1/4 md:p-0 md:items-end text-left md:text-right mt-2 md:mt-0">
                <p className="font-mono text-sm text-gray-400">{edu.period}</p>
                <p className="text-sm font-medium text-gray-300 mt-2">{edu.score}</p>
                <p className="text-sm text-gray-500">{edu.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
