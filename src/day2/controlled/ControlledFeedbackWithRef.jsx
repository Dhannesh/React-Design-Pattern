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
    <form className="flex flex-col" onSubmit={handleSubmit}>
      <input
        className="border rounded-2xl !p-2 !my-3 text-black"
        type="text"
        ref={nameRef}
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        name="name"
      />
      <input
        className="border rounded-2xl !p-2 !my-3 text-black"
        type="email"
        value={form.email}
        ref={emailRef}
        onChange={handleChange}
        placeholder="Email"
        name="email"
      />
      <textarea
        className="border rounded-2xl !p-2 !my-3 text-black"
        value={form.message}
        ref={messageRef}
        onChange={handleChange}
        placeholder="Your message"
        name="message"
      />
      <button className="bg-purple-500 text-white !p-1 rounded" type="submit">
        Send Feedback
      </button>
    </form>
  );
};
export default ControlledFeedbackWithRef;
