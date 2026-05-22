"use client";

import { motion } from "framer-motion";
import { MessageSquare } from "lucide-react";
import { WHATSAPP_LINK } from "@/lib/constants";

export default function WhatsAppFloating() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_10px_40px_rgba(37,211,102,0.4)] transition-all group"
    >
      <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-20" />
      <MessageSquare className="text-white w-8 h-8 group-hover:rotate-12 transition-transform" />
      <span className="absolute right-full mr-4 bg-white text-black text-sm font-bold px-4 py-2 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">
        Falar com Especialista
      </span>
    </motion.a>
  );
}
