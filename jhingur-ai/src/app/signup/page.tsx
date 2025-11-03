const SignupPage = () => {
  return (
    <div className="text-white flex justify-center items-center">
      <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8">Sign Up</h1>
        <form>
          <div className="mb-4">
            <label className="block mb-2" htmlFor="name">Name</label>
            <input className="w-full p-2 rounded bg-gray-700" type="text" id="name" />
          </div>
          <div className="mb-4">
            <label className="block mb-2" htmlFor="email">Email</label>
            <input className="w-full p-2 rounded bg-gray-700" type="email" id="email" />
          </div>
          <div className="mb-6">
            <label className="block mb-2" htmlFor="password">Password</label>
            <input className="w-full p-2 rounded bg-gray-700" type="password" id="password" />
          </div>
          <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Sign Up
          </button>
        </form>
        <div className="text-center mt-4">
          <p>Or sign up with:</p>
          <div className="flex justify-center space-x-4 mt-2">
            <button className="bg-red-600 p-2 rounded-full">G</button>
            <button className="bg-gray-600 p-2 rounded-full">GH</button>
            <button className="bg-blue-600 p-2 rounded-full">M</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
