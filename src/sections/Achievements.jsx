import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Award, BadgeCheck, Trophy } from "lucide-react";
import { siGithub } from "simple-icons";

import codesplashImage from "./Achievments/Images/CodesSplash.jpeg";
import codesplashCertificateImage from "./Achievments/Images/CodesSplash Certificate.jpeg";
import codesplashAwardImage from "./Achievments/Images/CodesSplashAward.jpeg";
import ideaXImage from "./Achievments/Images/ideaX-2026.png";
import hackxImage from "./Achievments/Images/Hackx.jpg";
import codeRallyImage from "./Achievments/Images/coderally-7.jpg.jpeg";

const achievements = [
    {
        id: "codesplash-2026",
        title: "CodeSplash 2026 – Hackathon Phase",
        award: "Champions",
        team: "Byte Knights",
        representing: "University of Moratuwa",
        organization: "Computer Science Students' Association (CSSA), University of Kelaniya",
        date: "October 2026",
        image: codesplashImage,
        images: [codesplashImage, codesplashCertificateImage, codesplashAwardImage],
        imageLabels: ["team victory photo", "certificate", "award"],
        link: "https://github.com/TRUST-LENS-LK/trustlens-lk",
        linkLabel: "GitHub Repository",
        linkType: "github",
    },
    {
        id: "coderally-7-2026",
        title: "CodeRally 7.0",
        award: "Finalist",
        team: "Byte Knights",
        organization: "IEEE Computer Society Student Branch Chapter of Informatics Institute of Technology (IIT)",
        year: "2026",
        image: codeRallyImage,
    },
    {
        id: "ideax-hackx-2026",
        title: "ideaX 2026 \u2013 hackX 11.0",
        award: "Semifinalist",
        team: "Byte Knights",
        organization: "Industrial Management Science Students' Association (IMSSA), University of Kelaniya",
        year: "2026",
        image: ideaXImage,
        images: [ideaXImage, hackxImage],
        imageLabels: ["achievement", "hackX event"],
        link: "https://certs.imssa.lk/v/IMSSA-94J4-1QH8",
        linkLabel: "Verify Certificate",
        linkType: "verification",
    },
    
];

function AchievementImages({ achievement }) {
    const images = achievement.images?.length ? achievement.images : achievement.image ? [achievement.image] : [];
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    if (!images.length) {
        return (
            <div className="flex h-full items-center justify-center text-blue-300/80">
                <Trophy size={48} strokeWidth={1.2} aria-hidden="true" />
            </div>
        );
    }

    const showPreviousImage = () => {
        setActiveImageIndex((currentIndex) =>
            currentIndex === 0 ? images.length - 1 : currentIndex - 1
        );
    };

    const showNextImage = () => {
        setActiveImageIndex((currentIndex) => (currentIndex + 1) % images.length);
    };

    return (
        <div className="relative h-full">
            <img
                src={images[activeImageIndex]}
                alt={`${achievement.title} ${achievement.imageLabels?.[activeImageIndex] || `image ${activeImageIndex + 1}`}`}
                className="h-full w-full object-cover"
            />
            {images.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={showPreviousImage}
                        aria-label={`Show previous ${achievement.title} image`}
                        className="absolute left-2 top-1/2 -translate-y-1/2 px-2 py-1 text-lg leading-none text-white drop-shadow transition hover:text-blue-200"
                    >
                        &lt;
                    </button>
                    <button
                        type="button"
                        onClick={showNextImage}
                        aria-label={`Show next ${achievement.title} image`}
                        className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-lg leading-none text-white drop-shadow transition hover:text-blue-200"
                    >
                        &gt;
                    </button>
                </>
            )}
        </div>
    );
}

function Achievements() {
    const carouselRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateNavigation = useCallback(() => {
        const carousel = carouselRef.current;
        if (!carousel) return;

        setCanScrollLeft(carousel.scrollLeft > 2);
        setCanScrollRight(
            carousel.scrollLeft + carousel.clientWidth < carousel.scrollWidth - 2
        );
    }, []);

    useEffect(() => {
        const carousel = carouselRef.current;
        if (!carousel) return undefined;

        updateNavigation();
        const resizeObserver = new ResizeObserver(updateNavigation);
        resizeObserver.observe(carousel);
        Array.from(carousel.children).forEach((card) => resizeObserver.observe(card));

        return () => resizeObserver.disconnect();
    }, [updateNavigation]);

    const scrollCarousel = (direction) => {
        const carousel = carouselRef.current;
        const firstCard = carousel?.firstElementChild;
        if (!carousel || !firstCard) return;

        const cardWidth = firstCard.getBoundingClientRect().width;
        const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;
        carousel.scrollBy({
            left: direction * (cardWidth + gap),
            behavior: "smooth",
        });
    };

    return (
        <section id="achievements" className="overflow-hidden bg-[#090d16] px-4 py-20 sm:px-6 sm:py-28">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-10 flex flex-wrap items-end justify-between gap-5"
                >
                    <div>
                        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-blue-400">
                            Recognition & Milestones
                        </p>
                        <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
                            Achievements<span className="text-blue-500">.</span>
                        </h2>
                        <p className="max-w-2xl text-gray-400">
                            A selection of milestones, recognition, and experiences that mark my journey.
                        </p>
                    </div>

                    <div className="flex gap-2" aria-label="Achievement carousel controls">
                        <button
                            type="button"
                            onClick={() => scrollCarousel(-1)}
                            disabled={!canScrollLeft}
                            aria-label="Previous achievements"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-700 disabled:hover:text-gray-300"
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollCarousel(1)}
                            disabled={!canScrollRight}
                            aria-label="Next achievements"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-700 disabled:hover:text-gray-300"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </motion.div>

                {achievements.length > 0 ? (
                    <div
                        ref={carouselRef}
                        onScroll={updateNavigation}
                        className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-4 pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:gap-6 sm:px-6 lg:-mx-0 lg:px-0"
                        aria-label="Achievements. Swipe or use the arrow buttons to browse."
                    >
                        {achievements.map((achievement, index) => (
                            <motion.article
                                key={achievement.id}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="w-[min(86vw,390px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-gray-800 bg-[#111a29] transition hover:border-blue-500/50 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                            >
                                <div className="relative aspect-[16/9] overflow-hidden border-b border-gray-800 bg-gradient-to-br from-blue-500/10 via-[#111a29] to-cyan-400/10">
                                    <AchievementImages achievement={achievement} />
                                    <span className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-lg backdrop-blur ${achievement.award === "Champions"
                                        ? "border-amber-300/30 bg-[#17130c]/90 text-amber-200 shadow-amber-950/20"
                                        : "border-blue-300/30 bg-[#0c1725]/90 text-blue-200 shadow-blue-950/20"
                                        }`}>
                                        <Award size={14} className={achievement.award === "Champions" ? "text-amber-300" : "text-blue-300"} aria-hidden="true" />
                                        {achievement.award}
                                    </span>
                                </div>

                                <div className="p-5 sm:p-6">
                                    <div className="mb-3 flex items-start justify-between gap-3">
                                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                                            {achievement.title}
                                        </h3>
                                        <span className="shrink-0 rounded-md border border-gray-700 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300">
                                            {achievement.date || achievement.year}
                                        </span>
                                    </div>
                                    <p className="mb-3 text-xs leading-relaxed text-blue-300 sm:text-sm">
                                        {achievement.organization}
                                    </p>
                                    <p className="text-sm leading-relaxed text-gray-300">
                                        {achievement.team}
                                        {achievement.representing && (
                                            <>
                                                <span className="mx-2 text-gray-600">
                                                    {String.fromCharCode(183)}
                                                </span>
                                                {achievement.representing}
                                            </>
                                        )}
                                    </p>
                                    {achievement.link && (
                                        <a
                                            href={achievement.link}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-5 inline-flex items-center gap-2 border-t border-gray-800 pt-4 text-sm text-gray-300 transition hover:text-blue-400"
                                        >
                                            {achievement.linkType === "github" ? (
                                                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                                                    <path d={siGithub.path} />
                                                </svg>
                                            ) : (
                                                <BadgeCheck size={16} aria-hidden="true" />
                                            )}
                                            {achievement.linkLabel || "View verification"}
                                        </a>
                                    )}
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <div className="flex min-h-52 items-center justify-center rounded-2xl border border-dashed border-gray-800 bg-[#111a29]/60 px-6 text-center">
                        <div>
                            <Trophy className="mx-auto mb-3 text-blue-400/70" size={28} strokeWidth={1.5} aria-hidden="true" />
                            <p className="font-medium text-gray-300">Achievements coming soon</p>
                            <p className="mt-1 text-sm text-gray-500">Verified awards and milestones will be added here.</p>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

export default Achievements;
