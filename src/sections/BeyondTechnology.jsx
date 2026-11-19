
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const activities = [
    {
        id: "devthon",
        title: "Devthon 2.0",
        organization: "Leo Club of University of Moratuwa",
        role: "Chairperson",
        description:
            "Led the organization of a web development competition, collaborating with other university and community organizations."
    },
    {
        id: "leo-community",
        title: "Leo Club Community Service",
        organization: "Leo Club of University of Moratuwa",
        role: "Community Involvement",
        description:
            "Contributed to student-led initiatives focused on teamwork, leadership, collaboration, and community engagement."
    }
];

function BeyondTechnology() {
    return (
        <section id="beyond" className="py-28 px-6 bg-[#0d1320]">
            <div className="max-w-7xl mx-auto">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <p className="text-blue-400 uppercase tracking-widest text-sm font-medium mb-3">
                        Leadership & Community
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
                        Beyond the Technology<span className="text-blue-500">.</span>
                    </h2>

                    <p className="text-gray-400 max-w-2xl mb-12">
                        Technology is only one part of my journey. I also value
                        leadership, teamwork, volunteering, and making a positive
                        contribution to the community.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6">
                    {activities.map((activity, index) => (
                        <motion.div
                            key={activity.id}
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                        >
                            <Link
                                to={`/volunteering#${activity.id}`}
                                className="group block h-full bg-[#111a29] border border-gray-800 rounded-2xl p-8 hover:border-blue-500/50 transition"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-blue-400 text-sm font-medium">
                                        {activity.role}
                                    </span>

                                    <ArrowUpRight
                                        size={20}
                                        className="text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                                    />
                                </div>

                                <h3 className="text-2xl font-bold text-white mt-4 mb-2">
                                    {activity.title}
                                </h3>

                                <p className="text-gray-400 text-sm mb-5">
                                    {activity.organization}
                                </p>

                                <p className="text-gray-400 leading-relaxed">
                                    {activity.description}
                                </p>

                                <p className="text-blue-400 text-sm mt-6 font-medium">
                                    View Details →
                                </p>
                            </Link>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default BeyondTechnology;
