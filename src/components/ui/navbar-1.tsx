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
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-between px-8 py-3 bg-white/80 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl w-full max-w-5xl relative z-10 pointer-events-auto"
      >
        <div className="flex items-center">
          <motion.div
            className="font-serif font-bold text-xl tracking-[0.2em] text-charcoal mr-8 cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <a href="/">
              SK|MD
            </a>
          </motion.div>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {menuItems.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ y: -1 }}
            >
              <a 
                href={item.href} 
                className="px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal/60 hover:text-charcoal transition-all duration-300 rounded-full hover:bg-charcoal/5"
              >
                {item.name}
              </a>
            </motion.div>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <motion.div
          className="hidden md:block"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <a
            href="#book"
            className="inline-flex items-center justify-center px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-white bg-accent rounded-full hover:bg-accent/90 transition-all duration-500 shadow-lg shadow-accent/20"
          >
            Book Now
          </a>
        </motion.div>

        {/* Mobile Menu Button */}
        <motion.button 
          className="md:hidden flex items-center p-2 text-charcoal" 
          onClick={toggleMenu} 
          whileTap={{ scale: 0.9 }}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </motion.div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-white/98 backdrop-blur-2xl z-50 pt-24 px-8 md:hidden pointer-events-auto"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-col space-y-6 mt-12">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <a 
                    href={item.href} 
                    className="font-serif text-5xl text-charcoal hover:italic transition-all duration-300 block border-b border-charcoal/5 pb-4" 
                    onClick={toggleMenu}
                  >
                    {item.name}
                  </a>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="pt-12"
              >
                <a
                  href="#book"
                  className="inline-flex items-center justify-center w-full px-5 py-5 text-xs font-bold uppercase tracking-[0.2em] text-white bg-accent rounded-full shadow-2xl shadow-accent/20"
                  onClick={toggleMenu}
                >
                  Book Consultation
                </a>
              </motion.div>
            </div>
            
            <motion.button
              className="absolute top-8 right-8 p-3 bg-charcoal/5 rounded-full"
              onClick={toggleMenu}
              whileTap={{ scale: 0.9 }}
            >
              <X className="h-6 w-6 text-charcoal" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { Navbar1 }
