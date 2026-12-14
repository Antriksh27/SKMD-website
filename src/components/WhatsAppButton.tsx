'use client';

const WHATSAPP_NUMBER = '919084700127';
const DEFAULT_MESSAGE =
  'Hello SK|MD Clinic, I would like to inquire about a consultation.';

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SK|MD Clinic on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white p-3.5 sm:px-4 sm:py-3.5 shadow-lg shadow-black/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        className="w-6 h-6 sm:w-6 sm:h-6 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.356.616 4.653 1.787 6.678L2.56 29.333l6.827-1.79A13.28 13.28 0 0 0 16.002 29.333c7.362 0 13.331-5.972 13.331-13.333 0-7.36-5.969-13.333-13.331-13.333Zm0 24.442a11.08 11.08 0 0 1-5.65-1.546l-.405-.24-4.051 1.062 1.081-3.949-.264-.42a11.06 11.06 0 0 1-1.7-5.896c0-6.12 4.98-11.1 11.102-11.1 6.12 0 11.1 4.98 11.1 11.1 0 6.122-4.98 11.101-11.1 11.101Zm6.088-8.316c-.334-.167-1.974-.974-2.28-1.085-.305-.111-.528-.167-.751.167-.223.334-.862 1.085-1.057 1.308-.195.223-.39.25-.724.084-.334-.167-1.41-.52-2.686-1.658-.993-.886-1.663-1.98-1.858-2.314-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.111-.223.056-.418-.028-.585-.084-.167-.751-1.81-1.03-2.478-.271-.651-.546-.563-.751-.573-.194-.01-.417-.012-.64-.012s-.585.084-.891.418c-.306.334-1.169 1.142-1.169 2.785s1.197 3.231 1.364 3.454c.167.223 2.356 3.597 5.706 5.043.797.344 1.419.55 1.904.704.8.254 1.528.218 2.104.132.642-.096 1.974-.807 2.252-1.586.278-.78.278-1.448.195-1.586-.084-.139-.306-.223-.64-.39Z" />
      </svg>
      <span className="hidden sm:inline-block text-xs font-heading tracking-[0.14em] uppercase pr-0.5">
        WhatsApp
      </span>
    </a>
  );
}
