import { MessageCircle } from "lucide-react";
import { churchInfo } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${churchInfo.contact.whatsappPlaceholder.replace(/[^\d]/g, "")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:bottom-6"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}
