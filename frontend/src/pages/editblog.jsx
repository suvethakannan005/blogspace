import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "./editblog.css";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    image: ""
  });

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogResponse, categoryResponse] = await Promise.all([
          API.get(`/blogs/${id}`),
          API.get("/categories")
        ]);

        const blog = blogResponse.data;

        setFormData({
          title: blog.title || "",
          category: blog.category || "",
          content: blog.content || "",
          image: blog.image || ""
        });

        setCategories(categoryResponse.data);
      } catch (error) {
        setMessage(error.response?.data?.message || "Unable to load blog");
        setMessageType("error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      await API.put(`/blogs/${id}`, formData);

      setMessage("Blog updated successfully!");
      setMessageType("success");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update blog");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="edit-status">Loading blog...</div>;
  }

  return (
    <div className="edit-blog-page">
      <div className="edit-blog-container">

        <div className="edit-blog-heading">
          <h1>Edit Blog</h1>
          <p>Update your blog details.</p>
        </div>

        <form onSubmit={handleSubmit} className="edit-blog-form">

          <label>Blog Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            maxLength="100"
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            {categories.map((item) => (
              <option key={item._id} value={item.name}>
                {item.name}
              </option>
            ))}
            {!categories.some((item) => item.name === formData.category) && formData.category && (
              <option value={formData.category}>
                {formData.category}
              </option>
            )}
          </select>

          <label>Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Enter image URL"
          />

          <label>Blog Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows="4"
            required
          />

          {message && (
            <div className={`edit-message ${messageType}`}>
              {message}
            </div>
          )}

          <div className="edit-blog-buttons">
            <button
              type="button"
              className="edit-cancel-btn"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </button>

            <button type="submit" disabled={saving}>
              {saving ? "Updating..." : "Update Blog"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default EditBlog;