import { ArrowRight, Phone, Calendar, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CraneAvailability() {
    const capacities = [
        "10 Tons", "12 Tons", "14 Tons", "16 Tons",
        "30 Tons", "50 Tons", "60 Tons", "80 Tons",
        "100 Tons", "160 Tons", "300 Tons", "500 Tons"
    ];

    return (
        <div className="pt-24 pb-20 bg-white min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-secondary mb-4">Crane Availability Chart</h1>
                    <p className="text-slate-500 text-lg">Check our full range of lifting capacities available in Salem.</p>
                </div>

                {/* Capacity Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
                    {capacities.map((cap, index) => (
                        <div
                            key={index}
                            className="bg-slate-50 border-2 border-slate-200 rounded-xl p-6 text-center hover:border-primary hover:bg-yellow-50 transition-all cursor-default group"
                        >
                            <Star size={24} className="mx-auto mb-2 text-slate-300 group-hover:text-primary transition-colors" />
                            <h3 className="text-2xl font-bold text-secondary group-hover:scale-110 transition-transform">{cap}</h3>
                            <p className="text-sm text-slate-500 mt-2">Available Now</p>
                        </div>
                    ))}
                </div>

                {/* Rental Options Banner */}
                <div className="bg-secondary text-white rounded-2xl p-8 md:p-12 text-center mb-16 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                    <h2 className="text-3xl font-bold mb-6 relative z-10">Flexible Rental Options</h2>
                    <div className="flex flex-col md:flex-row justify-center gap-8 mb-8 relative z-10">
                        <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                            <Calendar className="mx-auto mb-4 text-primary" size={32} />
                            <h3 className="text-2xl font-bold mb-2">Day Rent</h3>
                            <p className="text-slate-300">Perfect for short-term loading/unloading jobs.</p>
                        </div>
                        <div className="bg-white/10 p-6 rounded-lg backdrop-blur-sm">
                            <Calendar className="mx-auto mb-4 text-primary" size={32} />
                            <h3 className="text-2xl font-bold mb-2">Monthly Rent</h3>
                            <p className="text-slate-300">Discounted rates for long-term construction projects.</p>
                        </div>
                    </div>

                    <div className="relative z-10">
                        <a href="tel:+919443821114" className="inline-flex items-center gap-2 bg-primary text-secondary px-8 py-4 rounded-full font-bold text-xl hover:bg-yellow-400 transition-colors">
                            <Phone size={20} /> Convert Enquiry to Booking
                        </a>
                    </div>
                </div>

                <div className="text-center">
                    <p className="text-slate-600 mb-4">Not sure which crane size you need?</p>
                    <Link to="/contact" className="text-secondary font-bold underline hover:text-primary decoration-primary decoration-2 underline-offset-4">
                        Contact us for a free consultation
                    </Link>
                </div>
            </div>
        </div>
    );
}
