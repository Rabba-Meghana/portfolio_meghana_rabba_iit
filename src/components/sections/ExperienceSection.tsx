"use client";

import { useState } from "react";
import { Briefcase, Calendar, ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    title: "Application & Development Intern",
    company: "Cook County Sheriff’s Office, Chicago, IL",
    period: "Sept 2025 – Present",
    description:
      "Building secure, data-driven backend systems and dashboards to enhance operational efficiency at the Sheriff’s Office.",
    skills: [
      "Spring Boot",
      "Kafka",
      "H2 Database",
      "JPA/Hibernate",
      "REST APIs",
      "Testcontainers",
      "Postman",
      "Maven",
      "AWS Lambda",
      "Docker",
    ],
    details: [
      "Implemented a Kafka consumer microservice for real-time incentive transaction processing and synchronization.",
      "Developed RESTful Spring Boot APIs integrating external Incentive API with internal systems for secure balance tracking.",
      "Configured H2 database and JPA repositories for local persistence and lightweight performance testing.",
      "Automated integration tests with Testcontainers, achieving 100 % reproducible CI/CD pipelines.",
      "Deployed internal services via AWS Lambda, optimizing API response latency by 30 %.",
      "Enhanced API documentation with Swagger UI and Postman collections.",
      "Collaborated in weekly architecture review sessions to align development with compliance and data-governance policies.",
    ],
  },
  {
    title: "Teaching Assistant",
    company: "Illinois Institute of Technology, Chicago IL",
    period: "Jan 2025 – Present",
    description:
      "Assisting in course delivery, grading, and academic mentorship for foundational and advanced Computer Science subjects under IIT faculty.",
    skills: [
      "Information Security (CS459)",
      "Data Structures & Algorithms (CS331)",
      "Advanced Database Organization (CS525)",
      "Python",
      "C",
      "SQL",
      "Grading Automation",
      "Academic Mentorship",
    ],
    details: [
      "Conducted weekly coding and problem-solving sessions for 70 + students in C, Python, and SQL.",
      "Built grading automation scripts reducing manual workload by 40 %.",
      "Prepared and reviewed lab assignments, projects, and midterm solutions.",
      "Collaborated with Professors Sajad Meisami and Xialang Wang to streamline course operations.",
      "Mentored students on debugging, algorithm design, and data-structure optimization.",
    ],
  },
  {
    title: "Founder & Lead Engineer",
    company: "BioFuse AI – Intelligent Regenerative Implants",
    period: "Mar 2024 – Present",
    description:
      "Leading R&D of AI-integrated regenerative implants leveraging biosensors, predictive modeling, and 4D-printed hydrogels for personalized health restoration.",
    skills: [
      "Predictive Modeling",
      "AI-Driven Health Systems",
      "AutoCAD Design",
      "IoT Integration",
      "Embedded Systems",
      "Entrepreneurship",
      "Kaplan Innovation Studio Collaboration",
    ],
    details: [
      "Designed AI-driven biosensor pipeline connecting live physiological data to predictive health models.",
      "Prototyped 4D-printed hydrogel-based implant structures with embedded IoT telemetry.",
      "Developed MVP architecture integrating neuromorphic chips for adaptive healing feedback.",
      "Coordinated design sessions and prototype validation with IIT’s Kaplan Innovation Studio.",
      "Led a multidisciplinary team of engineers, designers, and researchers toward MVP readiness and grant proposals.",
    ],
  },
  {
    title: "AI Research Intern / Project Lead",
    company: "AgriType Research Lab & Independent Research",
    period: "2023 – 2024",
    description:
      "Developed AI and computer-vision solutions for sustainable agriculture and infrastructure analytics.",
    skills: [
      "TensorFlow Lite",
      "YOLOv7",
      "OpenCV",
      "Raspberry Pi",
      "Edge AI",
      "Python",
      "MLOps",
      "Image Processing",
    ],
    details: [
      "Trained YOLOv7 models for multi-class road-damage detection achieving > 93 % mAP accuracy.",
      "Built TensorFlow Lite models deployed on Raspberry Pi for real-time soil and crop-health assessment.",
      "Implemented an MQTT-based edge pipeline for offline data capture and cloud synchronization.",
      "Developed custom OpenCV preprocessing layers improving model accuracy by 12 %.",
      "Recognized for innovation in AI-powered AgriTech (AgriType Initiative).",
    ],
  },
];

export const ExperienceSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openDetails, setOpenDetails] = useState<number | null>(null);

  const toggleCard = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
    setOpenDetails(null);
  };
  const toggleDetails = (i: number) =>
    setOpenDetails(openDetails === i ? null : i);

  return (
    <section id="experience" className="min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* header */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional journey and key contributions
          </p>
        </div>

        {/* subtle metallic timeline */}
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-[1px] bg-blue-accent/10 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div
                key={i}
                className="relative metallic-card rounded-xl p-6 hover-lift hover-glow transition-all duration-300"
              >
                {/* tiny dot */}
                <div className="absolute left-[13px] w-3 h-3 bg-blue-accent/30 rounded-full hidden md:block" />

                {/* header row */}
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleCard(i)}
                >
                  <div>
                    <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                    <div className="flex items-center gap-2 text-blue-accent">
                      <Briefcase className="h-4 w-4" />
                      <span className="font-semibold">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{exp.period}</span>
                    <ChevronDown
                      className={cn(
                        "ml-2 h-5 w-5 text-blue-accent transition-transform",
                        openIndex === i && "rotate-180"
                      )}
                    />
                  </div>
                </div>

                {/* expand 1 – skills */}
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-500",
                    openIndex === i ? "max-h-[1000px] mt-4" : "max-h-0"
                  )}
                >
                  <p className="text-foreground/80 mb-4 mt-2 leading-relaxed">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {exp.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-accent/20 border border-blue-accent rounded-full text-sm font-medium hover:scale-105 transition-transform"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* nested dropdown */}
                  <div
                    className="cursor-pointer flex items-center gap-2 text-blue-accent font-semibold mt-2"
                    onClick={() => toggleDetails(i)}
                  >
                    <ChevronRight
                      className={cn(
                        "h-5 w-5 transition-transform",
                        openDetails === i && "rotate-90"
                      )}
                    />
                    <span>What I Did</span>
                  </div>

                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-500",
                      openDetails === i ? "max-h-[800px] mt-3" : "max-h-0"
                    )}
                  >
                    <ul className="list-decimal list-inside text-sm text-foreground/80 space-y-2 pl-4">
                      {exp.details.map((point, n) => (
                        <li key={n}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
