import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siGithub } from "simple-icons";
import { Link } from "react-router-dom";
import logo from "../assets/Logo.png";

// LinkedIn SVG path (not available in simple-icons v16+)
const siLinkedinPath =
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "About", href: "/#about" },
    { name: "Education", href: "/#education" },
    { name: "Skills", href: "/#skills" },
    { name: "Projects", href: "/#projects" },
    { name: "Achievements", href: "/#achievements" },
    { name: "Certifications", href: "/#certifications" },
    { name: "Beyond Technology", href: "/#beyond" },
    { name: "Contact", href: "/#contact" },
];

const socials = [
    {
        label: "GitHub",
        href: "https://github.com/chanuka-2002",
        icon: "github",
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        icon: "linkedin",
    },
];

function getIconPath(iconName) {
    return iconName === "github" ? siGithub.path : siLinkedinPath;
}

function SocialIcon({ iconName, size = 18 }) {
    return (
        <svg
            role="img"
            viewBox="0 0 24 24"
            className="fill-current"
            style={{ width: size, height: size }}
        >
            <path d={getIconPath(iconName)} />
        </svg>
    );
}

function Logo() {
    return (
        <Link to="/#home" className="flex items-center gap-3">
            <img
                src={logo}
                alt="Chanuka Bandara"
                className="h-10 w-10 rounded-full object-cover"
                style={{
                    objectPosition: "center 1%",
                    transform: "scale(1.2)",
                }}
            />
            <span className="text-base font-bold text-white sm:text-lg">
                Chanuka <span className="text-blue-400">Bandara</span>
            </span>
        </Link>
    );
}

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 z-50 w-full translate-y-[2px] border-b backdrop-blur-xl transition-all duration-300 ${scrolled
                ? "border-white/10 bg-[#090d16] shadow-lg shadow-black/20"
                : "border-white/5 bg-[#090d16]/90"
                }`}
        >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
                <Logo />

                {/* Desktop navigation */}
                <div className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="group relative px-3 py-2 text-sm font-medium text-gray-200 transition-colors hover:text-white"
                        >
                            {link.name}
                            <span className="absolute bottom-0 left-3 right-3 h-0.5 scale-x-0 rounded bg-blue-400 transition-transform duration-300 group-hover:scale-x-100" />
                        </a>
                    ))}
                </div>

                {/* Social links */}
                <div className="hidden items-center gap-2 lg:flex">
                    {socials.map((social) => (
                        <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={social.label}
                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-gray-400 transition hover:border-blue-500 hover:text-blue-400"
                        >
                            <SocialIcon iconName={social.icon} size={18} />
                        </a>
                    ))}
                </div>

                {/* Mobile menu button */}
                <button
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile navigation */}
            {isOpen && (
                <div className="border-t border-white/10 px-4 pb-5 pt-3 sm:px-6 lg:hidden">
                    <div className="flex flex-col">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg px-3 py-3 font-medium text-gray-200 transition hover:bg-white/5 hover:text-white"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="mt-3 flex gap-3 border-t border-white/10 pt-4">
                        {socials.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={social.label}
                                className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-200 transition hover:border-blue-500 hover:text-blue-400"
                            >
                                <SocialIcon iconName={social.icon} size={16} />
                                {social.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
