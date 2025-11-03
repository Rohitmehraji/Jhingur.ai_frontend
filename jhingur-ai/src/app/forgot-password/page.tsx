const ForgotPasswordPage = () => {
  return (
    <div className="text-white flex justify-center items-center">
      <div className="bg-gray-800 p-8 rounded-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-8">Forgot Password</h1>
        <form>
          <div className="mb-4">
            <label className="block mb-2" htmlFor="email">Email</label>
            <input className="w-full p-2 rounded bg-gray-700" type="email" id="email" />
          </div>
          <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
