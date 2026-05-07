import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Clock3, Heart, Eye, Search, BookOpen, UserCircle2, Mail, TrendingUp, Layers } from 'lucide-react';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import Toast from './Toast';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletter, setNewsletter] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        setPosts(res.data.map((post) => ({ ...post, likes: post.likes || [], tags: post.tags || [] })));
      } catch (err) {
        console.error(err);
        setToast({ message: 'Unable to load posts right now.', type: 'error' });
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const featuredPosts = useMemo(() => posts.slice(0, 3), [posts]);
  const trendingPosts = useMemo(() => posts.slice(0, 5), [posts]);
  const categories = useMemo(() => [...new Set(posts.flatMap((post) => post.tags || []))].slice(0, 8), [posts]);

  const popularAuthors = [
    { name: 'Avery Morgan', role: 'Product storyteller', avatar: 'AM', posts: 18 },
    { name: 'Noah Reed', role: 'Growth strategist', avatar: 'NR', posts: 14 },
    { name: 'Mia Chen', role: 'Design leader', avatar: 'MC', posts: 11 },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletter.trim()) {
      setToast({ message: 'Enter a valid email to subscribe.', type: 'error' });
      return;
    }
    setToast({ message: 'You are subscribed to the newsletter!', type: 'success' });
    setNewsletter('');
  };

  return (
    <div className="relative overflow-hidden bg-slate-950 text-slate-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.24),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.16),_transparent_20%)]" />
      <div className="pointer-events-none absolute left-[-4rem] top-24 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl animate-float" />
      <div className="pointer-events-none absolute right-[-3rem] top-32 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl animate-float" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col gap-16 px-6 py-8 sm:px-8 lg:px-12">
        <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-glow backdrop-blur-2xl sm:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_35%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-800/80 px-4 py-2 text-sm text-slate-200 shadow-soft backdrop-blur-xl">
                <Sparkles className="h-4 w-4 text-violet-300" />
                Weekly editorial picks for modern creators.
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-white sm:text-6xl">
                Build a premium blog experience with <span className="bg-gradient-to-r from-violet-300 via-sky-300 to-white bg-clip-text text-transparent">motion, glass, and storytelling</span>.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                Share your best ideas, attract readers, and grow your audience with a polished blog UI designed to feel modern, energetic, and delightful.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/create"
                  className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-violet-500 to-sky-500 px-7 py-4 text-sm font-semibold text-white shadow-glow transition duration-300 hover:-translate-y-1 hover:shadow-[0_25px_90px_rgba(59,130,246,0.25)]"
                >
                  Start Writing
                </Link>
                <Link
                  to="/search/"
                  className="inline-flex items-center justify-center rounded-3xl border border-slate-700/80 bg-slate-950/80 px-7 py-4 text-sm font-semibold text-slate-200 transition duration-300 hover:border-violet-400/60 hover:text-white"
                >
                  Explore Trending
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative mx-auto w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-xl sm:p-8"
            >
              <div className="absolute -left-16 top-8 h-28 w-28 rounded-full bg-violet-500/10 blur-3xl" />
              <div className="absolute right-0 top-16 h-24 w-24 rounded-full bg-sky-400/10 blur-3xl" />
              <div className="space-y-5">
                <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-soft">
                  <div>
                    <p className="text-sm uppercase tracking-[0.26em] text-slate-400">Featured Story</p>
                    <h2 className="mt-3 text-2xl font-semibold text-white">How to launch your next viral blog in 30 days.</h2>
                  </div>
                  <div className="grid h-14 w-14 place-items-center rounded-3xl bg-violet-500/15 text-violet-300">
                    <BookOpen size={24} />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-violet-400/40">
                    <p className="text-sm text-slate-400">Popular category</p>
                    <p className="mt-3 text-xl font-semibold text-white">Product Design</p>
                  </div>
                  <div className="rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-sky-400/40">
                    <p className="text-sm text-slate-400">New author</p>
                    <p className="mt-3 text-xl font-semibold text-white">Avery Morgan</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Featured posts</p>
                <h2 className="text-3xl font-semibold text-white">Selected stories for your next idea</h2>
              </div>
              <Link to="/search/" className="text-sm font-semibold text-slate-200 transition hover:text-white">
                View all posts
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {loading
                ? Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="animate-pulse rounded-[2rem] border border-slate-800/60 bg-slate-900/70 p-6" />
                  ))
                : featuredPosts.map((post) => (
                    <motion.article
                      key={post._id}
                      whileHover={{ y: -8 }}
                      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 shadow-soft transition duration-300"
                    >
                      <div className="relative h-56 overflow-hidden bg-slate-800">
                        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(59,130,246,0.3),rgba(124,58,237,0.35))] opacity-80" />
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100" style={{ transformOrigin: 'center' }} />
                        <div className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-gradient-to-t from-slate-950/90 to-transparent p-5" />
                        <div className="absolute bottom-5 left-5 flex flex-wrap items-center gap-2">
                          {post.tags?.slice(0, 2).map((tag, idx) => (
                            <span key={idx} className="rounded-full bg-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-slate-200">
                              {tag || 'General'}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-4 p-6">
                        <div className="flex items-center gap-3 text-xs text-slate-400">
                          <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/80 px-3 py-1">
                            <Eye size={14} /> {post.views || 0} views
                          </span>
                          <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/80 px-3 py-1">
                            <Clock3 size={14} /> {Math.max(1, Math.ceil((post.content?.split(' ').length || 120) / 200))} min read
                          </span>
                        </div>
                        <div className="space-y-3">
                          <h3 className="text-xl font-semibold text-white transition group-hover:text-violet-300">
                            <Link to={`/post/${post._id}`}>{post.title}</Link>
                          </h3>
                          <p className="text-sm leading-6 text-slate-400">{post.content?.substring(0, 110)}...</p>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
                          <span className="inline-flex items-center gap-2"><UserCircle2 size={16} /> {post.userId?.username || 'Anonymous'}</span>
                          <span className="inline-flex items-center gap-2 text-violet-300"><Heart size={16} /> {(post.likes || []).length}</span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
            </div>
          </div>

          <aside className="space-y-8 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft backdrop-blur-xl">
            <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/70 p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Trending tags</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">Categories</h3>
                </div>
                <Layers size={24} className="text-violet-300" />
              </div>
              <div className="flex flex-wrap gap-3"> 
                {categories.length === 0 ? (
                  <div className="h-24 w-full animate-pulse rounded-3xl bg-slate-800/60" />
                ) : (
                  categories.map((tag) => (
                    <span key={tag} className="rounded-3xl border border-slate-700/80 bg-slate-950/70 px-4 py-2 text-xs uppercase tracking-[0.24em] text-slate-300 transition hover:border-violet-400/60 hover:text-white">
                      {tag}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="space-y-4 rounded-[2rem] border border-slate-800/80 bg-slate-950/75 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Popular authors</p>
              <div className="space-y-4">
                {popularAuthors.map((author) => (
                  <div key={author.name} className="rounded-3xl border border-white/10 bg-slate-900/70 p-4 transition hover:-translate-y-1 hover:border-violet-400/40">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-sky-500 text-lg font-semibold text-white shadow-glow">
                        {author.avatar}
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-white">{author.name}</h4>
                        <p className="text-sm text-slate-400">{author.role}</p>
                      </div>
                    </div>
                    <div className="mt-4 text-sm text-slate-400">
                      <span className="font-semibold text-white">{author.posts}</span> stories published
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>

        <section className="space-y-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Trending</p>
              <h2 className="text-3xl font-semibold text-white">A curated reading flow</h2>
            </div>
            <div className="rounded-full border border-slate-800/80 bg-slate-950/70 px-4 py-2 text-sm text-slate-300">
              Scroll horizontally to browse
            </div>
          </div>

          <div className="flex snap-x gap-5 overflow-x-auto pb-3 scrollbar-none">
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="min-w-[320px] animate-pulse rounded-[2rem] border border-slate-800/70 bg-slate-900/70 p-6" />
                ))
              : trendingPosts.map((post) => (
                  <motion.div
                    key={post._id}
                    whileHover={{ scale: 1.02 }}
                    className="min-w-[320px] snap-start overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-soft transition duration-300"
                  >
                    <div className="mb-5 flex items-center justify-between text-sm text-slate-400">
                      <span className="rounded-full bg-slate-950/70 px-3 py-1 uppercase tracking-[0.2em]">{post.tags?.[0] || 'Story'}</span>
                      <span className="inline-flex items-center gap-2 text-violet-300"><TrendingUp size={14} /> {(post.likes || []).length}</span>
                    </div>
                    <h3 className="mb-4 text-2xl font-semibold text-white">{post.title}</h3>
                    <p className="mb-6 text-sm leading-7 text-slate-400">{post.content?.substring(0, 120)}...</p>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-slate-400">
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                      <span>{Math.max(1, Math.ceil((post.content?.split(' ').length || 120) / 200))} min read</span>
                    </div>
                  </motion.div>
                ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.65fr_0.35fr]">
          <div className="space-y-8 rounded-[2rem] border border-white/10 bg-slate-900/80 p-8 shadow-soft backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="rounded-3xl bg-slate-950/80 p-4 text-violet-300 shadow-soft">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Newsletter</p>
                <h3 className="text-3xl font-semibold text-white">Stay ahead with weekly writing inspiration.</h3>
              </div>
            </div>
            <p className="max-w-2xl text-slate-300">Subscribe for editorial insights, UX patterns, and product story templates delivered directly to your inbox.</p>
            <form onSubmit={handleSubscribe} className="grid gap-4 sm:grid-cols-[1fr_auto]">
              <input
                type="email"
                value={newsletter}
                onChange={(e) => setNewsletter(e.target.value)}
                placeholder="Enter your email"
                className="h-14 rounded-3xl border border-slate-700/80 bg-slate-950/80 px-5 text-sm text-slate-100 outline-none transition focus:border-violet-400/70 focus:ring-2 focus:ring-violet-500/20"
              />
              <button className="rounded-3xl bg-gradient-to-r from-sky-500 to-violet-500 px-6 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5">
                Subscribe
              </button>
            </form>
          </div>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Need inspiration?</p>
                <h3 className="text-2xl font-semibold text-white">Recommended reads</h3>
              </div>
              <span className="rounded-3xl bg-slate-800/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-slate-300">Live updates</span>
            </div>
            {posts.slice(0, 4).map((post) => (
              <Link
                key={post._id}
                to={`/post/${post._id}`}
                className="block rounded-3xl border border-slate-800/80 bg-slate-900/70 px-5 py-4 transition hover:-translate-y-1 hover:border-sky-400/40"
              >
                <h4 className="text-base font-semibold text-white">{post.title}</h4>
                <p className="mt-1 text-sm text-slate-400">{post.content?.substring(0, 70)}...</p>
              </Link>
            ))}
          </aside>
        </section>

        <Footer />
      </div>
      <Toast message={toast?.message} type={toast?.type} />
      <ScrollToTop />
    </div>
  );
};

export default Home;
