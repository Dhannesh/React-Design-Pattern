import { useState } from "react";

const ContactUsControlled = () => {
  const [form, setForm] = useState({
    fname: "",
    email: "",
    subject: "",
    message: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const { fname, email, subject, message } = form;
    if (!fname) {
      alert("fullname is missing");
      return;
    }
    if (!email || !email.includes("@")) {
      alert("email is missing/invalid");
      return;
    }
    if (!subject) {
      alert("subject is missing");
      return;
    }
    if (!message) {
      alert("message is missing");
      return;
    }
    console.log('form is submitted',form);
    
  };
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
          Contact Us
        </h2>

        <p className="text-center text-gray-500 mb-8">
          We'd love to hear from you. Send us a message.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="fname"
              className="block text-gray-700 font-medium mb-2"
            >
              Full Name
            </label>

            <input
              type="text"
              id="name"
              name="fname"
              value={form.fname}
              placeholder="Enter your name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              onChange={(e) => handleChange(e)}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-gray-700 font-medium mb-2"
            >
              Email Address
            </label>

            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              onChange={(e) => handleChange(e)}
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-gray-700 font-medium mb-2"
            >
              Subject
            </label>

            <input
              type="text"
              id="subject"
              name="subject"
              value={form.subject}
              placeholder="Enter subject"
              onChange={(e) => handleChange(e)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-gray-700 font-medium mb-2"
            >
              Message
            </label>

            <textarea
              id="message"
              name="message"
              rows="5"
              value={form.message}
              placeholder="Write your message..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              onChange={(e) => handleChange(e)}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};
export default ContactUsControlled;
