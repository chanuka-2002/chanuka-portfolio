
import { motion } from "framer-motion";
import {
    Mail,
    ArrowUpRight,
    BriefcaseBusiness,
} from "lucide-react";

import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";

const contacts = [
    {
        name: "Email",
        description: "Get in touch via email",
        icon: Mail,
        href: "mailto:chanukaub2002@gmail.com",
    },
    {
        name: "GitHub",
        description: "Explore my projects and code",
        icon: GithubIcon,
        href: "https://github.com/chanuka-2002",
    },
    {
        name: "LinkedIn",
        description: "Connect with me professionally",
        icon: LinkedinIcon,
        href: "https://www.linkedin.com/in/chanuka-bandara-705465308",
    },
    {
        name: "Portfolio",
        description: "Return to the top of this portfolio",
        icon: BriefcaseBusiness,
        href: "https://chanukabandara-dev.vercel.app/",
    },
];

function Contact() {
    return (
        <section id="contact" className="bg-[#090d16] px-4 py-20 sm:px-6 sm:py-24">
            <div className="max-w-5xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="text-cyan-400 font-medium mb-3">
                        GET IN TOUCH
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Let's Connect<span className="text-cyan-400">.</span>
                    </h2>

                    <p className="text-gray-400 max-w-2xl leading-relaxed mb-12">
                        I'm always interested in connecting with people,
                        exploring new opportunities, and sharing ideas.
                        Feel free to reach out through any of the platforms below.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {contacts.map((contact, index) => {
                            const Icon = contact.icon;

                            return (
                                <motion.a
                                    key={contact.name}
                                    href={contact.href}
                                    target={contact.name === "Email" || contact.name === "Portfolio" ? undefined : "_blank"}
                                    rel={contact.name === "Email" || contact.name === "Portfolio" ? undefined : "noreferrer"}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                    className="group flex items-center justify-between gap-3 rounded-xl border border-gray-800 bg-[#111827] p-4 transition-all duration-300 hover:border-cyan-400/50 sm:p-5"
                                >
                                    <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/5 text-cyan-400 group-hover:bg-cyan-400/10 transition">
                                            <Icon size={22} />
                                        </div>

                                        <div>
                                            <h3 className="font-semibold text-white mb-1">
                                                {contact.name}
                                            </h3>
                                            <p className="text-sm text-gray-400">
                                                {contact.description}
                                            </p>
                                        </div>
                                    </div>

                                    <ArrowUpRight
                                        size={18}
                                        className="text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                                    />
                                </motion.a>
                            );
                        })}
                    </div>

                </motion.div>
            </div>
        </section>
    );
}

export default Contact;
