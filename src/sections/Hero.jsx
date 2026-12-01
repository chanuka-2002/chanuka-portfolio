
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";
import profileImage from "../assets/portfolio.png";

function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden px-4 pb-12 pt-28 sm:px-6 sm:pt-24"
        >
            <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto w-full relative z-10">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

                    {/* Left: Introduction */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-3 py-2 sm:mb-8 sm:px-4">
                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                            <span className="text-xs leading-5 text-green-400 sm:text-sm">
                                Open to Software Engineering Opportunities
                            </span>
                        </div>

                        <p className="text-blue-400 font-medium mb-4 tracking-widest uppercase text-sm">
                            Hello, I'm
                        </p>

                        <h1 className="whitespace-nowrap text-4xl font-bold leading-tight text-white sm:text-5xl md:text-7xl">
                            Chanuka<span className="text-blue-500"> Bandara.</span>
                        </h1>

                        <h2 className="mt-5 text-2xl font-semibold text-gray-300 sm:mt-6 md:text-3xl">
                            Full-Stack Developer
                        </h2>

                        <p className="mt-2 text-base font-medium leading-7 text-blue-400 md:text-lg">
                            Faculty of Information Technology · University of Moratuwa (UG)
                        </p>

                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-400 sm:mt-6 sm:text-lg">
                            I build modern web applications, scalable backend systems,
                            and meaningful digital experiences using modern technologies.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
                            <a
                                href="#projects"
                                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700 sm:px-7"
                            >
                                Explore My Work
                                <ArrowUpRight size={18} />
                            </a>

                            <a
                                href="#contact"
                                className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 px-6 py-3 text-white transition hover:border-blue-500 sm:px-7"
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
                        <div className="relative h-[360px] w-[min(100%,18rem)] sm:h-96 sm:w-80 lg:h-[490px] lg:w-[400px]">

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
