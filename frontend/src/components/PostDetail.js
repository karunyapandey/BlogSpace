import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import axios from 'axios';
import { FaEdit, FaTrash, FaCalendarAlt, FaArrowLeft, FaHeart, FaEye, FaClock, FaTags, FaComment, FaUser } from 'react-icons/fa';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPostAndComments = async () => {
      try {
        const [postRes, commentsRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/posts/${id}`),
          axios.get(`http://localhost:5000/api/comments/${id}`)
        ]);
        setPost(postRes.data);
        setTitle(postRes.data.title);
        setContent(postRes.data.content);
        setComments(commentsRes.data);

        // Increment view count
        await axios.post(`http://localhost:5000/api/posts/${id}/view`);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPostAndComments();
  }, [id]);

  const handleLike = async () => {
    if (!user) return;
    try {
      const res = await axios.post(`http://localhost:5000/api/posts/${id}/like`);
      setPost(prev => ({
        ...prev,
        likes: res.data.isLiked ? [...prev.likes, user._id] : prev.likes.filter(id => id !== user._id)
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user || !newComment.trim()) return;
    try {
      await axios.post('http://localhost:5000/api/comments', {
        content: newComment,
        postId: id
      });
      setNewComment('');
      // Refresh comments
      const res = await axios.get(`http://localhost:5000/api/comments/${id}`);
      setComments(res.data);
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

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:5000/api/posts/${id}`, { title, content });
      setPost(res.data);
      setEditing(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update post');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await axios.delete(`http://localhost:5000/api/posts/${id}`);
        navigate('/');
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete post');
      }
    }
  };

  if (loading) return <div className="loading"><FaEdit /> Loading post...</div>;
  if (!post) return <div className="error">Post not found</div>;

  const isOwner = user && post.userId === user._id;
  const isLiked = user && post.likes && post.likes.includes(user._id);
  const readingTime = calculateReadingTime(post.content);

  return (
    <div className="post-detail">
      <button className="back-btn" onClick={() => navigate('/')}><FaArrowLeft /> Back to Posts</button>
      {editing ? (
        <form onSubmit={handleEdit}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <div className="buttons">
            <button type="submit"><FaEdit /> Save Changes</button>
            <button type="button" onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <h1>{post.title}</h1>
          <p>{post.content}</p>
          {post.tags && post.tags.length > 0 && (
            <div className="tags">
              <FaTags />
              {post.tags.map((tag, index) => (
                <span key={index} className="tag">#{tag}</span>
              ))}
            </div>
          )}
          <div className="post-stats">
            <span><FaCalendarAlt /> {new Date(post.createdAt).toLocaleDateString()}</span>
            <span><FaClock /> {readingTime} min read</span>
            <span><FaEye /> {post.views || 0} views</span>
            <span><FaComment /> {comments.length} comments</span>
            <button
              className={`like-btn ${isLiked ? 'liked' : ''}`}
              onClick={handleLike}
              disabled={!user}
            >
              <FaHeart /> {(post.likes && post.likes.length) || 0}
            </button>
          </div>
          {isOwner && (
            <div className="buttons">
              <button onClick={() => setEditing(true)}><FaEdit /> Edit</button>
              <button onClick={handleDelete}><FaTrash /> Delete</button>
            </div>
          )}

          <div className="comments-section">
            <h3><FaComment /> Comments ({comments.length})</h3>
            {user && (
              <form onSubmit={handleComment} className="comment-form">
                <textarea
                  placeholder="Write a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                />
                <button type="submit">Post Comment</button>
              </form>
            )}
            <div className="comments-list">
              {comments.map((comment) => (
                <div key={comment._id} className="comment">
                  <div className="comment-header">
                    <span className="comment-author"><FaUser /> {comment.username}</span>
                    <span className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="comment-content">{comment.content}</p>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default PostDetail;