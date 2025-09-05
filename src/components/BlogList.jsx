function BlogList({ blogs, onSelect }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 overflow-y-auto max-h-[500px]">
      <h2 className="text-lg font-semibold mb-3">Previous Blogs</h2>
      {blogs.length === 0 ? (
        <p className="text-gray-500">No blogs generated yet.</p>
      ) : (
        <ul className="space-y-2">
          {blogs.map((b) => (
            <li
              key={b._id}
              onClick={() => onSelect(b._id)}
              className="p-3 bg-gray-100 rounded-lg cursor-pointer hover:bg-indigo-50"
            >
              <p className="font-medium">{b.title}</p>
              <p className="text-sm text-gray-600">
                {new Date(b.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default BlogList;
