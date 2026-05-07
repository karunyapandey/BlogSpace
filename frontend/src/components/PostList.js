import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../AuthContext';
import { FaBlog, FaCalendarAlt, FaUser, FaHeart, FaEye, FaClock, FaTags } from 'react-icons/fa';

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/posts');
        setPosts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const handleLike = async (postId) => {
    if (!user) return;
    try {
      const res = await axios.post(`http://localhost:5000/api/posts/${postId}/like`);
      setPosts(posts.map(post =>
        post._id === postId
          ? { ...post, likes: res.data.isLiked ? [...post.likes, user._id] : post.likes.filter(id => id !== user._id) }
          : post
      ));
    } catch (err) {
      console.error(err);
    }
  };

  const calculateReadingTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.split(' ').length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes;
  };

  if (loading) return <div className="loading"><FaBlog /> Loading amazing posts...</div>;

  return (
    <div className="post-list">
      <h1><FaBlog /> Latest Posts</h1>
      {posts.map((post) => {
        const isLiked = user && post.likes && post.likes.includes(user._id);
        const readingTime = calculateReadingTime(post.content);

        return (
          <div key={post._id} className="post-card">
            <h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2>
            <p>{post.content.substring(0, 150)}...</p>
            {post.tags && post.tags.length > 0 && (
              <div className="tags">
                <FaTags />
                {post.tags.map((tag, index) => (
                  <span key={index} className="tag">#{tag}</span>
                ))}
              </div>
            )}
            <div className="post-meta">
              <span><FaCalendarAlt /> {new Date(post.createdAt).toLocaleDateString()}</span>
              <span><FaClock /> {readingTime} min read</span>
              <span><FaEye /> {post.views || 0} views</span>
              <button
                className={`like-btn ${isLiked ? 'liked' : ''}`}
                onClick={() => handleLike(post._id)}
                disabled={!user}
              >
                <FaHeart /> {(post.likes && post.likes.length) || 0}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PostList;