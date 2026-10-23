import { Phone, CheckCircle } from 'lucide-react';
import hydraCrane from '../assets/images/IMG-20260216-WA0004.jpg';
import brandedCrane from '../assets/images/IMG-20260216-WA0007.jpg';
import craneAtWork from '../assets/images/IMG-20260216-WA0003.jpg';
import brandedMobileCrane from '../assets/images/IMG-20260216-WA0002.jpg';

export default function Services() {
    const services = [
        {
            title: "ACE 12 Crane",
            type: "Pick & Carry (Hydra)",
            capacity: "12 Tons",
            usage: "Factory material shifting, Loading/Unloading trucks.",
            image: hydraCrane
        },
        {
            title: "Escort F17 Crane",
            type: "Pick & Carry (Hydra)",
            capacity: "17 Tons",
            usage: "Heavy machining handling, Industrial relocation.",
            image: brandedMobileCrane
        },
        {
            title: "Escort F23 Crane",
            type: "Heavy Hydra",
            capacity: "23 Tons",
            usage: "Container handling, Heavy equipment placement.",
            image: craneAtWork
        },
        {
            title: "Telescopic Mobile Crane",
            type: "Truck Mounted",
            capacity: "Up to 500 Tons",
            usage: "High-rise construction, Bridge erection, Windmill projects.",
            image: brandedCrane
        }
    ];

    return (
        <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-secondary mb-4">Our Services</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto text-lg">
                        SK Crane Services provides crane rental in Salem, Namakkal, Omalur, Mallur, and Rasipuram for industrial and construction lifting. Both day-rent and monthly-rent options are available.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-slate-200">
                            <div className="h-64 overflow-hidden bg-slate-200 relative">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <div className="absolute top-0 right-0 bg-primary text-secondary font-bold px-4 py-2 rounded-bl-xl shadow-md">
                                    {service.capacity}
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-secondary mb-2">{service.title}</h3>
                                <p className="text-slate-500 font-semibold mb-4">{service.type}</p>

                                <div className="mb-6">
                                    <h4 className="font-bold text-secondary mb-2">Best For:</h4>
                                    <p className="text-slate-600">{service.usage}</p>
                                </div>

                                <div className="flex gap-4">
                                    <a href="tel:+919443821114" className="flex-1 bg-secondary text-white py-3 rounded font-bold text-center hover:bg-black transition-colors flex items-center justify-center gap-2">
                                        <Phone size={18} /> Call for Rent
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* General Service Features */}
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border-t-8 border-primary">
                    <h2 className="text-3xl font-bold text-secondary mb-8 text-center">Why Hire Us?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { t: "24/7 Availability", d: "Emergency breakdown service available anytime." },
                            { t: "GST Bill Available", d: "Professional billing for all corporate clients." },
                            { t: "Experienced Ops", d: "Safe handling by certified crane operators." },
                            { t: "Monthly Rental", d: "Special rates for long-term construction projects." },
                            { t: "Wide Capacity", d: "From 10 tons to 500 tons, we have it all." },
                            { t: "Local Expertise", d: "We know the Salem terrain and industrial areas well." }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4">
                                <CheckCircle className="text-primary shrink-0" size={24} />
                                <div>
                                    <h3 className="font-bold text-secondary text-lg">{item.t}</h3>
                                    <p className="text-slate-600">{item.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
