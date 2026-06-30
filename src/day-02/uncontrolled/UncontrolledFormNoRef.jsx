const UncontrolledFormNoRef = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    console.log("Form Data:", data);
    alert(`Hello ${data.username}, your email is ${data.email}`);
  };
  return (
    <form className="flex flex-col" onSubmit={handleSubmit}>
      <input
        className="border rounded-2xl !p-2 !my-3 text-black"
        type="text"
        name="username"
        placeholder="Name"
      />
      <input
        className="border rounded-2xl !p-2 !my-3 text-black"
        type="email"
        name="email"
        placeholder="Email"
      />
      <textarea
        className="border rounded-2xl !p-2 !my-3 text-black"
        name="message"
        placeholder="Your message"
      />
      <button className="bg-purple-500 text-white !p-1 rounded" type="submit">
        Send Feedback
      </button>
    </form>
  );
};
export default UncontrolledFormNoRef;
