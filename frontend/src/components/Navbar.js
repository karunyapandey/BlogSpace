import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import { ThemeContext } from '../ThemeContext';
import { Search, Moon, Sun, Home, Menu, LogIn, LogOut, Edit3, UserPlus } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search/${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMenuOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/90 backdrop-blur-xl shadow-glow">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-8 lg:px-12">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-white transition hover:text-sky-300">
          <div className="grid h-12 w-12 place-items-center rounded-3xl bg-gradient-to-br from-violet-500 to-sky-500 text-slate-950 shadow-glow">
            B
          </div>
          <span className="hidden sm:inline-block">BlogSpace</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden w-full max-w-xl flex-1 items-center gap-2 rounded-full border border-slate-700/90 bg-slate-900/80 px-4 py-2 shadow-soft transition focus-within:border-sky-400/80 md:flex">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search posts..."
            className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
          />
        </form>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/80 text-slate-200 transition hover:border-sky-400/70 hover:text-white"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <div className="hidden items-center gap-3 md:flex">
            {user ? (
              <>
                <Link to="/create" className="rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-violet-400/70 hover:text-white">
                  <Edit3 className="mr-2 inline-block h-4 w-4" /> Create Post
                </Link>
                <button onClick={handleLogout} className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-rose-400/70 hover:text-white">
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-sm text-slate-100 transition hover:border-sky-400/70 hover:text-white">
                  <LogIn className="h-4 w-4" /> Login
                </Link>
                <Link to="/signup" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                  <UserPlus className="h-4 w-4" /> Signup
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/80 text-slate-200 transition hover:border-sky-400/70 hover:text-white md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-800/70 bg-slate-950/95 px-6 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-4 flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-2">
            <Search className="h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts..."
              className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            />
          </form>
          <div className="flex flex-col gap-3">
            {user ? (
              <>
                <Link to="/create" onClick={() => setMenuOpen(false)} className="rounded-2xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition hover:border-violet-400/70 hover:text-white">
                  <Edit3 className="mr-2 inline-block h-4 w-4" /> Create Post
                </Link>
                <button onClick={handleLogout} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition hover:border-rose-400/70 hover:text-white">
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMenuOpen(false)} className="rounded-2xl border border-slate-700/80 bg-slate-900/80 px-4 py-3 text-sm text-slate-100 transition hover:border-sky-400/70 hover:text-white">
                  <LogIn className="mr-2 inline-block h-4 w-4" /> Login
                </Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
                  <UserPlus className="h-4 w-4" /> Signup
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;