// everything is managed thourgh state
import { useState } from "react";
const ControlledFeedbackForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };
  return (
    <form className="flex flex-col" onSubmit={handleSubmit}>
      <input
        className="border rounded-2xl !p-2 !my-3 text-black"
        type="text"
        value={form.name}
        onChange={handleChange}
        placeholder="Name"
        name="name"
      />
      <input
        className="border rounded-2xl !p-2 !my-3 text-black"
        type="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email"
        name="email"
      />
      <textarea
        className="border rounded-2xl !p-2 !my-3 text-black"
        value={form.message}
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
export default ControlledFeedbackForm;
