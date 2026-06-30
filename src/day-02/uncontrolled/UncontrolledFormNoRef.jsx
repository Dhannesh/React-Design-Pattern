const UncontrolledFormNoRef = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log("Form Data:", data);
    alert(`Hello ${data.username}, your email is ${data.email}`);
  };
  return (
    <form
      className="my-4 flex flex-col gap-4 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
      onSubmit={handleSubmit}
    >
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        type="text"
        name="username"
        placeholder="Name"
      />
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        type="email"
        name="email"
        placeholder="Email"
      />
      <textarea
        className="min-h-32 w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        name="message"
        placeholder="Your message"
      />
      <button
        className="rounded-md bg-purple-600 px-4 py-2 font-medium text-white transition hover:bg-purple-700"
        type="submit"
      >
        Send Feedback
      </button>
    </form>
  );
};
export default UncontrolledFormNoRef;
