const DashboardPage = () => {
  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Accessible AI Models */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Accessible AI Models</h2>
          <ul>
            <li>Model Alpha</li>
            <li>Model Beta</li>
          </ul>
        </div>
        {/* Usage Stats */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Usage Stats</h2>
          <p>API Calls: 123/1000</p>
          <p>Compute Hours: 5.6/10</p>
        </div>
        {/* Subscription Status */}
        <div className="bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Subscription Status</h2>
          <p>Plan: Business</p>
          <p>Renews on: 2023-12-31</p>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-4">
            Manage Subscription
          </button>
        </div>
        {/* Recent Activity */}
        <div className="bg-gray-800 p-6 rounded-lg col-span-1 md:col-span-2 lg:col-span-3">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <ul>
            <li>Used Model Alpha - 2 hours ago</li>
            <li>Upgraded to Business Plan - 1 day ago</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
