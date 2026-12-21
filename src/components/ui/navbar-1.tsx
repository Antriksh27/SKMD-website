"use client"

import * as React from "react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"
import Link from "next/link"

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen((prev) => !prev)
  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen])

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    {
      name: "Services",
      href: "/services",
      subItems: [
        { name: "Skin", href: "/services/skin" },
        { name: "Hair", href: "/services/hair" },
        { name: "Mind-Skin", href: "/services/mind-skin" }
      ]
    },
    { name: "Results", href: "/results" },
    { name: "Contact", href: "/contact" }
  ]

  return (
    <div className="fixed top-0 left-0 right-0 flex justify-center w-full py-3 px-3 sm:py-5 sm:px-4 z-50 pointer-events-none">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between px-5 py-2.5 sm:px-8 sm:py-3 lg:px-10 lg:py-3.5 bg-background/95 backdrop-blur-2xl border border-accent/15 rounded-full shadow-2xl shadow-foreground/[0.05] w-full max-w-6xl relative z-10 pointer-events-auto"
      >
        <div className="flex items-center">
          <motion.div
            className="mr-2 lg:mr-10 cursor-pointer shrink-0"
            whileHover={{ scale: 1.02 }}
          >
            <Link href="/" onClick={closeMenu} className="flex flex-col items-start leading-none">
              <span className="font-ovo text-xl sm:text-2xl tracking-[0.22em] sm:tracking-[0.3em] text-foreground">
                SK<span className="text-accent/60 mx-0.5">|</span>MD
              </span>
              <span className="font-sans text-[7px] sm:text-[8px] uppercase tracking-[0.22em] sm:tracking-[0.28em] text-accent font-semibold mt-1 whitespace-nowrap">
                Mindful Dermatology
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2" aria-label="Main navigation">
          {menuItems.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ y: -1 }}
              className="relative group"
            >
              <Link
                href={item.href}
                className="px-6 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60 hover:text-accent transition-all duration-500 rounded-full hover:bg-accent/5 inline-flex items-center gap-1.5"
              >
                {item.name}
                {item.subItems && (
                  <ChevronDown className="w-3 h-3 group-hover:rotate-180 transition-transform duration-300" />
                )}
              </Link>

              {/* Desktop Dropdown */}
              {item.subItems && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="bg-background/95 backdrop-blur-xl border border-accent/10 rounded-sm shadow-2xl overflow-hidden py-3">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.name}
                        href={subItem.href}
                        className="block px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/70 hover:text-accent hover:bg-accent/5 transition-colors"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <motion.div
          className="hidden lg:block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <a
            href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 text-[11px] font-bold uppercase tracking-[0.3em] text-background bg-accent rounded-full hover:bg-accent/90 transition-all duration-500 shadow-xl shadow-accent/10"
          >
            Consultation
          </a>
        </motion.div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-3.5 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-background bg-accent rounded-full hover:bg-accent/90 transition-colors"
          >
            Book
          </a>
          <motion.button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="flex items-center justify-center w-11 h-11 text-foreground rounded-full hover:bg-accent/5 transition-colors"
            onClick={toggleMenu}
            whileTap={{ scale: 0.9 }}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-background z-50 lg:hidden pointer-events-auto flex flex-col overflow-y-auto"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Sticky Overlay Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-background/95 backdrop-blur-md border-b border-accent/10">
              <Link
                href="/"
                onClick={closeMenu}
                className="flex flex-col items-start leading-none"
              >
                <span className="font-ovo text-xl tracking-[0.25em] text-foreground">
                  SK<span className="text-accent/60 mx-0.5">|</span>MD
                </span>
                <span className="font-sans text-[7px] uppercase tracking-[0.22em] text-accent font-semibold mt-1 whitespace-nowrap">
                  Mindful Dermatology
                </span>
              </Link>
              <motion.button
                type="button"
                aria-label="Close navigation menu"
                className="flex items-center justify-center w-11 h-11 bg-foreground/5 rounded-full text-foreground"
                onClick={closeMenu}
                whileTap={{ scale: 0.9 }}
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            <nav className="flex flex-col space-y-5 px-6 sm:px-10 pt-8 pb-12 flex-1" aria-label="Mobile navigation">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="border-b border-accent/10 pb-4"
                >
                  <Link
                    href={item.href}
                    className="font-sans text-2xl sm:text-3xl text-foreground font-light tracking-wide uppercase hover:text-accent transition-colors duration-300 block py-1"
                    onClick={closeMenu}
                  >
                    {item.name}
                  </Link>

                  {/* Mobile Submenu */}
                  {item.subItems && (
                    <div className="pl-4 mt-3 space-y-2.5 border-l border-accent/25">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className="font-sans text-base sm:text-lg text-foreground/75 font-light tracking-wider uppercase hover:text-accent transition-colors duration-300 block py-1"
                          onClick={closeMenu}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.4 }}
                className="pt-4 space-y-3"
              >
                <a
                  href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-8 py-4 text-xs font-bold uppercase tracking-[0.25em] text-background bg-accent rounded-full shadow-xl shadow-accent/20"
                  onClick={closeMenu}
                >
                  Book Consultation
                </a>
                <a
                  href="tel:+919084700127"
                  className="inline-flex items-center justify-center w-full px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-foreground border border-accent/25 rounded-full hover:bg-accent/5 transition-colors"
                  onClick={closeMenu}
                >
                  Call +91 90847 00127
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { Navbar1 }
