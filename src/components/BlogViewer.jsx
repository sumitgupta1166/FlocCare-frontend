import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function BlogViewer({ blog }) {
  if (!blog) {
    return (
      <div className="bg-white rounded-2xl shadow-md p-6">
        <p className="text-gray-500">Select or generate a blog to view it.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 overflow-y-auto max-h-[calc(100vh-150px)]">
      <h2 className="text-2xl font-bold mb-4">{blog.title}</h2>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ node, ...props }) => (
            <h1 className="text-3xl font-bold mt-4 mb-2" {...props} />
          ),
          h2: ({ node, ...props }) => (
            <h2 className="text-2xl font-semibold mt-4 mb-2" {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 className="text-xl font-semibold mt-3 mb-1" {...props} />
          ),
          p: ({ node, ...props }) => (
            <p className="mb-3 leading-relaxed" {...props} />
          ),
          ul: ({ node, ...props }) => (
            <ul className="list-disc ml-6 mb-3" {...props} />
          ),
          ol: ({ node, ...props }) => (
            <ol className="list-decimal ml-6 mb-3" {...props} />
          ),
          li: ({ node, ...props }) => <li className="mb-1" {...props} />,
          a: ({ node, ...props }) => (
            <a
              className="text-indigo-600 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
              {...props}
            />
          )
        }}
      >
        {blog.contentMarkdown}
      </ReactMarkdown>
      <p className="mt-4 text-sm text-gray-500">
        Word count: {blog.wordCount} | Generated via {blog.provider} ({blog.model})
      </p>
    </div>
  );
}

export default BlogViewer;
