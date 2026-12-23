import { useState, useEffect, useContext, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import { AuthContext } from "../context/authcontext";
import "./blogdetails.css";

function BlogDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext);

  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchBlog = useCallback(async () => {
    try {
      const response = await API.get(`/blogs/${id}`);
      setBlog(response.data);
      await API.patch(`/blogs/${id}/view`);
    } catch {
      setMessage("Unable to load blog");
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchComments = useCallback(async () => {
    try {
      const response = await API.get(`/comments/${id}`);
      setComments(response.data);
    } catch {
      setComments([]);
    }
  }, [id]);

  useEffect(() => {
    let ignore = false;

    const loadData = async () => {
      try {
        const [blogResponse, commentResponse] = await Promise.all([
          API.get(`/blogs/${id}`),
          API.get(`/comments/${id}`)
        ]);

        if (ignore) return;

        setBlog(blogResponse.data);
        setComments(commentResponse.data);

        await API.patch(`/blogs/${id}/view`);
      } catch {
        if (!ignore) {
          setMessage("Unable to load blog");
          setComments([]);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      ignore = true;
    };
  }, [id]);

  const handleLike = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await API.patch(`/blogs/${id}/like`);
      fetchBlog();
    } catch {
      setMessage("Unable to like this blog");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();

    if (!comment.trim()) return;

    try {
      await API.post("/comments", {
        blogId: id,
        content: comment
      });

      setComment("");
      fetchComments();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to add comment");
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await API.delete(`/comments/${commentId}`);
      fetchComments();
    } catch {
      setMessage("Unable to delete comment");
    }
  };

  if (loading) {
    return <div className="blog-details-status">Loading blog...</div>;
  }

  if (!blog) {
    return <div className="blog-details-status">Blog not found</div>;
  }

  const isLiked = user && blog.likes?.some(
    (like) => (like._id || like).toString() === user.id?.toString()
  );

  return (
    <div className="blog-details-page">
      <article className="blog-details-container">
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="blog-details-image"
          />
        )}

        <span className="blog-details-category">{blog.category}</span>

        <h1>{blog.title}</h1>

        <div className="blog-details-meta">
          <span>By {blog.author?.name || "Unknown Author"}</span>
          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
        </div>

        <div className="blog-details-content">
          {blog.content}
        </div>

        <div className="blog-details-actions">
          <button onClick={handleLike}>
            {isLiked ? "❤️ Liked" : "🤍 Like"}
          </button>
          <span>{blog.likes?.length || 0} Likes</span>
          <span>👁 {blog.views || 0} Views</span>
        </div>
      </article>

      <section className="comments-section">
        <h2>Comments ({comments.length})</h2>

        {message && <p className="blog-details-message">{message}</p>}

        {token ? (
          <form onSubmit={handleComment} className="comment-form">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your comment..."
              required
            />
            <button type="submit">Post Comment</button>
          </form>
        ) : (
          <p className="comment-login">
            Please <span onClick={() => navigate("/login")}>login</span> to comment.
          </p>
        )}

        <div className="comments-list">
          {comments.length === 0 ? (
            <p>No comments yet.</p>
          ) : (
            comments.map((item) => (
              <div className="comment-card" key={item._id}>
                <div>
                  <h4>{item.user?.name || item.author?.name || "User"}</h4>
                  <p>{item.content}</p>
                </div>

                {(user?.id === (item.user?._id || item.user) ||
                  user?.id === (item.author?._id || item.author)) && (
                  <button onClick={() => handleDeleteComment(item._id)}>
                    Delete
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default BlogDetails;