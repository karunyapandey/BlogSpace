import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800/60 bg-slate-950/80 py-16 text-slate-300 backdrop-blur-xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(124,58,237,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.14),_transparent_30%)] opacity-70" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white">BlogSpace</h2>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Modern storytelling for creators, entrepreneurs, and startup builders.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <Link to="/" className="transition hover:text-white">Home</Link>
            <Link to="/login" className="transition hover:text-white">Login</Link>
            <Link to="/signup" className="transition hover:text-white">Signup</Link>
            <Link to="/create" className="transition hover:text-white">Write</Link>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Stay connected</p>
            <div className="flex items-center gap-4 text-slate-300">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-700/70 p-3 transition hover:border-slate-500/75 hover:bg-slate-900/80">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-700/70 p-3 transition hover:border-slate-500/75 hover:bg-slate-900/80">
                <Linkedin size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="rounded-2xl border border-slate-700/70 p-3 transition hover:border-slate-500/75 hover:bg-slate-900/80">
                <Twitter size={18} />
              </a>
              <a href="mailto:hello@blogspace.com" className="rounded-2xl border border-slate-700/70 p-3 transition hover:border-slate-500/75 hover:bg-slate-900/80">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Premium design</p>
            <p className="text-sm leading-7 text-slate-400">Smooth animations, responsive patterns, and glassmorphism create a premium experience across every page.</p>
          </div>

          <div className="rounded-3xl border border-slate-800/90 bg-slate-950/70 p-6 shadow-soft backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Newsletter</p>
            <p className="mt-3 text-sm text-slate-300">Get the latest blog drops, UX tips, and product stories.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <input type="email" placeholder="Your email" className="min-w-0 flex-1 rounded-2xl border border-slate-800/80 bg-slate-900/75 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-violet-400/80 focus:ring-2 focus:ring-violet-500/20" />
              <button className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-[0_25px_120px_rgba(124,58,237,0.25)]">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/60 pt-8 text-center text-sm text-slate-500">
          © 2026 BlogSpace. Crafted with motion, glassmorphism, and thoughtful storytelling.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
