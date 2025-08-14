import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="bg-gradient-to-r from-blue-800 to-blue-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <motion.div 
              className="flex-shrink-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-white font-bold text-xl tracking-tight">LogiFlux</span>
            </motion.div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  href="#" 
                  className="text-white hover:bg-blue-700 px-3 py-2 rounded-md font-medium"
                >
                  Tableau de bord
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  href="#" 
                  className="text-blue-200 hover:bg-blue-700 hover:text-white px-3 py-2 rounded-md font-medium"
                >
                  Livraisons
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  href="#" 
                  className="text-blue-200 hover:bg-blue-700 hover:text-white px-3 py-2 rounded-md font-medium"
                >
                  Entrepôts
                </motion.a>
                <motion.a 
                  whileHover={{ scale: 1.05 }}
                  href="#" 
                  className="text-blue-200 hover:bg-blue-700 hover:text-white px-3 py-2 rounded-md font-medium"
                >
                  Rapports
                </motion.a>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center md:ml-6">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="p-1 rounded-full text-blue-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-800 focus:ring-white"
              >
                <span className="sr-only">Voir les notifications</span>
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </motion.button>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="ml-3 relative"
              >
                <div>
                  <button className="max-w-xs bg-blue-800 rounded-full flex items-center text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-800 focus:ring-white" id="user-menu" aria-haspopup="true">
                    <span className="sr-only">Ouvrir le menu utilisateur</span>
                    <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                      AD
                    </div>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="bg-blue-800 inline-flex items-center justify-center p-2 rounded-md text-blue-200 hover:text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-800 focus:ring-white"
            >
              <span className="sr-only">Ouvrir le menu principal</span>
              <svg className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <svg className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="bg-blue-700 text-white block px-3 py-2 rounded-md text-base font-medium">Tableau de bord</a>
            <a href="#" className="text-blue-200 hover:bg-blue-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Livraisons</a>
            <a href="#" className="text-blue-200 hover:bg-blue-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Entrepôts</a>
            <a href="#" className="text-blue-200 hover:bg-blue-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">Rapports</a>
          </div>
          <div className="pt-4 pb-3 border-t border-blue-700">
            <div className="flex items-center px-5">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                  AD
                </div>
              </div>
              <div className="ml-3">
                <div className="text-base font-medium leading-none text-white">Admin Demo</div>
                <div className="text-sm font-medium leading-none text-blue-200 mt-1">admin@logiflux.com</div>
              </div>
              <button className="ml-auto bg-blue-800 flex-shrink-0 p-1 rounded-full text-blue-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-blue-800 focus:ring-white">
                <span className="sr-only">Voir les notifications</span>
                <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
