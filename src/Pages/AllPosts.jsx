import React, { useContext, useState } from "react";
import { Authcontext } from "../Authcontext";

export const AllPosts = () => {
  const { Posts } = useContext(Authcontext);

  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [input, setInput] = useState("");

  const postsPerPage = 6;

  const filteredPosts = Posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  const startIndex = page * postsPerPage;
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <div className="bg-gray-50 text-gray-900 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Blog Posts</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Insights, tutorials, and updates to help you grow digitally.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1 bg-white rounded-2xl shadow-lg p-6 h-fit">
            <h3 className="text-xl font-semibold mb-4 text-indigo-700">
              Search Posts
            </h3>

            <input
              value={input}
              type="text"
              placeholder="Search by title..."
              onChange={(e) => setInput(e.target.value)}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />

            <button
              onClick={() => {
                setSearch(input);
                setPage(0);
              }}
              className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition"
            >
              Search
            </button>
          </aside>

          {/* Posts Grid */}
          <main className="md:col-span-3">
            {currentPosts.length === 0 && (
              <div className="text-center text-gray-500 py-10">
                No posts found.
              </div>

            )}

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentPosts.map((post) => (
                <div
                  key={post.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-1 transition transform"
                >
                 

                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-indigo-700 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 line-clamp-3">{post.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-12">
                <button
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                  className="px-5 py-2 rounded-lg border disabled:opacity-40 hover:bg-gray-100"
                >
                  ← Previous
                </button>

                <span className="text-gray-600">
                  Page {page + 1} of {totalPages}
                </span>

                <button
                  disabled={page === totalPages - 1}
                  onClick={() => setPage(page + 1)}
                  className="px-5 py-2 rounded-lg border disabled:opacity-40 hover:bg-gray-100"
                >
                  Next →
                </button>
              </div>
            )}
          </main>
        </div>
      </section>
    </div>
  );
};
