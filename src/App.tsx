/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Gamepad2, 
  Sword, 
  Puzzle, 
  Compass, 
  Ghost, 
  Zap, 
  Target, 
  LayoutGrid, 
  Dices, 
  Skull, 
  Crosshair, 
  Monitor,
  ExternalLink,
  ChevronRight
} from "lucide-react";

const categories = [
  { name: "All Games", icon: LayoutGrid, url: "https://4fnet.xyz/all-games/", color: "from-blue-500 to-cyan-500" },
  { name: "Action", icon: Sword, url: "https://4fnet.xyz/action/", color: "from-red-500 to-orange-500" },
  { name: "Casual", icon: Dices, url: "https://4fnet.xyz/casual/", color: "from-green-500 to-emerald-500" },
  { name: "Adventure", icon: Compass, url: "https://4fnet.xyz/adventure/", color: "from-yellow-500 to-amber-500" },
  { name: "Puzzle", icon: Puzzle, url: "https://4fnet.xyz/puzzle/", color: "from-purple-500 to-pink-500" },
  { name: "Fighting", icon: Zap, url: "https://4fnet.xyz/fighting/", color: "from-orange-600 to-red-600" },
  { name: "RPG", icon: Gamepad2, url: "https://4fnet.xyz/rpg/", color: "from-indigo-500 to-blue-500" },
  { name: "Arcade", icon: Target, url: "https://4fnet.xyz/arcade/", color: "from-pink-500 to-rose-500" },
  { name: "Anime", icon: Skull, url: "https://4fnet.xyz/anime/", color: "from-fuchsia-500 to-purple-500" },
  { name: "Horror", icon: Ghost, url: "https://4fnet.xyz/horror/", color: "from-gray-700 to-black" },
  { name: "FPS", icon: Crosshair, url: "https://4fnet.xyz/fps/", color: "from-red-700 to-red-900" },
  { name: "Simulation", icon: Monitor, url: "https://4fnet.xyz/simulation/", color: "from-teal-500 to-cyan-600" },
];

const officialLinks = [
  { name: "4FNet Official Website", url: "https://4fnet.xyz/" },
  { name: "4FNet Linktree", url: "https://linktr.ee/4fnet" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
              <Gamepad2 className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              4FNet Pc Games
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-cyan-400 transition-colors">Home</a>
            <a href="#categories" className="hover:text-cyan-400 transition-colors">Categories</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#links" className="hover:text-cyan-400 transition-colors">Links</a>
          </nav>
          <button className="md:hidden p-2 text-gray-400">
            <LayoutGrid className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505]" />
            <img 
              src="https://picsum.photos/seed/gaming/1920/1080" 
              alt="Gaming Background" 
              className="w-full h-full object-cover opacity-40"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 uppercase italic">
                Download <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Pc Games</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                Your ultimate directory for the best PC gaming experiences. 
                Explore thousands of titles across all genres.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="#categories" 
                  className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs hover:bg-cyan-400 transition-all duration-300"
                >
                  Browse Categories
                </a>
                <a 
                  href="https://4fnet.xyz/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-8 py-4 border border-white/20 hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 font-bold uppercase tracking-widest text-xs"
                >
                  Official Site
                </a>
              </div>
            </motion.div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent shadow-[0_0_20px_rgba(6,182,212,0.5)]" />
        </section>

        {/* Categories Section */}
        <section id="categories" className="py-24 px-4 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-2 uppercase italic">Game Categories</h2>
              <p className="text-gray-500">Explore games by your favorite genre</p>
            </div>
            <div className="h-px flex-grow mx-8 bg-white/10 hidden md:block" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat, idx) => (
              <motion.a
                key={cat.name}
                href={cat.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-xl bg-white/5 border border-white/10 p-6 hover:border-cyan-500/50 transition-all duration-500"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <cat.icon className="w-8 h-8 mb-4 text-gray-400 group-hover:text-cyan-400 transition-colors duration-300" />
                  <h3 className="text-xl font-bold mb-1 group-hover:text-white transition-colors">{cat.name}</h3>
                  <div className="flex items-center text-xs text-gray-500 group-hover:text-cyan-400 transition-colors uppercase tracking-widest">
                    Explore <ChevronRight className="w-3 h-3 ml-1" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Official Links Section */}
        <section id="links" className="py-24 bg-white/5 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold tracking-tight mb-4 uppercase italic">Our Official Links</h2>
            <p className="text-gray-500 mb-12 max-w-xl mx-auto">Connect with us on our official platforms for the latest updates and game releases.</p>
            
            <div className="flex flex-wrap justify-center gap-6">
              {officialLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-8 py-4 bg-black border border-white/10 hover:border-cyan-500 group transition-all duration-300"
                >
                  <span className="font-bold uppercase tracking-widest text-sm">{link.name}</span>
                  <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-4 max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-6 uppercase italic">About 4FNet Gaming Hub</h2>
          <p className="text-gray-400 leading-relaxed text-lg">
            4FNet Pc Games is dedicated to providing gamers with a curated directory of high-quality PC games. 
            Our mission is to make game discovery easy and accessible for everyone. Whether you're into 
            high-octane action, immersive RPGs, or spine-chilling horror, we've got you covered.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-cyan-500 rounded flex items-center justify-center">
                <Gamepad2 className="w-4 h-4 text-black" />
              </div>
              <span className="text-lg font-bold tracking-tighter">4FNet Pc Games</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              The ultimate destination for PC gamers. Quality titles, easy navigation, and a community of passionate players.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {categories.slice(0, 5).map(cat => (
                <li key={cat.name}>
                  <a href={cat.url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">{cat.name} Games</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Official</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              {officialLinks.map(link => (
                <li key={link.url}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            © 2026 4FNet Gaming Hub. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-600 text-xs tracking-widest uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
