const ContactPage = () => {
  return (
    <div className="text-white">
      <h1 className="text-4xl font-bold text-center my-12">Contact Us</h1>
      <div className="max-w-2xl mx-auto bg-gray-800 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-4">Send us a message</h2>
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
            <label className="block mb-2" htmlFor="message">Message</label>
            <textarea className="w-full p-2 rounded bg-gray-700" id="message" rows={5}></textarea>
          </div>
          <button className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Submit
          </button>
        </form>
        <div className="text-center mt-8">
          <h2 className="text-2xl font-bold mb-4">Other ways to reach us</h2>
          <p>Live Chat: Coming Soon</p>
          <p>Help Articles: <a href="/help">Browse our help center</a></p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
