
import { motion } from "framer-motion";
import { ArrowLeft, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";

const activities = [
    {
        id: "devthon",
        number: "01",
        name: "Devthon 2.0",
        category: "Web Development Competition",
        role: "Chairperson",
        description:
            "Devthon 2.0 was a web development competition organized by the Leo Club of University of Moratuwa in collaboration with the Rotaract Club of University of Moratuwa and the Leo Club of SLTC.",
        contributions: [
            "Served as the Chairperson of the organizing team.",
            "Contributed to organizing and coordinating the competition.",
            "Collaborated with partner organizations to support the event.",
        ],
        achievements: [
            "Selected for the Most Outstanding Achievers list – April 2025.",
            "Best Joint Project with a non-Leo organization – Leo District 306 A2, 15 June 2025.",
        ],
    },
    {
        id: "skillsprint-phase-2",
        number: "02",
        name: "SkillSprint Phase 2 – Web3Ceylon × RotaractMora",
        category: "Web3Ceylon × RotaractMora",
        role: "Project Co-Chairperson",
        description:
            "SkillSprint Phase 2 was organized by the Rotaract Club of University of Moratuwa in collaboration with Web3Ceylon.",
        contributions: [
            "Co-led the planning, coordination, and execution of SkillSprint Phase 2.",
            "Demonstrated leadership, professionalism, and teamwork throughout the project.",
            "Contributed to community development through collaborative learning and engagement.",
        ],
        achievements: [
            "Received a Letter of Appreciation for outstanding contributions as Project Co-Chairperson during the Rotary International year 2025–2026.",
        ],
    },
    {
        id: "slrmun-2025",
        number: "03",
        name: "SLRMUN 2025",
        category: "Model United Nations",
        role: "Organizing Committee Member",
        description:
            "Contributed to the successful execution of SLRMUN 2025 through teamwork, coordination, professionalism, and dedication.",
        contributions: [
            "Supported the planning and execution of SLRMUN 2025.",
            "Contributed through teamwork, coordination, professionalism, and dedication.",
        ],
        achievements: [
            "Received a Letter of Appreciation for valuable contributions during the Rotary International year 2024–2025.",
        ],
    },
    {
        id: "university-football-team",
        number: "04",
        name: "University of Moratuwa Football Team",
        category: "Sports & Athletics",
        role: "University Football Player",
        duration: "2024 – Present",
        description:
            "Representing the University of Moratuwa in football since 2024, demonstrating teamwork, discipline, resilience, sportsmanship, and commitment while balancing academic and sporting responsibilities.",
        contributions: [
            "Represented the University of Moratuwa in football since 2024.",
            "Balanced academic responsibilities with ongoing sporting commitments.",
            "Demonstrated teamwork, discipline, resilience, sportsmanship, and commitment.",
        ],
        achievements: [],
    },
];

function VolunteeringPage() {
    return (
        <main className="min-h-screen bg-[#090d16] px-4 pb-20 pt-28 text-white sm:px-6 sm:pt-32 sm:pb-24">
            <div className="mx-auto max-w-5xl">

                <Link
                    to="/"
                    className="mb-10 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-cyan-400"
                >
                    <ArrowLeft size={16} />
                    Back to Home
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-16"
                >
                    <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">
                        Beyond Technology
                    </p>

                    <h1 className="mb-5 text-4xl font-bold md:text-6xl">
                        Volunteering & <span className="text-cyan-400">Leadership.</span>
                    </h1>

                    <p className="max-w-2xl leading-7 text-gray-400">
                        Experiences beyond software development, focused on
                        leadership, collaboration, and contributing to the community.
                    </p>
                </motion.div>

                <div className="space-y-10">
                    {activities.map((activity) => (
                        <motion.section
                            key={activity.id}
                            id={activity.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="scroll-mt-28 rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-10"
                        >
                            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div>
                                    <p className="mb-3 text-sm text-cyan-400">
                                        {activity.number} / {activity.category}
                                    </p>

                                    <h2 className="mb-3 text-3xl font-semibold">
                                        {activity.name}
                                    </h2>

                                    <p className="text-gray-400">
                                        Role: <span className="text-white">{activity.role}</span>
                                    </p>
                                    {activity.duration && (
                                        <p className="mt-2 text-gray-400">
                                            Duration: <span className="text-white">{activity.duration}</span>
                                        </p>
                                    )}
                                </div>

                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                                    <Users className="text-cyan-400" size={22} />
                                </div>
                            </div>

                            <p className="mb-10 max-w-3xl leading-7 text-gray-400">
                                {activity.description}
                            </p>

                            <div className="grid gap-10 md:grid-cols-2">
                                <div>
                                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                                        <Users size={18} className="text-cyan-400" />
                                        Contributions
                                    </h3>

                                    <ul className="space-y-3">
                                        {activity.contributions.map((item, index) => (
                                            <li key={index} className="flex gap-3 text-sm leading-6 text-gray-400">
                                                <span className="text-cyan-400">•</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                                        <Award size={18} className="text-cyan-400" />
                                        Recognition & Achievements
                                    </h3>

                                    <ul className="space-y-3">
                                        {activity.achievements.map((item, index) => (
                                            <li key={index} className="flex gap-3 text-sm leading-6 text-gray-400">
                                                <span className="text-cyan-400">•</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.section>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default VolunteeringPage;
