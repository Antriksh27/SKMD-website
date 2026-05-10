"use client" 

import * as React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion" 
import { Menu, X, ChevronDown } from "lucide-react"
import Link from "next/link"

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const menuItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { 
      name: "Services", 
      href: "/services",
      subItems: [
        { name: "Skin", href: "/services/skin" },
        { name: "Hair", href: "/services/hair" },
        { name: "Mind & Body", href: "/services/mind-body" }
      ]
    },
    { name: "Results", href: "/results" },
    { name: "Contact", href: "/contact" }
  ]

  return (
    <div className="fixed top-0 left-0 right-0 flex justify-center w-full py-6 px-4 z-50 pointer-events-none">
      <motion.div 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-between px-10 py-4 bg-background/90 backdrop-blur-2xl border border-accent/10 rounded-full shadow-2xl shadow-foreground/[0.05] w-full max-w-6xl relative z-10 pointer-events-auto"
      >
        <div className="flex items-center">
          <motion.div
            className="font-sans font-bold text-2xl tracking-[0.3em] text-foreground mr-10 cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <Link href="/">
              SK<span className="text-accent/60 mx-0.5">|</span>MD
            </Link>
          </motion.div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2">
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

        {/* Mobile Menu Button */}
        <motion.button 
          className="lg:hidden flex items-center p-2 text-foreground" 
          onClick={toggleMenu} 
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </motion.button>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-background z-50 pt-24 px-10 lg:hidden pointer-events-auto overflow-y-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col space-y-8 mt-12 pb-24">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="border-b border-accent/10 pb-6"
                >
                  <Link 
                    href={item.href} 
                    className="font-sans text-4xl sm:text-5xl text-foreground font-light tracking-tight uppercase hover:text-accent transition-all duration-500 block mb-2" 
                    onClick={toggleMenu}
                  >
                    {item.name}
                  </Link>

                  {/* Mobile Submenu */}
                  {item.subItems && (
                    <div className="pl-6 mt-6 space-y-4 border-l border-accent/20">
                      {item.subItems.map((subItem) => (
                        <Link 
                          key={subItem.name}
                          href={subItem.href} 
                          className="font-sans text-2xl text-foreground/70 font-light tracking-tight uppercase hover:text-accent transition-all duration-500 block" 
                          onClick={toggleMenu}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="pt-8"
              >
                <a
                  href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-10 py-6 text-sm font-bold uppercase tracking-[0.3em] text-background bg-accent rounded-full shadow-2xl shadow-accent/20"
                  onClick={toggleMenu}
                >
                  Book Consultation
                </a>
              </motion.div>
            </div>
            
            <motion.button
              className="absolute top-10 right-10 p-4 bg-foreground/5 rounded-full"
              onClick={toggleMenu}
              whileTap={{ scale: 0.9 }}
            >
              <X className="h-7 w-7 text-foreground" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { Navbar1 }
