import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import BlogCard from "../components/blogcard";
import "./home.css";

function Home() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await API.get("/blogs");
        setBlogs(response.data);
      } catch {
        console.log("Blog loading failed");
      }

      try {
        const response = await API.get("/categories");

        const categoryData = Array.isArray(response.data)
          ? response.data
          : response.data.categories || [];

        setCategories(categoryData.length > 0 ? categoryData : [
          { _id: "Technology", name: "Technology" },
          { _id: "Programming", name: "Programming" },
          { _id: "Education", name: "Education" },
          { _id: "Lifestyle", name: "Lifestyle" },
          { _id: "Travel", name: "Travel" },
          { _id: "Food", name: "Food" },
          { _id: "Health", name: "Health" },
          { _id: "Entertainment", name: "Entertainment" }
        ]);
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

    loadData();
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const categoryName =
      typeof blog.category === "object"
        ? blog.category?.name
        : blog.category;

    const matchesCategory =
      selectedCategory === "All" ||
      categoryName === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-small-text">
            YOUR STORY STARTS HERE
          </span>

          <h1>
            Explore Ideas.<br />
            Share Your Stories.
          </h1>

          <p>
            Discover interesting articles, share your knowledge
            and connect with different perspectives.
          </p>

          <button onClick={() => navigate("/dashboard")}>
            Start Writing
          </button>
        </div>
      </section>

      <section className="home-content">
        <div className="home-heading">
          <h2>Explore Blogs</h2>
          <p>Discover stories from our community.</p>
        </div>

        <input
          className="home-search"
          type="text"
          placeholder="Search blogs by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <h3>Categories</h3>

        <div className="category-list">
          <button
            className={selectedCategory === "All" ? "selected" : ""}
            onClick={() => setSelectedCategory("All")}
          >
            All
          </button>

          {categories.map((category) => (
            <button
              key={category._id}
              className={
                selectedCategory === category.name ? "selected" : ""
              }
              onClick={() => setSelectedCategory(category.name)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="latest-heading">
          <h2>Latest Stories</h2>
          <span>{filteredBlogs.length} Blogs</span>
        </div>

        {filteredBlogs.length === 0 ? (
          <div className="no-blogs">
            <h3>No Blogs Found</h3>
            <p>Try searching with another keyword.</p>
          </div>
        ) : (
          <div className="home-blog-grid">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;