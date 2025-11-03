const PricingPage = () => {
  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold text-center my-12">Our Pricing Plans</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Individual Plan */}
        <div className="bg-gray-800 rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Individual</h2>
          <p className="text-4xl font-bold mb-4">$10<span className="text-lg">/mo</span></p>
          <ul className="mb-8">
            <li>Feature 1</li>
            <li>Feature 2</li>
            <li>Feature 3</li>
          </ul>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Choose Plan
          </button>
        </div>
        {/* Business Plan */}
        <div className="bg-gray-800 rounded-lg p-6 text-center border-2 border-blue-500">
          <h2 className="text-2xl font-bold mb-4">Business</h2>
          <p className="text-4xl font-bold mb-4">$50<span className="text-lg">/mo</span></p>
          <ul className="mb-8">
            <li>All Individual features</li>
            <li>Feature 4</li>
            <li>Feature 5</li>
          </ul>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Choose Plan
          </button>
        </div>
        {/* Enterprise Plan */}
        <div className="bg-gray-800 rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Enterprise</h2>
          <p className="text-4xl font-bold mb-4">Contact Us</p>
          <ul className="mb-8">
            <li>All Business features</li>
            <li>Custom integrations</li>
            <li>Dedicated support</li>
          </ul>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
