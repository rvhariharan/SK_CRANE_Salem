import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
    const phoneNumber = "919443821114"; // Primary number
    const message = "Hello, I want to enquire about crane rental services.";

    return (
        <a
            href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-transform hover:scale-110 flex items-center gap-2 font-bold animate-bounce-slow"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={28} />
            <span className="hidden md:inline">WhatsApp Enquiry</span>
        </a>
    );
}
