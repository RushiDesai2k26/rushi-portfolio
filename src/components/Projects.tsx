"use client";

import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const PROJECTS = [
  {
    id: "01",
    title: "Project Resource Allocation System",
    category: "Apex, LWC, SOQL, Flows",
    description: "Developed a Salesforce application to manage employee assignments across multiple projects. Created custom objects such as Project, Employee, and Project Assignment to track resource allocation. Implemented Apex triggers to prevent employee overallocation. Built Lightning Web Components to display project workloads and resource utilization dashboards.",
  },
  {
    id: "02",
    title: "Smart Lead Management System",
    category: "Apex Triggers, Flow Builder, SOQL",
    description: "Built a lead management system that automatically assigns leads to sales representatives based on region, industry, and lead score. Implemented automation using Flow and Apex triggers to prioritize leads and send email notifications. Created dashboards for sales managers to monitor lead conversion rates and pipeline performance.",
  },
  {
    id: "03",
    title: "Case Management Portal",
    category: "Experience Cloud, Flow Builder",
    description: "Developed a customer support portal where users can submit and track support cases. Implemented case assignment rules and escalation processes to ensure timely resolution. Used Experience Cloud to build the customer portal and automated notifications for case updates.",
  },
  {
    id: "04",
    title: "Recruitment Management System",
    category: "Apex, LWC, SOQL, Validation Rules",
    description: "Created a recruitment application to manage job postings, applicants, and interview schedules. Built custom objects like Job Position, Applicant, and Interview. Implemented automation for interview scheduling and candidate status updates. Developed LWC components to visualize the hiring pipeline.",
  },
  {
    id: "05",
    title: "Expense Management System",
    category: "Approval Processes, Flow Builder",
    description: "Developed an expense management application where employees can submit reimbursement requests. Implemented approval processes for managers and finance teams. Added business logic to enforce expense limits and track departmental spending through reports.",
  },
  {
    id: "06",
    title: "Inventory Management System",
    category: "Apex REST API, Batch Apex",
    description: "Built an inventory tracking system integrated with an external warehouse system. Implemented Apex REST callouts to retrieve product stock levels from external APIs. Scheduled batch jobs to sync inventory data daily and created dashboards to monitor product availability.",
  },
  {
    id: "07",
    title: "AI Sales Assistant",
    category: "Agentforce, Prompt Builder",
    description: "Developed an AI-powered sales assistant using Agentforce to help sales teams analyze opportunities and identify next best actions. The AI agent summarizes opportunity data, suggests follow-up activities, and provides insights based on CRM records.",
  },
  {
    id: "08",
    title: "AI Customer Support Agent",
    category: "Agentforce, Service Cloud",
    description: "Created an AI-powered assistant that helps support agents resolve customer cases faster. The Agentforce AI summarizes case history and recommends relevant knowledge articles. It also generates suggested responses to customer queries.",
  },
  {
    id: "09",
    title: "AI Knowledge Assistant",
    category: "Agentforce, Salesforce Knowledge",
    description: "Built an AI-powered knowledge assistant that allows employees to quickly find answers from company documentation. The agent retrieves relevant information from Salesforce Knowledge and CRM records using AI prompts.",
  },
  {
    id: "10",
    title: "Student Paper Management System",
    category: "Apex, LWC, Role Configuration",
    description: "Developed a platform where students upload academic papers with details like title, department, semester, and subject. Faculty members review and approve submissions before publishing them. Implemented role-based access control for Admin, Faculty, and Students.",
  }
];

export default function Projects() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const cardWidth = window.innerWidth < 768 ? window.innerWidth * 0.85 : 400;
      const gap = window.innerWidth < 768 ? 24 : 32;
      const scrollAmount = direction === "left" ? -(cardWidth + gap) : cardWidth + gap;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section id="work" className="relative z-20 bg-[#0a0a0a] text-white py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-24 mb-10">
        <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">Selected Work</h2>
        {/* <p className="text-gray-400 font-light text-lg max-w-xl">
          Explore my recent Salesforce implementations. Hover over any project to view details.
        </p> */}
      </div>

      {/* Carousel Wrapper */}
      <div className="relative w-full group">

        {/* Left Floating Button */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:scale-105 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] transition-all text-white opacity-0 group-hover:opacity-100 hidden md:flex"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Right Floating Button */}
        <button
          onClick={() => scroll("right")}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-lg border border-white/20 hover:bg-white/20 hover:scale-105 shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] transition-all text-white opacity-0 group-hover:opacity-100 hidden md:flex"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Horizontal Scroll / Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="w-full overflow-x-auto pb-12 snap-x snap-mandatory hide-scrollbar pl-6 md:pl-24"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <div className="flex gap-6 md:gap-8 w-max pr-6 md:pr-24">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="group/card relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-[0_8px_32px_0_rgba(255,255,255,0.05)] w-[85vw] md:w-[400px] h-[400px] hover:bg-white/20 hover:border-white/30 hover:shadow-[0_8px_32px_0_rgba(255,255,255,0.1)] transition-all duration-500 cursor-pointer snap-center shrink-0"
              >
                {/* Default State: Title Only (Centered) */}
                <div className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center transition-all duration-500 group-hover/card:-translate-y-4 group-hover/card:opacity-0">
                  <span className="text-sm font-mono uppercase tracking-widest text-[#a1a1aa] mb-4">
                    Project {project.id}
                  </span>
                  <h3 className="text-3xl font-bold text-white leading-tight">
                    {project.title}
                  </h3>
                </div>

                {/* Hover State: Description */}
                <div className="absolute inset-0 p-8 flex flex-col justify-center opacity-0 translate-y-4 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
                      {project.category}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white mb-4 text-left leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-300 font-light leading-relaxed text-left">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
