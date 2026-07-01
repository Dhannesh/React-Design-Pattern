import { useState } from "react";
const Tab = ({ children }) => {
  return <div className="tab">{children}</div>;
};

const TabItem = ({ title, children }) => {
  return (
    <div className="tab-item">
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      { children }
    </div>
  );
};
Tab.Item = TabItem;
export default Tab;
