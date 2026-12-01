
import { motion } from "framer-motion";
import { ArrowLeft, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
    {
        id: "swiftdrop",
        number: "01",
        name: "SwiftDrop",
        category: "Enterprise Delivery Platform",
        description:
            "A microservices-based delivery management platform designed to streamline parcel operations, courier management, and delivery workflows.",
        technologies: [
            "Java", "Spring Boot", "Spring Cloud Gateway",
            "PostgreSQL", "Next.js", "React", "TypeScript", "Docker",
        ],
        contributions: [
            "Implemented courier profile and availability management.",
            "Worked on API Gateway perimeter security and role-based access control.",
            "Contributed to shared frontend architecture and reusable components.",
        ],
    },
    {
        id: "sharemind-ube",
        number: "02",
        name: "ShareMind UBE",
        category: "Unified Booking Engine",
        description:
            "A unified booking platform that brings multiple service categories together, allowing users to discover and book services through a single system. Categories include accommodation, activities, restaurants, events, packages, car rentals, and equipment.",
        technologies: [
            "React", "Vite", "TypeScript", "Material UI",
            "C#", ".NET", "Entity Framework Core", "SQL Server",
        ],
        contributions: [
            "Contributed to the landing page and service listing experience.",
            "Worked on frontend development using React, TypeScript, and Material UI.",
            "Explored API development within a Clean Architecture backend.",
        ],
    },
];

function ProjectsPage() {
    return (
        <main className="min-h-screen bg-[#090d16] px-4 pb-20 pt-28 text-white sm:px-6 sm:pt-32 sm:pb-24">
            <div className="max-w-6xl mx-auto">
                <div>
                    <Link
                        to="/"
                        className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-400"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>
                </div>
                <div className="mb-16">
                    <p className="text-blue-400 text-sm font-semibold tracking-widest uppercase mb-3">
                        My Work
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-5">
                        Projects<span className="text-blue-500">.</span>
                    </h1>

                    <p className="text-gray-400 max-w-2xl text-lg leading-relaxed">
                        A collection of projects I've worked on, exploring
                        software engineering, full-stack development, and
                        practical problem-solving.
                    </p>
                </div>

                <div className="space-y-20">
                    {projects.map((project) => (
                        <motion.section
                            key={project.id}
                            id={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="grid grid-cols-1 lg:grid-cols-2 gap-10 border-t border-gray-800 pt-10 scroll-mt-28"
                        >
                            <div className="min-h-[280px] rounded-2xl border border-gray-800 bg-[#111827] flex items-center justify-center">
                                <p className="text-gray-500 text-sm">
                                    Project screenshot coming soon
                                </p>
                            </div>

                            <div>
                                <p className="text-blue-400 text-sm font-semibold mb-3">
                                    PROJECT {project.number}
                                </p>

                                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                                    {project.name}
                                </h2>

                                <p className="text-gray-400 mb-6">
                                    {project.category}
                                </p>

                                <p className="text-gray-300 leading-relaxed mb-7">
                                    {project.description}
                                </p>

                                <h3 className="text-white font-semibold mb-3">
                                    My Contributions
                                </h3>

                                <ul className="space-y-3 mb-7">
                                    {project.contributions.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex gap-3 text-gray-400 text-sm leading-relaxed"
                                        >
                                            <span className="text-blue-400">▹</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <h3 className="text-white font-semibold mb-3">
                                    Technologies
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1.5 rounded-lg bg-[#111827] border border-gray-800 text-gray-300 text-xs"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.section>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default ProjectsPage;
