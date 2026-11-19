
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";
import profileImage from "../assets/portfolio.png";

function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden px-6 pt-24"
        >
            <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">

                    {/* Left: Introduction */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500/20 bg-green-500/10 mb-8">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span className="text-green-400 text-sm">
                                Open to Software Engineering Opportunities
                            </span>
                        </div>

                        <p className="text-blue-400 font-medium mb-4 tracking-widest uppercase text-sm">
                            Hello, I'm
                        </p>

                        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight whitespace-nowrap">
                            Chanuka<span className="text-blue-500"> Bandara.</span>
                        </h1>

                        <h2 className="text-2xl md:text-3xl text-gray-300 mt-6 font-semibold">
                            Full-Stack Developer
                        </h2>

                        <p className="text-blue-400 text-base md:text-lg mt-2 font-medium">
                            Faculty of Information Technology · University of Moratuwa
                        </p>

                        <p className="text-gray-400 text-lg leading-relaxed mt-6 max-w-2xl">
                            I build modern web applications, scalable backend systems,
                            and meaningful digital experiences using modern technologies.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-10">
                            <a
                                href="#projects"
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3 rounded-lg font-medium transition"
                            >
                                Explore My Work
                                <ArrowUpRight size={18} />
                            </a>

                            <a
                                href="#contact"
                                className="flex items-center gap-2 border border-gray-700 hover:border-blue-500 text-white px-7 py-3 rounded-lg transition"
                            >
                                Contact Me
                                <ArrowDown size={18} />
                            </a>
                        </div>


                    </motion.div>

                    {/* Right: Profile Photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-[400px] lg:h-[490px]">

                            {/* Background glow */}
                            <div className="absolute inset-0 bg-blue-600/20 rounded-3xl blur-3xl" />

                            {/* Photo frame */}
                            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-blue-500/30 shadow-2xl shadow-blue-900/20">
                                <img
                                    src={profileImage}
                                    alt="Chanuka Bandara"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default Hero;
