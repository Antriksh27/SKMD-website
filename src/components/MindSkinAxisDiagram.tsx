'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  Flame, 
  AlertCircle, 
  HeartCrack, 
  Repeat, 
  ShieldCheck, 
  Sparkles, 
  ArrowDown, 
  CheckCircle2,
  Stethoscope,
  Activity
} from 'lucide-react';

interface Step {
  id: number;
  label: string;
  badge: string;
  description: string;
  icon: React.ElementType;
  triggers: string[];
}

const steps: Step[] = [
  {
    id: 1,
    label: 'Stress (Mind Trigger)',
    badge: 'Stage 01',
    description: 'Work demands, emotional turmoil, sleep disruption, or life pressure stimulate the central nervous system, activating the hypothalamic-pituitary-adrenal (HPA) axis.',
    icon: Brain,
    triggers: ['Work / Life Pressure', 'Poor Sleep Quality', 'Anxiety & Cognitive Overload']
  },
  {
    id: 2,
    label: 'Inflammation & Hormonal Changes',
    badge: 'Stage 02',
    description: 'Surging cortisol, substance P, and inflammatory neuro-peptides dilate vessels, weaken the epidermal barrier, and overstimulate sebaceous and immune pathways.',
    icon: Flame,
    triggers: ['Cortisol & Histamine Surge', 'Immune Dysregulation', 'Barrier Integrity Decline']
  },
  {
    id: 3,
    label: 'Skin Flare',
    badge: 'Stage 03',
    description: 'Underlying genetic or biological susceptibilities emerge as visible eruptions: inflammatory acne, psoriasis plaques, severe eczema, or sudden hair fall.',
    icon: AlertCircle,
    triggers: ['Acne & Rosacea Flares', 'Psoriasis / Eczema Plaques', 'Telogen Effluvium (Hair Fall)']
  },
  {
    id: 4,
    label: 'Lower Confidence & Distress',
    badge: 'Stage 04',
    description: 'Visible physical lesions and discomfort create psychological distress, self-consciousness in social interactions, and feelings of frustration or helplessness.',
    icon: HeartCrack,
    triggers: ['Social Self-Consciousness', 'Compulsive Checking / Picking', 'Loss of Everyday Ease']
  },
  {
    id: 5,
    label: 'More Stress (Mind)',
    badge: 'Stage 05',
    description: 'The anxiety surrounding unpredictable flares and prolonged skin discomfort amplifies mental stress, looping directly back into systemic inflammation and chronic skin flares.',
    icon: Repeat,
    triggers: ['Fear of Flare-Ups', 'Heightened Neuro-Sensitivity', 'The Self-Perpetuating Loop']
  }
];

export function MindSkinAxisDiagram() {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <div className="w-full bg-pearl/60 border border-accent/20 rounded-2xl md:rounded-3xl p-6 sm:p-10 lg:p-14 relative overflow-hidden shadow-xl shadow-foreground/[0.02]">
      {/* Background Decorative Gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-12 lg:mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-foreground text-xs uppercase tracking-[0.25em] font-medium mb-4">
          <Activity className="w-3.5 h-3.5 text-accent" />
          Our Integrative Approach
        </div>
        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light text-foreground uppercase tracking-wide">
          The Mind–Skin Axis Cycle
        </h3>
        <p className="mt-3 text-sm sm:text-base text-foreground/75 font-light max-w-2xl mx-auto leading-relaxed">
          Understanding how psychological triggers translate into biological inflammation, and how SKMD Clinic intervenes to break this self-perpetuating loop.
        </p>
      </div>

      {/* Desktop & Tablet Cycle Layout */}
      <div className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-3 relative items-stretch">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === step.id;

            return (
              <React.Fragment key={step.id}>
                {/* Step Card */}
                <motion.div
                  whileHover={{ y: -4 }}
                  onClick={() => setActiveStep(step.id)}
                  className={`cursor-pointer rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between relative border ${
                    isSelected
                      ? 'bg-white border-accent shadow-lg shadow-accent/10 ring-1 ring-accent'
                      : 'bg-white/80 hover:bg-white border-accent/15 hover:border-accent/40'
                  }`}
                >
                  {/* Top indicator */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full ${
                        isSelected ? 'bg-accent text-white' : 'bg-accent/10 text-foreground/70'
                      }`}>
                        {step.badge}
                      </span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        isSelected ? 'bg-accent/20 text-accent' : 'bg-pearl text-foreground/60'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h4 className="text-base font-medium text-foreground tracking-tight mb-2">
                      {step.label}
                    </h4>

                    <p className="text-xs text-foreground/70 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </div>

                  {/* Triggers */}
                  <div className="mt-4 pt-3 border-t border-accent/10">
                    <span className="text-[9px] uppercase tracking-wider text-accent font-bold block mb-1.5">
                      Key Factors
                    </span>
                    <ul className="space-y-1">
                      {step.triggers.map((t, i) => (
                        <li key={i} className="text-[11px] text-foreground/75 font-light flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Step selection indicator glow */}
                  {isSelected && (
                    <motion.div 
                      layoutId="activeBorder"
                      className="absolute inset-0 border-2 border-accent rounded-2xl pointer-events-none"
                    />
                  )}
                </motion.div>

                {/* Arrow Connector for Mobile / Tablet Flow */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center items-center py-1 text-accent/60">
                    <ArrowDown className="w-4 h-4 animate-bounce" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Cyclic Feedback Arrow (Desktop Illustration) */}
        <div className="hidden lg:block mt-6 relative">
          <div className="relative border-t-2 border-dashed border-accent/40 pt-4 flex items-center justify-between px-8 text-xs text-foreground/70">
            <div className="flex items-center gap-2 text-accent font-medium uppercase tracking-wider text-[11px]">
              <Repeat className="w-4 h-4" />
              <span>Perpetual Loop: More Stress (Stage 05) triggers fresh inflammation & recurrent Skin Flares</span>
            </div>
            <span className="text-foreground/50 text-[10px] uppercase tracking-widest">
              Mind ⇄ Skin Bidirectional Pathway
            </span>
          </div>
        </div>

        {/* SKMD Intervention Callout - Always Shown */}
        <div className="mt-10 bg-white border-2 border-accent/40 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-accent text-white px-4 py-1 rounded-bl-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            SKMD Intervention
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg sm:text-xl font-medium text-foreground tracking-tight">
                  At SKMD Clinic, our aim is to help break this cycle.
                </h4>
                <p className="text-xs sm:text-sm text-foreground/70 font-light">
                  We treat both ends of the axis concurrently—halting physical skin distress while calming nervous system activation.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-accent/10">
              {/* Pillar 1 */}
              <div className="bg-pearl/50 p-5 rounded-xl border border-accent/10">
                <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider mb-2">
                  <Stethoscope className="w-4 h-4" />
                  1. Medical Dermatology Intervention
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed mb-3">
                  Targeted medical therapeutics, steroid-sparing creams, barrier-repair biomimetics, and in-clinic procedures to rapidly calm acute redness, open lesions, and systemic flare-ups.
                </p>
                <ul className="space-y-1 text-xs text-foreground/70 font-light">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                    Repairs compromised epidermal moisture barrier
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                    Quenches cellular inflammation & microbial dysbiosis
                  </li>
                </ul>
              </div>

              {/* Pillar 2 */}
              <div className="bg-pearl/50 p-5 rounded-xl border border-accent/10">
                <div className="flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-wider mb-2">
                  <Brain className="w-4 h-4" />
                  2. Psychodermatology & Mind-Skin Support
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed mb-3">
                  Evidence-backed psychodermatological guidance, nervous system down-regulation, trigger identification, and habit-reversal protocols that stop emotional stress from reaching your skin.
                </p>
                <ul className="space-y-1 text-xs text-foreground/70 font-light">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                    Down-regulates neurogenic stress and cortisol output
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                    Breaks itch-scratch, picking, and confidence-loss cycles
                  </li>
                </ul>
              </div>
            </div>

            {/* Direct CTA */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-accent/10">
              <span className="text-xs text-foreground/60 font-light">
                Every consultation considers inflammatory status, lifestyle patterns, stress exposure, and behavioral triggers.
              </span>
              <a
                href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-6 py-2.5 bg-accent text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-accent/90 transition-all shadow-md shadow-accent/20"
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
