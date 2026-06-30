import { useRef } from "react";
const UncontrolledFeedbackForm = () => {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const message = messageRef.current.value;
    if (!name) {
      alert("Name required");
      nameRef.current.focus();
      return;
    }
    if (!email.includes("@")) {
      alert("Valid email required");
      emailRef.current.focus();
      return;
    }
    if (!message) {
      messageRef.current.focus();
      return;
    }
    console.log("Form submitted:", {name,email,message});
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
        placeholder="Name"
      />
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-black placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        type="email"
        ref={emailRef}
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
};
export default UncontrolledFeedbackForm;
