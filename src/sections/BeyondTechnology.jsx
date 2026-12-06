
import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import devthonAwardImage from "./BeyondTheTech/Images/DevthonAward.jpeg";
import devthonCeremonyImage from "./BeyondTheTech/Images/DevthonCeramony.jpeg";
import devthonCertificateImage from "./BeyondTheTech/Images/DevthonCertificate.jpeg";
import devthonMomImage from "./BeyondTheTech/Images/DevthonMoM.jpeg";
import skillSprintOcImage from "./BeyondTheTech/Images/SkillSprintOc.jpeg";
import skillSprintRtrImage from "./BeyondTheTech/Images/SkillSprintRTR.png";
import skillSprintWeb3CeylonImage from "./BeyondTheTech/Images/SkillSprintWeb3Ceylon.png";
import slrmunImage from "./BeyondTheTech/Images/SLRMUN.jpeg";
import footballNameCardImage from "./BeyondTheTech/Images/FootballNameCard.jpeg";
import uomFootballImage from "./BeyondTheTech/Images/UomFootball.jpeg";

const activities = [
    {
        id: "devthon",
        title: "Devthon 2.0 – Web Development Competition",
        organization: "Leo Club of University of Moratuwa",
        collaborators:
            "Rotaract Club of University of Moratuwa and Leo Club of SLTC",
        role: "Chairperson",
        description:
            "Led the planning, coordination, and execution of a web development competition, promoting innovation, teamwork, and technical excellence.",
        year: "2025",
        images: [
            devthonCeremonyImage,
            devthonAwardImage,
            devthonCertificateImage,
            devthonMomImage,
        ],
    },
    {
        id: "skillsprint-phase-2",
        title: "SkillSprint Phase 2 – Web3Ceylon × RotaractMora",
        organization: "Rotaract Club of University of Moratuwa",
        collaborators: "Web3Ceylon",
        role: "Project Co-Chairperson",
        description:
            "Co-led the planning, coordination, and execution of SkillSprint Phase 2, demonstrating leadership, professionalism, teamwork, and commitment to community development.",
        recognition:
            "Received a Letter of Appreciation for outstanding contributions as Project Co-Chairperson during the Rotary International year 2025–2026.",
        year: "2025",
        images: [skillSprintWeb3CeylonImage, skillSprintRtrImage, skillSprintOcImage],
    },
    {
        id: "university-football-team",
        title: "University of Moratuwa Football Team",
        organization: "University of Moratuwa",
        role: "University Football Player",
        category: "Sports & Athletics",
        description:
            "Representing the University of Moratuwa in football since 2024, demonstrating teamwork, discipline, resilience, sportsmanship, and commitment while balancing academic and sporting responsibilities.",
        year: "2024 – Present",
        images: [footballNameCardImage, uomFootballImage],
    },
    {
        id: "slrmun-2025",
        title: "SLRMUN 2025",
        organization: "Rotaract Club of University of Moratuwa",
        role: "Organizing Committee Member",
        description:
            "Contributed to the successful execution of SLRMUN 2025 through teamwork, coordination, professionalism, and dedication.",
        recognition:
            "Received a Letter of Appreciation for valuable contributions during the Rotary International year 2024–2025.",
        year: "2025",
        images: [slrmunImage],
    },
];

// Individual Activity Image Gallery
function ActivityImageGallery({ activity }) {
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const images = activity.images ?? [];

    const showPreviousImage = () => {
        setActiveImageIndex(
            (currentIndex) =>
                (currentIndex - 1 + images.length) % images.length
        );
    };

    const showNextImage = () => {
        setActiveImageIndex(
            (currentIndex) =>
                (currentIndex + 1) % images.length
        );
    };

    return (
        <div className="relative flex aspect-[16/9] w-full shrink-0 items-center justify-center overflow-hidden border-b border-gray-800 bg-[#111a29]">

            {/* Activity Image */}
            {images.length > 0 && (
                <img
                    src={images[activeImageIndex]}
                    alt={`${activity.title} image ${activeImageIndex + 1}`}
                    className="absolute inset-0 h-full w-full object-contain object-center"
                />
            )}

            {/* Image Navigation */}
            {images.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={showPreviousImage}
                        aria-label="Previous image"
                        className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-blue-500"
                    >
                        <ArrowLeft size={16} />
                    </button>

                    <button
                        type="button"
                        onClick={showNextImage}
                        aria-label="Next image"
                        className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-blue-500"
                    >
                        <ArrowRight size={16} />
                    </button>

                    {/* Image Indicators */}
                    <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5">
                        {images.map((_, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setActiveImageIndex(index)}
                                aria-label={`Show image ${index + 1}`}
                                aria-current={
                                    activeImageIndex === index
                                        ? "true"
                                        : undefined
                                }
                                className={`h-1.5 rounded-full transition-all ${
                                    activeImageIndex === index
                                        ? "w-5 bg-blue-400"
                                        : "w-1.5 bg-gray-400"
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

function BeyondTechnology() {
    const carouselRef = useRef(null);

    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    // Update Carousel Navigation
    const updateNavigation = useCallback(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        setCanScrollLeft(carousel.scrollLeft > 2);

        setCanScrollRight(
            carousel.scrollLeft + carousel.clientWidth <
                carousel.scrollWidth - 2
        );
    }, []);

    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        updateNavigation();

        const resizeObserver = new ResizeObserver(updateNavigation);

        resizeObserver.observe(carousel);

        Array.from(carousel.children).forEach((card) =>
            resizeObserver.observe(card)
        );

        return () => resizeObserver.disconnect();
    }, [updateNavigation]);

    // Horizontal Card Navigation
    const scrollCarousel = (direction) => {
        const carousel = carouselRef.current;
        const firstCard = carousel?.firstElementChild;

        if (!carousel || !firstCard) return;

        const cardWidth = firstCard.getBoundingClientRect().width;

        const gap =
            Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;

        carousel.scrollBy({
            left: direction * (cardWidth + gap),
            behavior: "smooth",
        });
    };

    return (
        <section
            id="beyond"
            className="overflow-hidden bg-[#0d1320] px-4 py-20 sm:px-6 sm:py-28"
        >
            <div className="mx-auto max-w-7xl">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-10 flex flex-wrap items-end justify-between gap-5"
                >
                    <div>
                        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
                            Leadership, Sports & Community
                        </p>

                        <h2 className="text-4xl font-bold text-white md:text-5xl">
                            Beyond the Technology
                            <span className="text-blue-500">.</span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-gray-400">
                            Technology is only one part of my journey.
                            I also value leadership, teamwork, volunteering,
                            and making a positive contribution to the community.
                        </p>
                    </div>

                    {/* Carousel Navigation Buttons */}
                    <div
                        className="flex gap-2"
                        aria-label="Activity carousel controls"
                    >
                        <button
                            type="button"
                            onClick={() => scrollCarousel(-1)}
                            disabled={!canScrollLeft}
                            aria-label="Previous activities"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-700 disabled:hover:text-gray-300"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        <button
                            type="button"
                            onClick={() => scrollCarousel(1)}
                            disabled={!canScrollRight}
                            aria-label="Next activities"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-700 disabled:hover:text-gray-300"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </motion.div>

                {/* Activity Cards Carousel */}
                <div
                    ref={carouselRef}
                    onScroll={updateNavigation}
                    className="-mx-4 flex snap-x snap-mandatory items-stretch gap-5 overflow-x-auto overscroll-x-contain px-4 pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:gap-6 sm:px-6 lg:-mx-0 lg:px-0"
                    aria-label="Activity cards. Swipe or use the arrow buttons to browse."
                >
                    {activities.map((activity, index) => (
                        <motion.article
                            key={activity.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.5,
                                delay: index * 0.1,
                            }}
                            className="group flex w-[min(78vw,420px)] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-[#111a29] to-[#0d1320] shadow-lg shadow-black/10 transition hover:border-blue-500/40 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                        >

                            {/* Fixed Size Image Gallery */}
                            <ActivityImageGallery activity={activity} />

                            {/* Card Content */}
                            <Link
                                to={`/volunteering#${activity.id}`}
                                className="flex flex-1 flex-col p-5 sm:p-6"
                            >

                                {/* Role and Year */}
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <span className="text-sm font-medium text-blue-400">
                                        {activity.role}
                                    </span>

                                    <div className="flex shrink-0 items-center gap-2">
                                        {activity.year && (
                                            <span className="rounded-md border border-gray-700 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300">
                                                {activity.year}
                                            </span>
                                        )}

                                        <ArrowUpRight
                                            size={18}
                                            className="text-gray-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                                        />
                                    </div>
                                </div>

                                {/* Activity Title */}
                                <h3 className="mb-3 text-xl font-bold text-white sm:text-2xl">
                                    {activity.title}
                                </h3>

                                {/* Organization */}
                                <p className="mb-3 text-xs leading-relaxed text-blue-300 sm:text-sm">
                                    {activity.organization}
                                </p>

                                {activity.category && (
                                    <p className="mb-3 text-xs leading-relaxed text-gray-400">
                                        {activity.category}
                                    </p>
                                )}

                                {/* Collaborators */}
                                {activity.collaborators && (
                                    <p className="mb-3 text-xs leading-relaxed text-gray-400">
                                        In collaboration with{" "}
                                        {activity.collaborators}
                                    </p>
                                )}

                                {/* View Details */}
                                <div className="mt-auto border-t border-gray-800 pt-4">
                                    <span className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 transition group-hover:text-blue-300">
                                        View Details
                                        <ArrowRight size={16} />
                                    </span>
                                </div>

                            </Link>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default BeyondTechnology;
