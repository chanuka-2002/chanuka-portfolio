
import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import mainScreen from "./Components/MainScreen.png";
import adminScreen from "./Components/AdminScreen.png";
import courierScreen from "./Components/CourierScreen.png";
import customerScreen from "./Components/Customer.png";
import ubeMainScreen from "./Components/UBEMain.png";
import ubeCustomerScreen from "./Components/UBECustomer.png";

const swiftDropScreens = [
    { name: "Main", image: mainScreen },
    { name: "Admin", image: adminScreen },
    { name: "Courier", image: courierScreen },
    { name: "Customer", image: customerScreen },
];

const ubeScreens = [
    { name: "Main", image: ubeMainScreen },
    { name: "Customer", image: ubeCustomerScreen },
];

function ProjectGallery({ screens, projectName }) {
    const galleryRef = useRef(null);
    const [activeScreen, setActiveScreen] = useState(0);

    const showScreen = (index) => {
        const nextIndex = (index + screens.length) % screens.length;
        setActiveScreen(nextIndex);
        galleryRef.current?.children[nextIndex]?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
        });
    };

    const handleWheel = (event) => {
        const gallery = galleryRef.current;
        if (!gallery || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
        event.preventDefault();
        gallery.scrollLeft += event.deltaY;
    };

    const handleScroll = () => {
        const gallery = galleryRef.current;
        if (!gallery) return;
        const center = gallery.scrollLeft + gallery.clientWidth / 2;
        let nearest = 0;
        let distance = Infinity;
        Array.from(gallery.children).forEach((child, index) => {
            const childCenter = child.offsetLeft + child.offsetWidth / 2;
            if (Math.abs(childCenter - center) < distance) {
                nearest = index;
                distance = Math.abs(childCenter - center);
            }
        });
        setActiveScreen(nearest);
    };

    return (
        <div className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-gray-700 bg-[#080b11] shadow-xl shadow-black/20">
                <div className="flex items-center gap-1.5 border-b border-gray-800 bg-[#10141d] px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-gray-600" />
                    <span className="h-2 w-2 rounded-full bg-gray-600" />
                    <span className="h-2 w-2 rounded-full bg-gray-600" />
                    <span className="ml-3 truncate text-[10px] text-gray-500">{projectName} · {screens[activeScreen].name}</span>
                </div>
                    <div
                        ref={galleryRef}
                        onWheel={handleWheel}
                        onScroll={handleScroll}
                        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        aria-label={`${projectName} screenshots. Scroll horizontally or use the screen buttons.`}
                    >
                        {screens.map((screen) => (
                            <div key={screen.name} className="w-full shrink-0 snap-center">
                                <img
                                    src={screen.image}
                                    alt={`${projectName} ${screen.name} screen`}
                                    className="block aspect-[16/10] w-full object-contain bg-[#080b11]"
                                />
                            </div>
                        ))}
                    </div>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3">
                <button onClick={() => showScreen(activeScreen - 1)} aria-label="Previous screenshot" className="rounded-lg border border-gray-700 p-2 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300">
                    <ChevronLeft size={18} />
                </button>
                <div className="flex flex-wrap justify-center gap-2">
                    {screens.map((screen, index) => (
                        <button
                            key={screen.name}
                            onClick={() => showScreen(index)}
                            aria-pressed={activeScreen === index}
                            className={`rounded-full px-3 py-1.5 text-xs transition ${activeScreen === index ? "bg-cyan-400/15 text-cyan-300 ring-1 ring-cyan-400/50" : "bg-[#111827] text-gray-400 hover:text-white"}`}
                        >
                            {screen.name}
                        </button>
                    ))}
                </div>
                <button onClick={() => showScreen(activeScreen + 1)} aria-label="Next screenshot" className="rounded-lg border border-gray-700 p-2 text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300">
                    <ChevronRight size={18} />
                </button>
            </div>
        </div>
    );
}

const projects = [
    {
        id: "swiftdrop",
        github: "https://github.com/Nyxora10/nyxora-swiftdrop",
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
        github: "https://github.com/orgs/SkyteIT/repositories",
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
                            {project.id === "swiftdrop" || project.id === "sharemind-ube" ? (
                                <ProjectGallery
                                    screens={project.id === "swiftdrop" ? swiftDropScreens : ubeScreens}
                                    projectName={project.name}
                                />
                            ) : (
                                <div className="min-h-[280px] rounded-2xl border border-gray-800 bg-[#111827] flex items-center justify-center">
                                    <p className="text-gray-500 text-sm">Project screenshot coming soon</p>
                                </div>
                            )}

                            <div>
                                <p className="text-blue-400 text-sm font-semibold mb-3">
                                    PROJECT {project.number}
                                </p>

                                <div className="mb-2 flex flex-wrap items-center gap-3">
                                    <h2 className="text-3xl md:text-4xl font-bold">
                                        {project.name}
                                    </h2>
                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-700 px-3 py-1.5 text-sm text-gray-400 transition hover:border-blue-400/60 hover:text-blue-400"
                                        >
                                            GitHub
                                            <ArrowUpRight size={15} />
                                        </a>
                                    )}
                                </div>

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
