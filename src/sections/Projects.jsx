
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
    {
        id: "sharemind-ube",
        title: "ShareMind UBE",
        category: "Unified Booking Engine",
        description:
            "A unified booking platform designed to bring accommodation, activities, restaurants, events, and other booking services together.",
        technologies: ["React", "ASP.NET", "TypeScript", "Material UI", "Clean Architecture"],
        github: "https://github.com/orgs/SkyteIT/repositories",
        status: "Ongoing"
    },
    {
        id: "swiftdrop",
        title: "SwiftDrop",
        category: "Enterprise Delivery Platform",
        description:
            "A courier and delivery management platform built with a microservices architecture, featuring authentication, API gateway security, and parcel management.",
        technologies: ["Java", "Spring Boot", "Next.js", "Spring Cloud", "PostgreSQL", "Docker"],
        github: "https://github.com/Nyxora10/nyxora-swiftdrop",
        status: "Ongoing"
    },
    {
        id: "trustlens-lk",
        title: "TrustLens LK",
        category: "AI-Assisted Scam Intelligence",
        description:
            "A scam decision-support and threat intelligence platform designed to help users identify suspicious content, with Sinhala, English, and Singlish language support.",
        technologies: ["AI/ML", "Python", "Web Development", "Threat Intelligence"],
        github: "#",
        status: "Hackathon Project"
    }
];

function Projects() {
    return (
        <section id="projects" className="bg-[#0d1320] px-4 py-20 sm:px-6 sm:py-28">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
                        What I've Built
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Featured Projects<span className="text-blue-500">.</span>
                    </h2>

                    <p className="text-gray-400 max-w-2xl mb-12">
                        A selection of projects that reflect my interests in
                        software engineering, full-stack development, and AI.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.article
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex flex-col rounded-2xl border border-gray-800 bg-[#111a29] p-5 transition hover:border-blue-500/50 sm:p-7"
                        >
                            <p className="text-blue-400 text-sm mb-3">
                                {project.category}
                            </p>

                            <h3 className="text-2xl font-bold text-white mb-4">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 leading-relaxed mb-6 flex-grow">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-7">
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="text-xs px-3 py-1.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-800 pt-5">
                                <span className="text-gray-500 text-sm">
                                    {project.status}
                                </span>

                                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                                    <Link
                                        to={`/projects#${project.id}`}
                                        className="flex items-center gap-2 text-white hover:text-blue-400 transition text-sm"
                                    >
                                        Details
                                        <ArrowUpRight size={16} />
                                    </Link>

                                    {project.github !== "#" && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition text-sm"
                                        >
                                            GitHub
                                            <ArrowUpRight size={16} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Projects;
