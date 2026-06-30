import { useState, useRef } from "react";

export default function FeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const messageRef = useRef(); // using ref for message

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) {
      alert("Name required");
      return;
    }
    if (!email.includes("@")) {
      alert("Valid email required");
      return;
    }
    if (!messageRef.current.value) {
      messageRef.current.focus();
      return;
    }
    console.log("Form submitted:", {
      name,
      email,
      message: messageRef.current.value,
    });
  };

  return (
    <form
      className="my-4 flex flex-col gap-4 max-w-md mx-auto p-6 bg-white rounded-lg shadow-md"
      onSubmit={handleSubmit}
    >
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <textarea
        className="min-h-32 w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        ref={messageRef}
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
}
