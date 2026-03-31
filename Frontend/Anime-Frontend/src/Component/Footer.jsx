import React from "react";
import { Mail, Twitter, Github, Instagram, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

// Footer component for an anime website
// Uses Tailwind CSS classes (assumes Tailwind is configured)
// Exports a default React component

export default function Footer({ onSubscribe = () => {}, onToggleTheme = () => {}, isDark = false }) {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-800 text-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">

          {/* Brand + description */}
          <div className="flex-1 min-w-[220px]">
            <div className="flex items-center gap-3">
              <img src="/logo192.png" alt="Anime logo" className="w-12 h-12 rounded-lg object-cover shadow-lg" />
              <div>
                <h3 className="text-xl font-semibold tracking-wide">OtakuHub</h3>
                <p className="text-sm text-slate-300">Your daily dose of anime — reviews, blogs, and community picks.</p>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-400">Built with ❤️ for fans. Follow us for updates and curated anime lists.</p>

            <div className="mt-4 flex items-center gap-3">
              <a aria-label="Twitter" href="#" className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition">
                <Twitter size={18} />
              </a>
              <a aria-label="Instagram" href="#" className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition">
                <Instagram size={18} />
              </a>
              <a aria-label="Github" href="#" className="p-2 rounded-md bg-white/5 hover:bg-white/10 transition">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div>
              <h4 className="font-medium">Explore</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li><a href="/popular" className="hover:underline">Popular</a></li>
                <li><a href="/latest" className="hover:underline">Latest</a></li>
                <li><a href="/reviews" className="hover:underline">Reviews</a></li>
                <li><a href="/genres" className="hover:underline">Genres</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium">Community</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li><a href="/forum" className="hover:underline">Forum</a></li>
                <li><a href="/events" className="hover:underline">Events</a></li>
                <li><a href="/contributors" className="hover:underline">Contribute</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium">Support</h4>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li><a href="/about" className="hover:underline">About</a></li>
                <li><a href="/contact" className="hover:underline">Contact</a></li>
                <li><a href="/privacy" className="hover:underline">Privacy</a></li>
                <li><a href="/terms" className="hover:underline">Terms</a></li>
              </ul>
            </div>
          </div>

          {/* Newsletter / actions */}
          <div className="flex-1 min-w-[240px]">
            <h4 className="font-medium">Stay updated</h4>
            <p className="mt-2 text-sm text-slate-300">Get weekly recommendations and new post alerts — no spam.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const email = e.currentTarget.elements.email?.value || "";
                onSubscribe(email);
                e.currentTarget.reset();
              }}
              className="mt-4 flex gap-2"
            >
              <label htmlFor="email" className="sr-only">Email</label>
              <input id="email" name="email" type="email" placeholder="you@animemail.com" required
                className="flex-1 rounded-md bg-white/5 placeholder:text-slate-400 border border-white/6 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <motion.button whileTap={{ scale: 0.98 }} whileHover={{ y: -2 }}
                className="px-4 py-2 rounded-md bg-indigo-600 text-white font-medium shadow-md hover:bg-indigo-500 transition"
                aria-label="Subscribe"
              >
                <Mail size={16} className="inline-block mr-2" />Subscribe
              </motion.button>
            </form>

            <div className="mt-4 flex items-center gap-3">
              <button onClick={() => onToggleTheme()} aria-pressed={isDark} title="Toggle theme"
                className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-md hover:bg-white/10 transition">
                {isDark ? <Moon size={16} /> : <Sun size={16} />} <span className="text-sm">Theme</span>
              </button>

              <a href="/rss.xml" className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded-md hover:bg-white/10 transition">
                RSS
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/6 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} OtakuHub — All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="/sitemap.xml" className="hover:underline">Sitemap</a>
            <a href="/archive" className="hover:underline">Archive</a>
            <a href="/press" className="hover:underline">Press</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
