import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, PhoneCall, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import brandedCrane from '../assets/images/IMG-20260216-WA0007.jpg';
import hydraCrane from '../assets/images/IMG-20260216-WA0004.jpg';
import craneAtWork from '../assets/images/IMG-20260216-WA0003.jpg';
import brandedMobileCrane from '../assets/images/IMG-20260216-WA0009.jpg';

const MotionDiv = motion.div;

export default function Home() {
    return (
        <div className="overflow-hidden bg-slate-50">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center pt-20">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={brandedCrane}
                        alt="SK Crane Services mobile crane"
                        className="w-full h-full object-cover"
                        fetchPriority="high"
                        decoding="async"
                    />
                    <div className="absolute inset-0 bg-secondary/55 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-secondary/10"></div>
                </div>

                <div className="container relative z-10 mx-auto px-4 md:px-6 py-12">
                    <MotionDiv
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <div className="inline-block bg-primary text-secondary px-4 py-1 font-bold text-sm uppercase tracking-wider mb-6 rounded-sm">
                            Trusted in Salem Since 2012
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            <span className="text-brand-red">SK</span>{' '}
                            <span className="text-primary">Crane Services</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-200 mb-8 font-medium">
                            24 Hours Crane Rental in Salem District <br />
                            <span className="text-primary font-bold">10 Tons to 500 Tons Capacity</span>
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-12">
                            <a
                                href="tel:+919443821114"
                                className="bg-primary text-secondary px-8 py-4 rounded font-bold text-xl hover:bg-yellow-400 transition-all shadow-lg hover:shadow-yellow-500/50 flex items-center justify-center gap-3"
                            >
                                <PhoneCall size={24} />
                                Call Now: 94438 21114
                            </a>
                            <a
                                href="https://wa.me/919443821114"
                                className="bg-green-600 text-white px-8 py-4 rounded font-bold text-xl hover:bg-green-700 transition-all shadow-lg flex items-center justify-center gap-3"
                            >
                                WhatsApp Enquiry
                            </a>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white/90 font-medium">
                            <div className="flex items-center gap-2"><CheckCircle2 className="text-primary" /> Day & Monthly Rent Available</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="text-primary" /> Experienced Operators</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="text-primary" /> GST Bill Available</div>
                            <div className="flex items-center gap-2"><CheckCircle2 className="text-primary" /> Fast Local Service</div>
                        </div>
                    </MotionDiv>
                </div>
            </section>

            {/* Intro / Welcome */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-primary font-bold tracking-wider uppercase mb-2">Welcome to SK Cranes</h2>
                            <h3 className="text-4xl font-bold text-secondary mb-6">Looking for the Best Crane Services in Salem?</h3>
                            <p className="text-slate-600 text-lg leading-relaxed mb-6">
                                Owned by <strong>Mr. Sakthivel P</strong>, SK Crane Services provides 24-hour crane rental and lifting support for construction and industrial work. Our team serves Salem, Namakkal, Omalur, Mallur, Rasipuram, and surrounding areas.
                            </p>
                            <div className="bg-slate-50 p-6 border-l-4 border-primary rounded-r-lg">
                                <p className="font-bold text-secondary text-lg mb-2">Service Areas:</p>
                                <p className="text-slate-600">
                                    Based at Attur Bye-Pass Road, HP Gas Near, Uthukadu, Seelanaickenpatti Bye-pass,
                                    Salem – 636201. Crane services available in Salem, Namakkal, Omalur, Mallur, and Rasipuram.
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <img
                                src={craneAtWork}
                                alt="SK Crane Services lifting equipment at an industrial site"
                                className="rounded-lg shadow-lg w-full h-48 object-cover translate-y-8"
                                loading="lazy"
                                decoding="async"
                            />
                            <img
                                src={brandedMobileCrane}
                                alt="SK-branded mobile crane"
                                className="rounded-lg shadow-lg w-full h-48 object-cover"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Snapshot */}
            <section className="py-20 bg-slate-100">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-secondary mb-4">Our Crane Fleet</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">We have a wide range of cranes to suit every need, from small shifting jobs to heavy industrial erection.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Hydra Cranes", desc: "Best for shifting material within factory premises.", range: "12T - 23T", image: hydraCrane },
                            { title: "Mobile Cranes", desc: "Ideal for construction sites and height works.", range: "10T - 50T", image: brandedMobileCrane },
                            { title: "Heavy Duty Cranes", desc: "For massive industrial lifts and bridge works.", range: "Up to 500T", image: brandedCrane }
                        ].map((item) => (
                            <div key={item.title} className="bg-white rounded-xl overflow-hidden shadow border-b-4 border-primary hover:-translate-y-2 transition-transform">
                                <img
                                    src={item.image}
                                    alt={`${item.title} from SK Crane Services`}
                                    className="w-full h-52 object-cover"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-secondary mb-2">{item.title}</h3>
                                    <p className="text-primary font-bold mb-4">{item.range}</p>
                                    <p className="text-slate-500 mb-6">{item.desc}</p>
                                    <Link to="/services" className="text-secondary font-bold hover:text-primary flex items-center gap-2">
                                        View Details <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/cranes" className="bg-secondary text-white px-8 py-4 rounded font-bold hover:bg-primary hover:text-secondary transition-colors inline-flex items-center gap-2">
                            See Full Availability Chart <ArrowRight />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Map / Location CTA */}
            <section className="bg-secondary py-20 text-white relative overflow-hidden">
                <div className="container mx-auto px-4 text-center relative z-10">
                    <MapPin size={48} className="mx-auto text-primary mb-6" />
                    <h2 className="text-3xl font-bold mb-6">Visit SK Crane Services in Salem</h2>
                    <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                        Attur Bye-Pass Road, HP Gas Near, Uthukadu, Seelanaickenpatti Bye-pass,
                        Salem – 636201
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/contact" className="bg-white text-secondary px-8 py-3 rounded font-bold hover:bg-primary transition-colors">
                            Contact Us
                        </Link>
                        <a
                            href="https://www.google.com/maps/search/?api=1&query=Attur+Bye-Pass+Road%2C+HP+Gas+Near%2C+Uthukadu%2C+Seelanaickenpatti+Bye-pass%2C+Salem+636201"
                            target="_blank"
                            rel="noreferrer"
                            className="bg-primary text-secondary px-8 py-3 rounded font-bold hover:bg-yellow-400 transition-colors"
                        >
                            Get Directions
                        </a>
                    </div>
                </div>
            </section>

        </div>
    );
}
