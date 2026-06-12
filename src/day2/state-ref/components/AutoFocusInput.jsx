import { useEffect, useRef } from "react";
const AutoFocusInput = () => {
  console.log("autofocus active");

  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus(); //directly access DOM
  }, []);
  return (
    <input
      className="border text-black rounded-2xl !p-2 !my-3"
      ref={inputRef}
      placeholder="Type here..."
    />
  );
};
export default AutoFocusInput;
