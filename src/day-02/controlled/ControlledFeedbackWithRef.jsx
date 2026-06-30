import { useRef, useState } from "react";
const ControlledFeedbackWithRef = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) {
      alert("Name required");
      nameRef.current.focus();
      return;

      return;
    }
    if (!form.email.includes("@")) {
      alert("Valid email required");
      emailRef.current.focus();
      return;
    }
    if (!messageRef.current.value) {
      messageRef.current.focus();
      return;
    }
    console.log("Form submitted:", form);
  };
  return (
    <form
      className="my-4 flex flex-col gap-4 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
      onSubmit={handleSubmit}
    >
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        type="text"
        ref={nameRef}
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        name="name"
      />
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        type="email"
        value={form.email}
        ref={emailRef}
        onChange={handleChange}
        placeholder="Email"
        name="email"
      />
      <textarea
        className="min-h-32 w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        value={form.message}
        ref={messageRef}
        onChange={handleChange}
        placeholder="Your message"
        name="message"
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
export default ControlledFeedbackWithRef;
