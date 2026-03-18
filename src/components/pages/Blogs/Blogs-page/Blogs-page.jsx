import React, { useState } from "react";
import "./Blogs-page.css";

// Import images
import img1 from "../../../../assets/Jewllery/blogs1.webp";
import img2 from "../../../../assets/Jewllery/blogs2.webp";

const Blogspage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const categories = [
    { name: "Necklaces", count: 7 },
    { name: "Earrings", count: 12 },
    { name: "Bracelet", count: 5 },
    { name: "Anklet", count: 18 },
    { name: "Braid Jewels", count: 13 },
    { name: "Foot Harness", count: 6 },
  ];

  const archives = [
    { month: "April", count: 5 },
    { month: "May", count: 10 },
  ];

  // Blogs now have a category field
  const blogs = [
    {
      id: 1,
      title: "Blog Image Post",
      date: "25 April",
      category: "Necklaces",
      img: img1,
      excerpt:
        "Aenean vestibulum pretium enim, non commodo urna volutpat vitae. Pellentesque vel lacus eget est d...",
    },
    {
      id: 2,
      title: "Blog First Gallery Post",
      date: "25 April",
      category: "Earrings",
      img: img2,
      excerpt:
        "Aenean vestibulum pretium enim, non commodo urna volutpat vitae. Pellentesque vel lacus eget est d...",
    },
    {
      id: 3,
      title: "Another Blog Image",
      date: "26 April",
      category: "Necklaces",
      img: img1,
      excerpt:
        "Another example blog content. You can replace this with your actual content and image.",
    },
    {
      id: 4,
      title: "Second Gallery Post",
      date: "27 April",
      category: "Bracelet",
      img: img2,
      excerpt:
        "Example blog content for testing the search functionality in sidebar.",
    },
  ];

  // Filter blogs based on search term AND selected category
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = blog.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "" || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="blog-page container">
      <div className="blog-wrapper">
        {/* Left Sidebar */}
        <aside className="blog-sidebar">
          <div className="blog-search">
            <input
              type="text"
              placeholder="Search Here"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              className="blog-search-btn"
              onClick={() => console.log("Search clicked")}
            >
              🔍
            </button>
          </div>

          <div className="blog-categories">
            <h3>Categories</h3>
            <ul>
              {categories.map((cat, idx) => (
                <li
                  key={idx}
                  className={selectedCategory === cat.name ? "active" : ""}
                  onClick={() => setSelectedCategory(cat.name)}
                  style={{ cursor: "pointer" }}
                >
                  {cat.name} ({cat.count})
                </li>
              ))}
              {selectedCategory && (
                <li
                  onClick={() => setSelectedCategory("")}
                  style={{ cursor: "pointer", color: "blue", marginTop: "10px" }}
                >
                  Clear Filter
                </li>
              )}
            </ul>
          </div>

          <div className="blog-archives">
            <h3>Blog Archives</h3>
            <ul>
              {archives.map((arc, idx) => (
                <li key={idx}>
                  {arc.month} ({arc.count})
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Right Content */}
        <section className="blog-content">
          <div className="blog-grid">
            {filteredBlogs.length > 0 ? (
              filteredBlogs.map((blog) => (
                <article key={blog.id} className="blog-item">
                  <div className="blog-img-wrapper">
                    <span className="blog-date">{blog.date}</span>
                    <img
                      src={blog.img}
                      alt={blog.title}
                      className="blog-img"
                    />
                  </div>
                  <h2 className="blog-title">{blog.title}</h2>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <a href={`/blog/${blog.id}`} className="blog-read-more">
                    Read More
                  </a>
                </article>
              ))
            ) : (
              <p>No blogs found for "{searchTerm}"</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Blogspage;