import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import aiForEveryoneImage from "./Certifications/Images/AiForEveryone.png";
import ciscoNetworkImage from "./Certifications/Images/CISCO Network.jpg";

const certificationCards = [
    {
        id: "ai-for-everyone",
        title: "AI For Everyone",
        issuer: "DeepLearning.AI",
        platform: "Coursera",
        issuedDate: "February 27, 2026",
        description:
            "Completed an online course covering fundamental AI concepts, applications, and their impact on businesses and society.",
        image: aiForEveryoneImage,
        verificationUrl: "https://www.coursera.org/account/accomplishments/verify/AULR75JOU1YB",
    },
    {
        id: "network-technician-career-path",
        title: "Network Technician Career Path",
        issuer: "Cisco",
        platform: "Cisco Networking Academy",
        description:
            "Successfully achieved the student-level credential by completing the Network Technician Career Path.",
        image: ciscoNetworkImage,
    },
];

function Certifications() {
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
        <section id="certifications" className="overflow-hidden bg-[#0d1320] px-4 py-20 sm:px-6 sm:py-28">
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
                            Learning & Development
                        </p>
                        <h2 className="text-4xl font-bold text-white md:text-5xl">
                            Certifications<span className="text-blue-500">.</span>
                        </h2>
                    </div>

                    <div className="flex gap-2" aria-label="Certification carousel controls">
                        <button
                            type="button"
                            onClick={() => scrollCarousel(-1)}
                            disabled={!canScrollLeft}
                            aria-label="Previous certifications"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-700 disabled:hover:text-gray-300"
                        >
                            <ArrowLeft size={18} />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollCarousel(1)}
                            disabled={!canScrollRight}
                            aria-label="Next certifications"
                            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-700 text-gray-300 transition hover:border-blue-500 hover:text-blue-400 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-gray-700 disabled:hover:text-gray-300"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>
                </motion.div>

                <div
                    ref={carouselRef}
                    onScroll={updateNavigation}
                    className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-4 pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:-mx-6 sm:gap-6 sm:px-6 lg:-mx-0 lg:px-0"
                    aria-label="Certification cards. Swipe or use the arrow buttons to browse."
                >
                    {certificationCards.map((certification, index) => (
                        <motion.article
                            key={certification.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="w-[min(78vw,420px)] shrink-0 snap-start overflow-hidden rounded-2xl border border-gray-800 bg-gradient-to-br from-[#111a29] to-[#0d1320] shadow-lg shadow-black/10 transition hover:border-blue-500/40 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                        >
                            <div className="flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-gray-800 bg-[#111a29]">
                                <img
                                    src={certification.image}
                                    alt={`${certification.title} certificate from ${certification.issuer}`}
                                    className="h-full w-full object-contain"
                                />
                            </div>
                            <div className="p-5 sm:p-6">
                                <div className="mb-3 flex items-start justify-between gap-3">
                                    <h3 className="text-xl font-bold text-white sm:text-2xl">
                                        {certification.title}
                                    </h3>
                                    {certification.issuedDate && (
                                        <span className="shrink-0 rounded-md border border-gray-700 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300">
                                            {certification.issuedDate}
                                        </span>
                                    )}
                                </div>
                                <p className="mb-3 text-xs leading-relaxed text-blue-300 sm:text-sm">
                                    {certification.issuer} <span className="text-gray-600">&middot;</span> {certification.platform}
                                </p>
                                <p className="text-sm leading-relaxed text-gray-300">
                                    {certification.description}
                                </p>
                                <a
                                    href={certification.verificationUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-5 inline-flex items-center gap-2 border-t border-gray-800 pt-4 text-sm text-gray-300 transition hover:text-blue-400"
                                >
                                    <BadgeCheck size={16} aria-hidden="true" />
                                    Verify Certificate
                                </a>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Certifications;
