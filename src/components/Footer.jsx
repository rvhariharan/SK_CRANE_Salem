import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-secondary text-white pt-16 pb-8 border-t-4 border-primary">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand Info */}
                    <div>
                        <img
                            src={`${import.meta.env.BASE_URL}sk-crane-services-logo.svg`}
                            alt="SK Crane Services, Salem"
                            className="w-64 h-auto mb-4"
                        />
                        <p className="text-slate-400 mb-6 leading-relaxed">
                            Trusted crane rental service in Salem District since 2012, serving Salem, Namakkal, Omalur, Mallur, and Rasipuram with safe, reliable heavy-lifting solutions.
                        </p>
                        <div className="bg-white/5 p-4 rounded border-l-4 border-primary">
                            <p className="text-sm text-slate-400 uppercase tracking-widest mb-1">Proprietor</p>
                            <p className="font-bold text-lg text-white">Sakthivel P</p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-6 text-primary border-b border-white/10 pb-2 inline-block">Quick Links</h3>
                        <ul className="space-y-4">
                            {['Home', 'Services', 'Crane Availability', 'About Us', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link to={item === 'Home' ? '/' : (item === 'Crane Availability' ? '/cranes' : `/${item.toLowerCase().replace(' ', '-')}`)} className="text-slate-300 hover:text-primary transition-colors flex items-center gap-2 text-lg">
                                        <ArrowRight size={16} className="text-primary" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="lg:col-span-2">
                        <h3 className="text-xl font-bold mb-6 text-primary border-b border-white/10 pb-2 inline-block">Contact Us</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <MapPin className="text-primary mt-1 shrink-0" />
                                    <p className="text-slate-300 leading-relaxed">
                                        Attur Bye-Pass Road, HP Gas Near,<br />
                                        Uthukadu, Seelanaickenpatti Bye-pass,<br />
                                        Salem – 636201
                                    </p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <Mail className="text-primary mt-1 shrink-0" />
                                    <a href="mailto:skcraneservices61@gmail.com" className="text-slate-300 hover:text-primary">
                                        skcraneservices61@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="bg-primary/10 p-6 rounded-lg">
                                <h4 className="font-bold text-primary mb-3 flex items-center gap-2"><Phone size={18} /> Call Anytime (24/7)</h4>
                                <div className="flex flex-col gap-2">
                                    <a href="tel:+919443821114" className="text-xl font-bold text-white hover:text-primary">94438 21114</a>
                                    <a href="tel:+919095779042" className="text-lg text-slate-300 hover:text-primary">90957 79042</a>
                                    <a href="tel:+919094096333" className="text-lg text-slate-300 hover:text-primary">90940 96333</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} SK Crane Services. All rights reserved.</p>
                    <p className="mt-2 text-xs">Designed by <a href="https://rvhariharan.tech">R.Hariharan</a>.</p>
                </div>
            </div>
        </footer>
    );
}
