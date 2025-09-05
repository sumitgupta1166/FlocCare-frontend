import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import PromptForm from "./components/PromptForm";
import BlogList from "./components/BlogList";
import BlogViewer from "./components/BlogViewer";
import { api } from "./api";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchBlogs() {
    try {
      const res = await api.get("/blogs");
      setBlogs(res.data.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function generateBlog(prompt) {
    setLoading(true);
    try {
      const res = await api.post("/blogs/generate", { prompt });
      setSelectedBlog(res.data.data);
      await fetchBlogs();
    } catch (err) {
      console.error(err);
      alert("Failed to generate blog");
    } finally {
      setLoading(false);
    }
  }

  async function viewBlog(id) {
    try {
      const res = await api.get(`/blogs/${id}`);
      setSelectedBlog(res.data.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex flex-1 flex-col md:flex-row gap-6 p-6">
        <div className="md:w-1/3 flex flex-col gap-4">
          <PromptForm onGenerate={generateBlog} loading={loading} />
          <BlogList blogs={blogs} onSelect={viewBlog} />
        </div>
        <div className="md:w-2/3">
          <BlogViewer blog={selectedBlog} />
        </div>
      </main>
    </div>
  );
}

export default App;
