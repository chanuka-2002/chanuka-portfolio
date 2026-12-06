import { motion } from "framer-motion";
import uomLogo from "./Education/Images/uom.png";
import esoftLogo from "./Education/Images/ESOFT.jpg";

const education = [
    {
        institution: "University of Moratuwa",
        qualification: "BSc (Hons) in Information Technology",
        faculty: "Faculty of Information Technology",
        period: "2024 – 2028 (Expected)",
        status: "Currently Pursuing",
        logo: uomLogo,
        ongoing: true,
    },
    {
        institution: "ESOFT Metro Campus – Kandy",
        qualification: "Diploma in ICT",
        period: "2019",
        status: "Completed",
        logo: esoftLogo,
        ongoing: false,
    },
];

function Education() {
    return (
        <section id="education" className="bg-[#0d1320] px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-7xl">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-12 text-left"
                >
                    <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
                        Academic Background
                    </p>

                    <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                        Education<span className="text-blue-500">.</span>
                    </h2>
                </motion.div>

                {/* Cards */}
                <div className="grid items-stretch gap-6 md:grid-cols-2">
                    {education.map((item, index) => (
                        <motion.div
                            key={item.institution}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className="flex h-full flex-col gap-5 rounded-2xl border border-gray-800 bg-[#111a29] p-6 text-left transition-colors hover:border-blue-500/50 hover:bg-white/[0.02] sm:flex-row sm:items-start sm:gap-6 md:p-8"
                        >
                            {/* Logo */}
                            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white p-3 sm:h-24 sm:w-24">
                                <img
                                    src={item.logo}
                                    alt={`${item.institution} logo`}
                                    className="h-full w-full object-contain"
                                    loading="lazy"
                                />
                            </div>

                            {/* Details */}
                            <div className="flex min-w-0 flex-1 flex-col self-stretch">
                                <h3 className="mb-2 text-xl font-bold leading-snug text-white md:text-2xl">
                                    {item.institution}
                                </h3>

                                <p className="mb-1 font-medium leading-snug text-blue-300">
                                    {item.qualification}
                                </p>

                                {item.faculty && (
                                    <p className="text-sm leading-relaxed text-gray-400">
                                        {item.faculty}
                                    </p>
                                )}

                                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                                    {item.period}
                                </p>

                                {/* Status pinned to the bottom so both cards line up */}
                                <div className="mt-auto pt-5">
                                    <span
                                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                                            item.ongoing
                                                ? "bg-blue-500/10 text-blue-400"
                                                : "bg-emerald-500/10 text-emerald-400"
                                        }`}
                                    >
                                        <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Education;