import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Calendar, MapPin, Truck, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Booking() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        craneType: '',
        location: '',
        date: '',
        duration: '',
        name: '',
        phone: '',
        company: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setStep(step + 1);
    const prevStep = () => setStep(step - 1);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setSubmitted(true);
            window.scrollTo(0, 0);
        }, 1000);
    };

    const steps = [
        { title: "Select Crane", icon: Truck },
        { title: "Location", icon: MapPin },
        { title: "Schedule", icon: Calendar },
        { title: "Contact", icon: User }
    ];

    if (submitted) {
        return (
            <div className="min-h-screen pt-24 pb-20 flex items-center justify-center bg-slate-50 px-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center max-w-lg w-full bg-white p-12 rounded-2xl shadow-xl"
                >
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                        <CheckCircle size={48} />
                    </div>
                    <h2 className="text-3xl font-bold text-secondary mb-4">Request Received!</h2>
                    <p className="text-slate-500 mb-8">
                        Thank you for your enquiry, <span className="font-bold text-secondary">{formData.name}</span>.<br />
                        Our team will review your requirements for <span className="font-bold text-secondary">{formData.craneType}</span> and contact you shortly at <span className="font-bold text-secondary">{formData.phone}</span>.
                    </p>
                    <Link to="/" className="inline-block bg-primary text-secondary px-8 py-3 rounded-md font-bold hover:bg-yellow-400 transition-colors">
                        Return Home
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-secondary mb-4">Book a Service</h1>
                    <p className="text-slate-500">Fast and easy booking process. Get your quote in minutes.</p>
                </div>

                {/* Progress Bar */}
                <div className="flex justify-between mb-12 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -z-10 -translate-y-1/2 rounded-full"></div>
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-primary -z-10 -translate-y-1/2 rounded-full transition-all duration-300"
                        style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                    ></div>

                    {steps.map((s, i) => (
                        <div key={i} className={`flex flex-col items-center gap-2 ${i + 1 <= step ? 'text-primary' : 'text-slate-400'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-4 transition-colors bg-white ${i + 1 <= step ? 'border-primary text-primary' : 'border-slate-200 text-slate-400'}`}>
                                {i + 1 < step ? <CheckCircle size={20} /> : <s.icon size={18} />}
                            </div>
                            <span className="text-xs font-semibold hidden sm:block uppercase tracking-wider">{s.title}</span>
                        </div>
                    ))}
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    <form onSubmit={handleSubmit}>
                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-2xl font-bold text-secondary mb-6">Select Equipment Type</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {['Escort F15/F17/F23', 'Telescopic Crane', 'Mobile Crane', 'Heavy Lift (>100T)', 'Other'].map((type) => (
                                            <label key={type} className={`cursor-pointer border-2 rounded-xl p-4 flex items-center justify-between hover:border-primary/50 transition-colors ${formData.craneType === type ? 'border-primary bg-primary/5' : 'border-slate-100'}`}>
                                                <div className="flex items-center gap-3">
                                                    <Truck className={formData.craneType === type ? 'text-primary' : 'text-slate-300'} />
                                                    <span className="font-bold text-secondary">{type}</span>
                                                </div>
                                                <input
                                                    type="radio"
                                                    name="craneType"
                                                    value={type}
                                                    checked={formData.craneType === type}
                                                    onChange={handleChange}
                                                    className="hidden"
                                                />
                                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${formData.craneType === type ? 'border-primary' : 'border-slate-200'}`}>
                                                    {formData.craneType === type && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                                                </div>
                                            </label>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-2xl font-bold text-secondary mb-6">Project Location</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Construction Site / Address</label>
                                            <input
                                                required
                                                type="text"
                                                name="location"
                                                value={formData.location}
                                                onChange={handleChange}
                                                placeholder="e.g. 123 Industrial Estate, Salem"
                                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                            />
                                        </div>
                                        {/* Could add a map snippet here later */}
                                        <div className="bg-blue-50 p-4 rounded-lg flex gap-3 text-blue-700 text-sm">
                                            <MapPin className="shrink-0" />
                                            <p>We primarily serve the Salem District and surrounding 50km radius. For long-distance locations, additional transport charges may apply.</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div
                                    key="step3"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-2xl font-bold text-secondary mb-6">Date & Duration</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Start Date</label>
                                            <input
                                                required
                                                type="date"
                                                name="date"
                                                value={formData.date}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Duration Wanted</label>
                                            <select
                                                name="duration"
                                                value={formData.duration}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-white"
                                            >
                                                <option value="">Select Duration</option>
                                                <option value="4 Hours (Half Day)">4 Hours (Half Day)</option>
                                                <option value="8 Hours (Full Day)">8 Hours (Full Day)</option>
                                                <option value="1 Week">1 Week</option>
                                                <option value="1 Month">1 Month</option>
                                                <option value="Custom">Custom / Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div
                                    key="step4"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <h2 className="text-2xl font-bold text-secondary mb-6">Your Contact Details</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                            <input
                                                required
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                placeholder="John Doe"
                                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                                            <input
                                                required
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                placeholder="+91 98xxx xxxxx"
                                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-slate-700 mb-2">Company Name (Optional)</label>
                                            <input
                                                type="text"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                placeholder="ABC Constructions"
                                                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="flex justify-between mt-10">
                            {step > 1 ? (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="px-6 py-3 rounded-md font-bold text-slate-500 hover:text-secondary hover:bg-slate-100 transition-colors"
                                >
                                    Back
                                </button>
                            ) : <div></div>}

                            {step < 4 ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    className="bg-primary text-secondary px-8 py-3 rounded-md font-bold hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/20"
                                >
                                    Next Step
                                </button>
                            ) : (
                                <button
                                    type="submit"
                                    className="bg-secondary text-white px-8 py-3 rounded-md font-bold hover:bg-secondary/90 transition-colors shadow-lg"
                                >
                                    Confirm Booking
                                </button>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
