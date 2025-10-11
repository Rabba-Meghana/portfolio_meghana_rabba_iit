import { useState } from "react";
import { ChevronDown } from "lucide-react";

export const CertificationsSection = () => {
  const certifications = [
    "/1.jpg",
    "/2.jpg",
    "/3.jpg",
    "/4.jpg",
    "/5.jpg",
    "/6.jpg",
    "/7.jpg",
    "/8.jpg",
    "/9.jpg",
    "/10.jpg",
    "/11.jpg"
  ];

  const simulations = [
    {
      title: "Wells Fargo – Software Engineering Virtual Experience",
      image: "/wellsfargo.jpg",
      description: [
        "Developed a backend data model using Java and Spring Boot for transaction management and reconciliation.",
        "Integrated entity relationships and optimized data pipelines for accuracy and performance.",
        "Worked with JSON data streams to simulate financial transaction data processing.",
        "Enhanced debugging and testing workflow to improve runtime efficiency.",
      ],
    },
    {
      title: "Deloitte – Technology Consulting Job Simulation",
      image: "/deloitte.jpg",
      description: [
        "Analyzed client requirements for digital transformation and automation.",
        "Developed workflow automations using Python scripts and Power BI dashboards.",
        "Created visual reports to identify operational bottlenecks.",
        "Delivered recommendations to improve business analytics and automation efficiency.",
      ],
    },
    {
      title: "Boston Consulting Group (BCG) – Generative AI Job Simulation",
      image: "/bcg.jpg",
      description: [
        "Designed a prototype for a Generative AI-driven chatbot to automate insights generation for consulting projects.",
        "Utilized prompt engineering and LLM fine-tuning for custom client query handling.",
        "Explored NLP pipelines for summarization and semantic similarity matching.",
        "Delivered data-driven recommendations using simulated client datasets.",
      ],
    },
    {
      title: "J.P. Morgan Chase – Software Engineering Job Simulation",
      image: "/jpmorgan.jpg",
      description: [
        "Implemented a Spring Boot Kafka consumer to process incentive transactions.",
        "Exposed REST endpoints for real-time analytics on financial transactions.",
        "Created lightweight H2 database models for efficient local testing.",
        "Improved system scalability and response latency under concurrent load.",
      ],
    },
  ];

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section
      id="certifications"
      className="min-h-screen py-20 px-6 bg-gradient-to-b from-[#001F3F] via-[#002B5B] to-[#003366] text-white"
    >
      <div className="container mx-auto max-w-7xl space-y-20">
        {/* ---------- Certifications Section ---------- */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 metallic-text">
            Certifications
          </h2>

          <div className="overflow-x-auto flex gap-8 pb-6 px-4 no-scrollbar snap-x snap-mandatory scroll-smooth">
            {certifications.map((src, index) => (
              <div
                key={index}
                className="min-w-[280px] max-w-[320px] flex-shrink-0 rounded-2xl overflow-hidden shadow-lg shadow-blue-400/40 border border-blue-400/30 snap-center transform transition-transform hover:scale-105"
              >
                <img
                  src={src}
                  alt={`Certification ${index + 1}`}
                  className="object-cover w-full h-56"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Job Simulations Section ---------- */}
        <div id="simulations">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 metallic-text">
            Job Simulations
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {simulations.map((sim, index) => (
              <div
                key={index}
                className="metallic-card bg-gradient-to-br from-blue-900/40 to-blue-800/30 backdrop-blur-xl rounded-2xl overflow-hidden border border-blue-300/30 hover:shadow-lg hover:shadow-blue-400/40 transition-all duration-300"
              >
                <img
                  src={sim.image}
                  alt={sim.title}
                  className="object-cover w-full h-56"
                />
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold">{sim.title}</h3>

                  <button
                    onClick={() =>
                      setExpandedIndex(expandedIndex === index ? null : index)
                    }
                    className="flex items-center gap-2 text-blue-300 hover:text-blue-100 transition-colors"
                  >
                    <span>More Info</span>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        expandedIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedIndex === index && (
                    <ul className="list-disc pl-5 text-blue-100/90 text-sm leading-relaxed space-y-1">
                      {sim.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
