import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaSearch, FaCalendarAlt, FaEye, FaHeart, FaArrowLeft } from 'react-icons/fa';

const SearchResults = () => {
  const { query } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const searchPosts = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/posts/search/${query}`);
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (query) {
      searchPosts();
    }
  }, [query]);

  if (loading) return <div className="loading"><FaSearch /> Searching...</div>;

  return (
    <div className="search-results">
      <Link to="/" className="back-btn"><FaArrowLeft /> Back to Posts</Link>
      <h1><FaSearch /> Search Results for "{query}"</h1>
      <p>Found {posts.length} posts</p>
      {posts.length === 0 ? (
        <div className="no-results">
          <p>No posts found matching your search.</p>
          <Link to="/">Browse all posts</Link>
        </div>
      ) : (
        posts.map((post) => (
          <div key={post._id} className="post-card">
            <h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2>
            <p>{post.content.substring(0, 150)}...</p>
            <div className="post-meta">
              <span><FaCalendarAlt /> {new Date(post.createdAt).toLocaleDateString()}</span>
              <span><FaEye /> {post.views || 0} views</span>
              <span><FaHeart /> {(post.likes && post.likes.length) || 0} likes</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SearchResults;