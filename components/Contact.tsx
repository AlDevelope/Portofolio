'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Twitter, Dribbble, Copy, Check } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ success: boolean; message: string } | null>(null);
  
  const email = "almasjinan.almas@gmail.com";
  // Menggunakan key dari screenshot user: 58f80475-b3c4-447d-a29c-a5b091ffac6d
  const WEB3FORMS_ACCESS_KEY = "58f80475-b3c4-447d-a29c-a5b091ffac6d"; 

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitResult(null);

    const formData = new FormData(e.currentTarget);
    if (!WEB3FORMS_ACCESS_KEY) {
      setSubmitResult({ success: false, message: "Konfigurasi API Key belum lengkap (NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY)." });
      setIsSubmitting(false);
      return;
    }
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setSubmitResult({ success: true, message: "Pesan berhasil dikirim! Saya akan segera menghubungi Anda." });
        (e.target as HTMLFormElement).reset();
      } else {
        setSubmitResult({ success: false, message: "Oops! Terjadi kesalahan. Silakan coba lagi." });
      }
    } catch (error) {
      setSubmitResult({ success: false, message: "Koneksi gagal. Periksa jaringan Anda." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-6 md:px-16 w-full relative overflow-hidden bg-[#050505]">
      {/* Decorative grain and lines */}
      <div className="absolute inset-0 noise-bg opacity-40 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center relative z-10">
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="font-mono text-gold text-xs md:text-sm tracking-[0.3em] uppercase mb-8"
        >
          What&apos;s Next?
        </motion.p>
        
        <motion.h2 
          initial={{ y: 80, opacity: 0, filter: 'blur(20px)' }}
          whileInView={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: false, margin: "-10%" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-cormorant font-light text-6xl md:text-[8vw] leading-[0.9] tracking-tighter text-ice mb-12"
        >
          Let&apos;s Build Something <br className="hidden md:block"/>
          <span className="italic text-gold">Remarkable.</span>
        </motion.h2>

        <motion.div 
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: false }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="group relative inline-flex items-center justify-center p-1 rounded-full bg-[#111] border border-gold/20 hover:border-gold/50 transition-colors cursor-pointer mb-20 magnetic"
          onClick={handleCopy}
        >
          <div className="px-6 md:px-10 py-4 font-mono text-sm md:text-xl text-ice group-hover:text-gold transition-colors">
            {email}
          </div>
          <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-gold flex items-center justify-center ml-2 text-obsidian">
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
          </div>
        </motion.div>

        {/* Input Form Setup */}
        <motion.form 
          onSubmit={handleSubmit}
          initial={{ opacity: 0, scale: 0.95, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, margin: "-5%" }}
          transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-2xl text-left grid grid-cols-1 md:grid-cols-2 gap-8 mb-24"
        >
          <div className="relative group">
            <input type="text" name="name" id="name" required className="w-full bg-transparent border-b border-white/20 py-4 text-ice outline-none focus:border-gold transition-colors peer placeholder-transparent" placeholder="Name" />
            <label htmlFor="name" className="absolute left-0 top-4 text-ice/40 font-mono text-xs uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-gold peer-valid:-top-4 peer-valid:text-[10px] pointer-events-none">Name</label>
          </div>
          <div className="relative group">
            <input type="email" name="email" id="email" required className="w-full bg-transparent border-b border-white/20 py-4 text-ice outline-none focus:border-gold transition-colors peer placeholder-transparent" placeholder="Email" />
            <label htmlFor="email" className="absolute left-0 top-4 text-ice/40 font-mono text-xs uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-gold peer-valid:-top-4 peer-valid:text-[10px] pointer-events-none">Email</label>
          </div>
          <div className="relative group md:col-span-2">
            <textarea name="message" id="message" required rows={4} className="w-full bg-transparent border-b border-white/20 py-4 text-ice outline-none focus:border-gold transition-colors peer placeholder-transparent resize-none" placeholder="Message"></textarea>
            <label htmlFor="message" className="absolute left-0 top-4 text-ice/40 font-mono text-xs uppercase tracking-widest transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:text-gold peer-valid:-top-4 peer-valid:text-[10px] pointer-events-none">Message</label>
          </div>
          
          <div className="md:col-span-2">
            {submitResult && (
              <p className={`text-sm font-mono mb-4 ${submitResult.success ? 'text-green-500' : 'text-red-500'}`}>
                {submitResult.message}
              </p>
            )}
            <div className="flex justify-end">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="font-mono text-xs uppercase tracking-widest text-obsidian bg-gold px-10 py-4 hover:bg-ice transition-colors magnetic disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </div>
        </motion.form>

        <div className="flex gap-8 border-t border-gold/10 pt-12 w-full justify-center">
          {[
            { icon: Github, href: 'https://github.com/AlDevelope' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/muhammad-almas-jinan-b0566a408' },
            { icon: Twitter, href: '#' },
            { icon: Dribbble, href: '#' }
          ].map((social, i) => (
            <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="p-4 border border-gold/20 rounded-full text-ice hover:text-gold hover:border-gold transition-colors magnetic">
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
