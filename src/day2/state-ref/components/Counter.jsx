import { useState } from "react";
const Counter = () => {
  const [count, setCount] = useState(0);
  const increment = () => setCount(count + 1);
  console.log("Counter is loading");

  return (
    <div>
      <h2 className="text-2xl text-black">Count: {count}</h2>
      <button
        className="bg-purple-500 text-white  !px-4 !py-2 rounded hover:bg-purple-600"
        onClick={increment}
      >
        Increment
      </button>
    </div>
  );
};
export default Counter;
