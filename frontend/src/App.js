import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './AuthContext';
import { ThemeProvider } from './ThemeContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import CreatePost from './components/CreatePost';
import PostDetail from './components/PostDetail';
import UserProfile from './components/UserProfile';
import SearchResults from './components/SearchResults';
import './index.css';
import './App.css';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/post/:id" element={<PostDetail />} />
        <Route path="/user/:userId" element={<UserProfile />} />
        <Route path="/search/:query?" element={<SearchResults />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="min-h-screen bg-slate-950 text-slate-100">
          <Router>
            <Navbar />
            <AnimatedRoutes />
          </Router>
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;