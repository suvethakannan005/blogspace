import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await API.get("/blogs/my-blogs");
      setBlogs(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load blogs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");

    if (!confirmDelete) return;

    try {
      await API.delete(`/blogs/${id}`);
      setBlogs(blogs.filter((blog) => blog._id !== id));
      setMessage("Blog deleted successfully");
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete blog");
    }
  };

  const categories = ["All", ...new Set(blogs.map((blog) => blog.category))];

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || blog.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>My Dashboard</h1>
          <p>Manage and organize all your blog posts.</p>
        </div>

        <button onClick={() => navigate("/create-blog")}>
          + Create New Blog
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Blogs</h3>
          <h2>{blogs.length}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Views</h3>
          <h2>{blogs.reduce((total, blog) => total + (blog.views || 0), 0)}</h2>
        </div>

        <div className="stat-card">
          <h3>Total Likes</h3>
          <h2>{blogs.reduce((total, blog) => total + (blog.likes?.length || 0), 0)}</h2>
        </div>
      </div>

      <div className="dashboard-controls">
        <input
          type="text"
          placeholder="Search your blogs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      {message && <p className="dashboard-message">{message}</p>}

      {loading ? (
        <p className="dashboard-status">Loading your blogs...</p>
      ) : filteredBlogs.length === 0 ? (
        <div className="empty-dashboard">
          <h2>No Blogs Found</h2>
          <p>Create your first blog and share your thoughts.</p>
          <button onClick={() => navigate("/create-blog")}>
            Create Blog
          </button>
        </div>
      ) : (
        <div className="dashboard-grid">
          {filteredBlogs.map((blog) => (
            <div className="dashboard-blog-card" key={blog._id}>
              {blog.image && (
                <img src={blog.image} alt={blog.title} />
              )}

              <div className="dashboard-blog-content">
                <span>{blog.category}</span>
                <h2>{blog.title}</h2>

                <p>
                  {blog.content.length > 120
                    ? blog.content.substring(0, 120) + "..."
                    : blog.content}
                </p>

                <div className="dashboard-blog-info">
                  <span>❤️ {blog.likes?.length || 0}</span>
                  <span>👁 {blog.views || 0}</span>
                </div>

                <div className="dashboard-actions">
                  <button onClick={() => navigate(`/blog/${blog._id}`)}>
                    View
                  </button>

                  <button onClick={() => navigate(`/edit-blog/${blog._id}`)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(blog._id)}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;