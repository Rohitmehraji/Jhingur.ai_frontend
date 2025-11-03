const BlogPage = () => {
  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold text-center my-12">Blog</h1>
      <div className="max-w-4xl mx-auto">
        {/* Blog Post 1 */}
        <div className="bg-gray-800 p-6 rounded-lg mb-8">
          <h2 className="text-3xl font-bold mb-2">Announcing Model Delta</h2>
          <p className="text-gray-400 mb-4">Posted on October 26, 2023</p>
          <p>We are excited to announce the release of Model Delta, a groundbreaking new model for natural language processing...</p>
          <a href="/blog/announcing-model-delta" className="text-blue-400 hover:underline">Read more</a>
        </div>
        {/* Blog Post 2 */}
        <div className="bg-gray-800 p-6 rounded-lg mb-8">
          <h2 className="text-3xl font-bold mb-2">How AI is Transforming Industries</h2>
          <p className="text-gray-400 mb-4">Posted on October 20, 2023</p>
          <p>Artificial intelligence is no longer a futuristic concept. It's here, and it's changing the way we work, live, and interact...</p>
          <a href="/blog/how-ai-is-transforming-industries" className="text-blue-400 hover:underline">Read more</a>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
