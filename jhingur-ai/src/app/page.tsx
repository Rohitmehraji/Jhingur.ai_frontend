const Home = () => {
  return (
    <div className="text-white">
      {/* Hero Section */}
      <section className="text-center py-20 relative">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        {/* Placeholder for animated background */}
        <div className="absolute inset-0 z-0" style={{ backgroundColor: '#0a0a0a' }}>
          {/* In a real implementation, a Three.js, Canvas, or SVG animation would go here */}
        </div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-4">Welcome to Jhingur.ai</h1>
          <p className="text-xl mb-8">Your Gateway to Advanced AI/ML Solutions</p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Get Started
          </button>
        </div>
      </section>

      {/* AI/ML Models Showcase Section */}
      <section className="py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our AI Models</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Model Card 1 */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-2">Model Alpha</h3>
            <p className="mb-4">A brief description of Model Alpha and its capabilities.</p>
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Launch Demo
            </button>
          </div>
          {/* Model Card 2 */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-2">Model Beta</h3>
            <p className="mb-4">A brief description of Model Beta and its capabilities.</p>
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Launch Demo
            </button>
          </div>
          {/* Model Card 3 */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-2">Model Gamma</h3>
            <p className="mb-4">A brief description of Model Gamma and its capabilities.</p>
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Launch Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
