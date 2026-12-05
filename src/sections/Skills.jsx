
import { motion } from "framer-motion";
import { Code2, Database, Globe2, Server } from "lucide-react";
import {
    siCss,
    siDocker,
    siDotnet,
    siGit,
    siGithub,
    siHtml5,
    siJavascript,
    siMysql,
    siPostgresql,
    siPostman,
    siReact,
    siSharp,
    siSpring,
    siTailwindcss
} from "simple-icons";

const skillGroups = [
    {
        title: "Frontend Development",
        skills: [
            ["HTML", siHtml5],
            ["CSS", siCss],
            ["JavaScript", siJavascript],
            ["React.js", siReact],
            ["Tailwind CSS", siTailwindcss]
        ]
    },
    {
        title: "Backend Development",
        skills: [
            ["Java", Code2],
            ["Spring Boot", siSpring],
            ["C#", siSharp],
            [".NET", siDotnet],
            ["REST APIs", Globe2]
        ]
    },
    {
        title: "Databases",
        skills: [
            ["PostgreSQL", siPostgresql],
            ["SQL Server", Server],
            ["MySQL", siMysql]
        ]
    },
    {
        title: "Tools & Technologies",
        skills: [
            ["Git", siGit],
            ["GitHub", siGithub],
            ["Docker", siDocker],
            ["Postman", siPostman],
            ["VS Code", Code2]
        ]
    }
];

function SkillIcon({ icon }) {
    if (icon.path) {
        return (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-4 h-4 shrink-0"
                fill="currentColor"
            >
                <path d={icon.path} />
            </svg>
        );
    }

    const Icon = icon;
    return <Icon aria-hidden="true" className="w-4 h-4 shrink-0" />;
}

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
                                {group.skills.map(([skill, icon]) => (
                                    <span
                                        key={skill}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm hover:bg-blue-500/20 transition"
                                    >
                                        <SkillIcon icon={icon} />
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
