import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
    return (
        <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-secondary mb-4">Contact SK Cranes</h1>
                    <p className="text-slate-600 text-lg">Direct Line to Proprietor & Booking Office</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info Card */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-2xl shadow-lg border-t-8 border-primary">

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-slate-400 uppercase tracking-wider mb-4">Address</h3>
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/20 p-3 rounded-full text-primary">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-secondary text-lg">SK Crane Services</p>
                                        <p className="text-slate-600 leading-relaxed text-lg">
                                            Attur Bye-Pass Road, HP Gas Near,<br />
                                            Uthukadu, Seelanaickenpatti Bye-pass,<br />
                                            Salem – 636201
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-slate-400 uppercase tracking-wider mb-4">Phone Numbers</h3>
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/20 p-3 rounded-full text-primary">
                                        <Phone size={24} />
                                    </div>
                                    <div className="flex flex-col gap-3 w-full">
                                        <a href="tel:+919443821114" className="block w-full bg-secondary text-white py-3 px-6 rounded-lg text-center font-bold hover:bg-black transition-colors">
                                            94438 21114 (Main)
                                        </a>
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <a href="tel:+919095779042" className="flex-1 bg-slate-100 text-secondary py-2 px-4 rounded border border-slate-300 text-center font-bold hover:bg-white transition-colors">
                                                90957 79042
                                            </a>
                                            <a href="tel:+919094096333" className="flex-1 bg-slate-100 text-secondary py-2 px-4 rounded border border-slate-300 text-center font-bold hover:bg-white transition-colors">
                                                90940 96333
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-slate-400 uppercase tracking-wider mb-4">Email</h3>
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/20 p-3 rounded-full text-primary">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <a href="mailto:skcraneservices61@gmail.com" className="font-bold text-secondary text-lg hover:text-primary break-all">
                                            skcraneservices61@gmail.com
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="grid grid-cols-2 gap-4">
                            <a
                                href="https://wa.me/919443821114"
                                target="_blank"
                                className="bg-green-500 text-white p-4 rounded-xl shadow font-bold flex flex-col items-center justify-center gap-2 hover:bg-green-600 transition-colors"
                            >
                                <MessageCircle size={32} />
                                WhatsApp Us
                            </a>
                            <div className="bg-white p-4 rounded-xl shadow border border-slate-100 flex flex-col items-center justify-center gap-2">
                                <Clock size={32} className="text-primary" />
                                <span className="font-bold text-secondary">Open 24 Hours</span>
                            </div>
                        </div>
                    </div>

                    {/* Layout for Map */}
                    <div className="h-full min-h-[400px] bg-slate-200 rounded-2xl overflow-hidden shadow-lg border border-slate-300 relative">
                        <iframe
                            src="https://maps.google.com/maps?q=Attur%20Bye-Pass%20Road%2C%20HP%20Gas%20Near%2C%20Uthukadu%2C%20Seelanaickenpatti%20Bye-pass%2C%20Salem%20%E2%80%93%20636201&output=embed"
                            className="absolute inset-0 w-full h-full border-0"
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="SK Crane Services Location"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
