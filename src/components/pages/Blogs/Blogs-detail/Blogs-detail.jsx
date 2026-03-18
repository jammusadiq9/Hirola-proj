import React from "react";
import { useParams, Link } from "react-router-dom";
import img1 from '../../../../assets/Jewllery/blogs1.webp';
import img2 from '../../../../assets/Jewllery/blogs2.webp';
import './Blogs-detail.css';

const Blogsdetail = () => {
  const { id } = useParams();

  const blogs = [
    {
      id: 1,
      title: "Blog Image Post",
      date: "25 April",
      img: img1,
      content: `The most popular color is yellow which is made by adding silver and some copper. 
The metals are melted together to form an alloy of the desired color and karat. 
It is very important that all the ingredients are pure and that the amounts of each 
are weighed very accurately to prevent porosity, which weakens the alloy.`,
      quote: `The weight of evidence strongly supports a theme of healthful eating while allowing for variations on that theme. 
A diet of minimally processed foods close to nature, predominantly plants, is decisively associated with 
health promotion and disease prevention and is consistent with the salient components of seemingly distinct 
dietary approaches.`
    },
    {
      id: 2,
      title: "Blog First Gallery Post",
      date: "26 April",
      img: img2,
      content: `Another example blog content here. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
      quote: `This is a highlighted quote for the second blog. It can describe important tips or insights.`
    }, {
        id: 3,
        title: "Blog Image Post",
        date: "25 April",
        img: img1,
        content: `The most popular color is yellow which is made by adding silver and some copper. 
  The metals are melted together to form an alloy of the desired color and karat. 
  It is very important that all the ingredients are pure and that the amounts of each 
  are weighed very accurately to prevent porosity, which weakens the alloy.`,
        quote: `The weight of evidence strongly supports a theme of healthful eating while allowing for variations on that theme. 
  A diet of minimally processed foods close to nature, predominantly plants, is decisively associated with 
  health promotion and disease prevention and is consistent with the salient components of seemingly distinct 
  dietary approaches.`
      },
      {
        id: 4,
        title: "Blog First Gallery Post",
        date: "26 April",
        img: img2,
        content: `Another example blog content here. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
        quote: `This is a highlighted quote for the second blog. It can describe important tips or insights.`
      }
  ];

  const blog = blogs.find(b => b.id === parseInt(id));

  if (!blog) return <p>Blog not found!</p>;

  return (
    <div className="blogs-detail container">
      <Link to="/blog" className="back-link">← Back to Blogs</Link>

      <div className="blog-img-wrapper">
        <span className="blog-date">{blog.date}</span>
        <img src={blog.img} alt={blog.title} className="blog-img"/>
      </div>

      <h1 className="blog-title">{blog.title}</h1>
      <p className="blog-content">{blog.content}</p>

      {blog.quote && <blockquote className="blog-quote">{blog.quote}</blockquote>}
    </div>
  );
};

export default Blogsdetail;