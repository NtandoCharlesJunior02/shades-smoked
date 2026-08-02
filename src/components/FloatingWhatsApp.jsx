import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/27608037988?text=Hello%20Shades%20%26%20Smoked,%20I'd%20like%20to%20place%20an%20order."
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 transition duration-300"
    >
      <MessageCircle size={24} />
      Order on WhatsApp
    </a>
  );
}