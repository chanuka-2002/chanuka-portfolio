import { motion } from "framer-motion";

const stats = [
    { label: "Expected Graduation", value: "2028" },
    { label: "Development Focus", value: "Full-Stack" },
];

function About() {
    return (
        <section id="about" className="bg-[#0d1320] px-4 py-20 sm:px-6 sm:py-28">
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
                        Get to know me
                    </p>

                    <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl">
                        About Me<span className="text-blue-500">.</span>
                    </h2>
                </motion.div>

                <div className="grid items-start gap-10 md:grid-cols-2 md:gap-14">
                    {/* Story */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6 text-left"
                    >
                        <p className="border-l-2 border-blue-500 pl-5 text-lg leading-relaxed text-gray-200 md:text-xl">
                            I'm an Information Technology undergraduate at the
                            University of Moratuwa, passionate about building
                            modern software solutions and solving real-world problems.
                        </p>

                        <p className="leading-relaxed text-gray-400">
                            My interests include full-stack development, backend
                            engineering, REST APIs, database design, and software
                            architecture. I enjoy exploring new technologies and
                            turning ideas into practical applications.
                        </p>

                        <p className="leading-relaxed text-gray-400">
                            I'm continuously developing my technical skills through
                            university projects, collaborative development, and
                            hands-on learning.
                        </p>
                    </motion.div>

                    {/* Highlights */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.12 }}
                                className="flex flex-col justify-between gap-4 rounded-xl border border-gray-800 bg-[#151e2e] p-6 text-left transition-colors hover:border-blue-500/50"
                            >
                                <p className="text-sm text-gray-400">{stat.label}</p>
                                <h3 className="text-3xl font-bold leading-tight text-blue-400">
                                    {stat.value}
                                </h3>
                            </motion.div>
                        ))}

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.24 }}
                            className="rounded-xl border border-gray-800 bg-[#151e2e] p-6 text-left transition-colors hover:border-blue-500/50 sm:col-span-2"
                        >
                            <h3 className="mb-2 text-xl font-bold text-white">
                                Always Learning
                            </h3>
                            <p className="text-sm leading-relaxed text-gray-400">
                                Exploring software engineering, emerging technologies,
                                and better ways to build reliable applications.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;