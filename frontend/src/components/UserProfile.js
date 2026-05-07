import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { FaUser, FaCalendarAlt, FaEye, FaHeart, FaArrowLeft } from 'react-icons/fa';

const UserProfile = () => {
  const { userId } = useParams();
  const [posts, setPosts] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserPosts = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/posts/user/${userId}`);
        setPosts(res.data);
        if (res.data.length > 0) {
          // Assuming we can get user info from the first post or we need a separate endpoint
          // For now, we'll just show the posts
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserPosts();
  }, [userId]);

  if (loading) return <div className="loading"><FaUser /> Loading user profile...</div>;

  return (
    <div className="user-profile">
      <Link to="/" className="back-btn"><FaArrowLeft /> Back to Posts</Link>
      <div className="profile-header">
        <h1><FaUser /> User Posts</h1>
        <p>{posts.length} posts</p>
      </div>
      <div className="user-posts">
        {posts.map((post) => (
          <div key={post._id} className="post-card">
            <h2><Link to={`/post/${post._id}`}>{post.title}</Link></h2>
            <p>{post.content.substring(0, 150)}...</p>
            <div className="post-meta">
              <span><FaCalendarAlt /> {new Date(post.createdAt).toLocaleDateString()}</span>
              <span><FaEye /> {post.views || 0} views</span>
              <span><FaHeart /> {(post.likes && post.likes.length) || 0} likes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserProfile;