import { useNavigate } from "react-router-dom";
import "./blogcard.css";

function BlogCard({ blog }) {

  const navigate = useNavigate();

  return (
    <div className="blog-card">

      {blog.image && (
        <img src={blog.image} alt={blog.title} />
      )}

      <div className="blog-card-content">

        <span className="blog-category">
          {typeof blog.category === "object"
  ? blog.category?.name
  : blog.category}
        </span>

        <h3>{blog.title}</h3>

        <p>
          {blog.content?.substring(0, 120)}...
        </p>

        <div className="blog-card-bottom">

          <span>
            By {blog.author?.name || "Unknown"}
          </span>

          <button onClick={() => navigate(`/blog/${blog._id}`)}>
            Read More
          </button>

        </div>

      </div>

    </div>
  );
}

export default BlogCard;
