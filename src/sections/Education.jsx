
import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";

const education = [
    {
        institution: "University of Moratuwa",
        qualification: "BSc (Hons) in Information Technology",
        period: "2024 – 2028",
        description:
            "Undergraduate student at the Faculty of Information Technology, developing knowledge in software engineering, programming, and modern computing technologies.",
        icon: GraduationCap
    },
    {
        institution: "Esoft Metro Campus – Kandy",
        qualification: "Diploma in ICT",
        period: "2019",
        description:
            "Completed a Diploma in Information and Communication Technology.",
        icon: BookOpen
    }
];

function Education() {
    return (
        <section id="education" className="py-28 px-6 bg-[#0d1320]">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
                        Academic Background
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
                        Education<span className="text-blue-500">.</span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {education.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.div
                                key={item.institution}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                className="bg-[#111a29] border border-gray-800 rounded-2xl p-8 hover:border-blue-500/50 transition"
                            >
                                <div className="flex items-start justify-between gap-4 mb-6">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                        <Icon size={25} />
                                    </div>

                                    <span className="text-blue-400 text-sm">
                                        {item.period}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3">
                                    {item.qualification}
                                </h3>

                                <p className="text-blue-300 mb-4">
                                    {item.institution}
                                </p>

                                <p className="text-gray-400 leading-relaxed">
                                    {item.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}

export default Education;
