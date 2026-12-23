import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./createblog.css";

function CreateBlog() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    content: "",
    image: ""
  });

  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await API.get("/categories");
        setCategories(response.data);
      } catch {
        setCategories([
          { _id: "Technology", name: "Technology" },
          { _id: "Programming", name: "Programming" },
          { _id: "Education", name: "Education" },
          { _id: "Lifestyle", name: "Lifestyle" },
          { _id: "Travel", name: "Travel" },
          { _id: "Food", name: "Food" },
          { _id: "Health", name: "Health" },
          { _id: "Entertainment", name: "Entertainment" }
        ]);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setMessage("");

      await API.post("/blogs", formData);

      setMessageType("success");
      setMessage("Blog published successfully!");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (error) {
      setMessageType("error");
      setMessage(error.response?.data?.message || "Unable to publish blog");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-blog-page">
      <div className="create-blog-container">

        <div className="create-blog-heading">
          <h1>Create New Blog</h1>
          <p>Share your thoughts and stories with the world.</p>
        </div>

        <form onSubmit={handleSubmit} className="create-blog-form">

          <label>Blog Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter your blog title"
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
          </select>

          <label>Image URL</label>
          <input
            type="url"
            name="image"
            placeholder="Paste your image URL"
            value={formData.image}
            onChange={handleChange}
          />

          <label>Blog Content</label>
          <textarea
            name="content"
            placeholder="Write your blog content here..."
            value={formData.content}
            onChange={handleChange}
            rows="10"
            required
          />

          {message && (
            <div className={`create-message ${messageType}`}>
              {message}
            </div>
          )}

          <div className="create-blog-buttons">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/dashboard")}
            >
              Cancel
            </button>

            <button type="submit" disabled={loading}>
              {loading ? "Publishing..." : "Publish Blog"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default CreateBlog;