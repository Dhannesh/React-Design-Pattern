import { useState } from "react";
const Tab = ({ children }) => {
  return <div className="tab">{children}</div>;
};

const TabItem = ({ title, children }) => {
  //   const [activeTab, setActiveTab] = useState("overview");
  return (
    <div className="tab-item">
      {/* <button className="tab-title" onClick={() => setActiveTab(title)}> */}
      <button className="tab-title" >
        {title}
      </button>
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      {/* {activeTab && { children }} */}
      { children }
    </div>
  );
};
Tab.Item = TabItem;
export default Tab;
