import { useState, useRef } from "react";
const CounterWithRef = () => {
  const refCount = useRef(0); //persists between renders
  const [renderCount, setRenderCount] = useState(0); //for forcing re-renders
  const increment = () => {
    refCount.current = refCount.current + 1; //update ref
    console.log("Ref Count:", refCount.current);
  };
  return (
    <div className="flex justify-around w-full">
      <div>
        <h2 className="text-2xl text-black">Count Ref: {refCount.current}</h2>
        <button
          className="bg-purple-500 text-white  !px-4 !py-2 rounded hover:bg-purple-600"
          onClick={increment}
        >
          Increment Ref Count: {refCount.current}
        </button>
      </div>
      <div>
        <h2 className="text-2xl text-black">Render Count: {renderCount}</h2>
        <button
          className="bg-purple-500 text-white  !px-4 !py-2 rounded hover:bg-purple-600"
          onClick={() => setRenderCount(renderCount + 1)}
        >
          Force Re-render: {renderCount}
        </button>
      </div>
    </div>
  );
};
export default CounterWithRef;
