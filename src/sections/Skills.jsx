
import { motion } from "framer-motion";

const skillGroups = [
    {
        title: "Frontend Development",
        skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"]
    },
    {
        title: "Backend Development",
        skills: ["Java", "Spring Boot", "C#", ".NET", "REST APIs"]
    },
    {
        title: "Databases",
        skills: ["PostgreSQL", "SQL Server", "MySQL"]
    },
    {
        title: "Tools & Technologies",
        skills: ["Git", "GitHub", "Docker", "Postman", "VS Code"]
    }
];

function Skills() {
    return (
        <section id="skills" className="py-28 px-6 bg-[#090d16]">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
                        What I Work With
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Technical Skills<span className="text-blue-500">.</span>
                    </h2>

                    <p className="text-gray-400 max-w-5xl mb-12">
                        Technologies and tools I use to build applications,
                        develop backend systems, and solve software engineering problems.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {skillGroups.map((group, index) => (
                        <motion.div
                            key={group.title}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-[#111a29] border border-gray-800 rounded-2xl p-7 hover:border-blue-500/50 transition"
                        >
                            <h3 className="text-xl font-semibold text-white mb-6">
                                {group.title}
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {group.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm hover:bg-blue-500/20 transition"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Skills;
