import { Shield, Target, Users, Factory, Award, HardHat } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
    return (
        <div>
            {/* Header */}
            <section className="bg-secondary py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About SK Cranes</h1>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                        Your Local & Trusted Crane Partner in Salem for Heavy Lifting Solutions.
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-12">
                            <h2 className="text-3xl font-bold text-secondary mb-6 border-l-8 border-primary pl-6">Who We Are</h2>
                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                <strong>SK Crane Services</strong> is a locally owned and operated business in Salem, directed by <strong>Mr. Sakthivel P</strong>. Located prominently on the Attur Bye-Pass Road near Uthukadu, we have established ourselves as the "Go-To" service for anyone needing reliable crane rental in the district.
                            </p>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                We understand the local construction and industrial landscape better than anyone. Whether it is shifting machinery in a textile mill, erecting pillars for a new marriage hall, or assisting in road infrastructure, SK Cranes is always ready with the right equipment.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                            <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 shadow-sm">
                                <Award className="text-primary mb-4" size={40} />
                                <h3 className="text-xl font-bold text-secondary mb-2">Experience Matters</h3>
                                <p className="text-slate-500">
                                    With over a decade of hands-on experience, we know how to handle complex lifts safely. Our operators are seasoned professionals.
                                </p>
                            </div>
                            <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 shadow-sm">
                                <Shield className="text-primary mb-4" size={40} />
                                <h3 className="text-xl font-bold text-secondary mb-2">Safety & GST</h3>
                                <p className="text-slate-500">
                                    We are a fully registered business offering GST bills for corporate clients. Safety is our #1 priority in every lift we perform.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 bg-primary/10">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold text-secondary mb-8">Industries We Serve</h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Construction Sites', 'Textile Factories', 'Steel Plants', 'Cement Agencies', 'Road & Bridge Works', 'Event Organizing'].map((tag) => (
                            <span key={tag} className="bg-white px-6 py-3 rounded-full shadow font-bold text-secondary flex items-center gap-2">
                                <HardHat size={18} className="text-primary" /> {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
