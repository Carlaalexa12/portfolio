
'use client';
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import { useState } from "react";

export default function Page(){
  const [status, setStatus] = useState<"idle"|"sent">("idle");
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeader eyebrow="Say hello" title="Contact" lead="Use the form below or email me at hello@carlamiranda.com" />
        {status === "sent" ? (
          <div className="p-4 border border-tealbrand rounded-2xl text-slate-700">Thanks! I’ll get back to you soon.</div>
        ) : (
          <form onSubmit={(e)=>{e.preventDefault(); setStatus('sent')}} className="grid gap-4">
            <label className="grid gap-1">
              <span className="text-sm text-slate-600">Name</span>
              <input required className="rounded-2xl border border-slate-200 px-3 py-2" name="name" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-slate-600">Email</span>
              <input required type="email" className="rounded-2xl border border-slate-200 px-3 py-2" name="email" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-slate-600">Message</span>
              <textarea required rows={6} className="rounded-2xl border border-slate-200 px-3 py-2" name="message" />
            </label>
            <button className="btn btn-primary">Send</button>
            <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" /> {/* honeypot */}
          </form>
          
        )}

        
        
      </main>
      
      <Footer />
      
    </div>
  );
}
