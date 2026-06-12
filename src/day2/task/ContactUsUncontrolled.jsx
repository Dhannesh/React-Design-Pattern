import { useRef } from "react";

const ContactUsUncontrolled = () => {
  const fnameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const fname = fnameRef.current;
    const email = emailRef.current.value;
    const subject = subjectRef.current.value;
    const message = messageRef.current.value;

    if (!fname.value) {
      fname.focus();
      alert("fullname is missing");
      return;
    }
    if (!email || !email.includes("@")) {
      emailRef.current.focus();
      alert("email is missing/invalid");
      return;
    }
    if (!subject) {
      alert("subject is missing");
      subjectRef.current.focus();
      return;
    }
    if (!message) {
      messageRef.current.focus();
      alert("message is missing");
      return;
    }
    console.log("form is submitted", { fname, email, subject, message });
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
              ref={fnameRef}
              placeholder="Enter your name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
              ref={emailRef}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
              placeholder="Enter subject"
              ref={subjectRef}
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
              rows="5"
              ref={messageRef}
              placeholder="Write your message..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
export default ContactUsUncontrolled;
