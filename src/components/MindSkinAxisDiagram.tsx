'use client';

import React from 'react';
import Image from 'next/image';
import { 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Stethoscope, 
  Brain, 
  Activity 
} from 'lucide-react';

export function MindSkinAxisDiagram() {
  return (
    <div className="w-full bg-pearl/60 border border-accent/20 rounded-2xl md:rounded-3xl p-4 sm:p-10 lg:p-14 relative overflow-hidden shadow-xl shadow-foreground/[0.02]">
      {/* Background Decorative Gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-8 lg:mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-foreground text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-medium mb-4">
          <Activity className="w-3.5 h-3.5 text-accent shrink-0" />
          Our Integrative Approach
        </div>
        <h3 className="text-xl sm:text-3xl lg:text-4xl font-light text-foreground uppercase tracking-wide">
          The Mind–Skin Axis Cycle
        </h3>
        <p className="mt-3 text-sm sm:text-base text-foreground/75 font-light max-w-2xl mx-auto leading-relaxed">
          Understanding how psychological triggers translate into biological inflammation, and how SKMD Clinic intervenes to break this self-perpetuating loop.
        </p>
      </div>

      {/* Mind-Skin Connection Infographic Image */}
      <div className="max-w-3xl mx-auto mb-8 sm:mb-10 relative z-10">
        <div className="bg-[#faf9f4] border border-accent/25 rounded-2xl md:rounded-3xl p-3 sm:p-8 md:p-10 shadow-2xl shadow-foreground/[0.03] flex justify-center items-center">
          <Image
            src="/Mind–Skin Connection Infographic.png"
            alt="The Mind–Skin Connection - How the mind and skin affect each other"
            width={1292}
            height={1217}
            className="w-full max-w-2xl h-auto object-contain rounded-xl"
            priority
          />
        </div>
      </div>

      {/* SKMD Intervention Callout */}
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="bg-white border-2 border-accent/40 rounded-2xl p-5 pt-11 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-accent text-white px-4 py-1 rounded-bl-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            SKMD Intervention
          </div>

          <div className="max-w-4xl">
            <div className="flex items-start sm:items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-base sm:text-xl font-medium text-foreground tracking-tight">
                  At SKMD Clinic, our aim is to help break this cycle.
                </h4>
                <p className="text-xs sm:text-sm text-foreground/70 font-light mt-1 sm:mt-0">
                  We treat both ends of the axis concurrently, halting physical skin distress while calming nervous system activation.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-6 pt-6 border-t border-accent/10">
              {/* Pillar 1 */}
              <div className="bg-pearl/50 p-4 sm:p-5 rounded-xl border border-accent/10">
                <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider mb-2">
                  <Stethoscope className="w-4 h-4 shrink-0" />
                  1. Medical Dermatology Intervention
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed mb-3">
                  Targeted medical therapeutics, steroid-sparing creams, barrier-repair biomimetics, and in-clinic procedures to rapidly calm acute redness, open lesions, and systemic flare-ups.
                </p>
                <ul className="space-y-1.5 text-xs text-foreground/70 font-light">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>Repairs compromised epidermal moisture barrier</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>Quenches cellular inflammation & microbial dysbiosis</span>
                  </li>
                </ul>
              </div>

              {/* Pillar 2 */}
              <div className="bg-pearl/50 p-4 sm:p-5 rounded-xl border border-accent/10">
                <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider mb-2">
                  <Brain className="w-4 h-4 shrink-0" />
                  2. Psychodermatology & Mind-Skin Support
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed mb-3">
                  Evidence-backed psychodermatological guidance, nervous system down-regulation, trigger identification, and habit-reversal protocols that stop emotional stress from reaching your skin.
                </p>
                <ul className="space-y-1.5 text-xs text-foreground/70 font-light">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>Down-regulates neurogenic stress and cortisol output</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>Breaks itch-scratch, picking, and confidence-loss cycles</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-accent/10">
              <span className="text-xs text-foreground/60 font-light">
                Every consultation considers inflammatory status, lifestyle patterns, stress exposure, and behavioral triggers.
              </span>
              <a
                href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-center px-6 py-3 sm:py-2.5 bg-accent text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-accent/90 transition-all shadow-md shadow-accent/20"
              >
                Schedule Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MindSkinAxisDiagram;
