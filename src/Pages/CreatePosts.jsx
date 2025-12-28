import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { Authcontext } from "../Authcontext";

export const CreatePosts = () => {
  const { AddPost } = useContext(Authcontext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPost = AddPost({ title, content });
    navigate(`/AllPosts/${newPost.id}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">Create a New Post</h1>
          <p className="text-lg text-blue-100">
            Share your ideas, updates, or insights with the community.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                Post Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter post title..."
                required
                className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">
                Post Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your post content here..."
                rows={6}
                required
                className="w-full p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
              />
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="px-6 py-3 rounded-lg border hover:bg-gray-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-8 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow transition"
              >
                Publish Post
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
