
import { motion } from "framer-motion";

function About() {
    return (
        <section id="about" className="py-28 px-6 bg-[#0d1320]">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
                        Get to know me
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-10">
                        About Me<span className="text-blue-500">.</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center">

                        <div>
                            <p className="text-gray-300 text-lg leading-relaxed mb-6">
                                I'm an Information Technology undergraduate at the
                                University of Moratuwa, passionate about building
                                modern software solutions and solving real-world problems.
                            </p>

                            <p className="text-gray-400 leading-relaxed mb-6">
                                My interests include full-stack development, backend
                                engineering, REST APIs, database design, and software
                                architecture. I enjoy exploring new technologies and
                                turning ideas into practical applications.
                            </p>

                            <p className="text-gray-400 leading-relaxed">
                                I'm continuously developing my technical skills through
                                university projects, collaborative development, and
                                hands-on learning.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-5">

                            <div className="bg-[#151e2e] border border-gray-800 rounded-xl p-6">
                                <h3 className="text-3xl font-bold text-blue-400 mb-2">
                                    2028
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Expected Graduation
                                </p>
                            </div>

                            <div className="bg-[#151e2e] border border-gray-800 rounded-xl p-6">
                                <h3 className="text-3xl font-bold text-blue-400 mb-2">
                                    Full-Stack
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Development Focus
                                </p>
                            </div>

                            <div className="bg-[#151e2e] border border-gray-800 rounded-xl p-6 col-span-2">
                                <h3 className="text-xl font-bold text-white mb-2">
                                    Always Learning
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Exploring software engineering, emerging technologies,
                                    and better ways to build reliable applications.
                                </p>
                            </div>

                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

export default About;
