"use client" 

import * as React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion" 
import { Menu, X } from "lucide-react"

const Navbar1 = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)

  const menuItems = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Results", href: "#results" },
    { name: "Workshop", href: "#workshop" }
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
            <a href="/">
              SK<span className="text-accent/60 mx-0.5">|</span>MD
            </a>
          </motion.div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-2">
          {menuItems.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ y: -1 }}
            >
              <a 
                href={item.href} 
                className="px-6 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60 hover:text-accent transition-all duration-500 rounded-full hover:bg-accent/5"
              >
                {item.name}
              </a>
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
            href="#book"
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
            className="fixed inset-0 bg-background z-50 pt-24 px-10 lg:hidden pointer-events-auto overflow-hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-col space-y-10 mt-12">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                >
                  <a 
                    href={item.href} 
                    className="font-sans text-5xl text-foreground font-light tracking-tight uppercase hover:text-accent transition-all duration-500 block border-b border-accent/10 pb-6" 
                    onClick={toggleMenu}
                  >
                    {item.name}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="pt-12"
              >
                <a
                  href="#book"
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
