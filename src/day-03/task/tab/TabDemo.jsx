import { useState } from "react";
import Tab from "./Tab";

const TabDemo = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "features", label: "Features" },
    { id: "pricing", label: "Pricing" },
    { id: "reviews", label: "Reviews" },
  ];
  return (
    <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mx-auto max-w-4xl p-6">
        <div className="grid grid-cols-4 rounded-xl bg-gray-100 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-white text-blue-600 shadow"
                  : "text-gray-600 hover:bg-white hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          {activeTab === "overview" && (
            <Tab>
              <Tab.Item title="Overview">
                <>
                  <p className="mb-4 text-gray-600">
                    Welcome to our product dashboard. This section provides a
                    quick summary of the application and its capabilities.
                  </p>

                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold">Users</h3>
                      <p className="mt-2 text-3xl font-bold">12,450</p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold">Revenue</h3>
                      <p className="mt-2 text-3xl font-bold">$28,900</p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold">Orders</h3>
                      <p className="mt-2 text-3xl font-bold">3,284</p>
                    </div>
                  </div>
                </>
              </Tab.Item>
            </Tab>
          )}

          {activeTab === "features" && (
            <Tab>
              <Tab.Item title="Features">
                <>
                  <ul className="space-y-3">
                    <li className="rounded-lg border p-4">
                      🚀 Fast performance with optimized rendering.
                    </li>

                    <li className="rounded-lg border p-4">
                      🔒 Secure authentication and authorization.
                    </li>

                    <li className="rounded-lg border p-4">
                      📱 Fully responsive on desktop, tablet, and mobile.
                    </li>

                    <li className="rounded-lg border p-4">
                      ⚡ Modern React + Tailwind CSS architecture.
                    </li>
                  </ul>
                </>
              </Tab.Item>
            </Tab>
          )}

          {activeTab === "pricing" && (
            <Tab>
              <Tab.Item title="Pricing Plans">
                <>
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="rounded-xl border p-6 text-center">
                      <h3 className="text-xl font-bold">Starter</h3>
                      <p className="my-4 text-4xl font-bold">$9</p>
                      <button className="w-full rounded-lg bg-blue-600 py-2 text-white">
                        Choose Plan
                      </button>
                    </div>

                    <div className="rounded-xl border-2 border-blue-600 p-6 text-center">
                      <h3 className="text-xl font-bold">Pro</h3>
                      <p className="my-4 text-4xl font-bold">$29</p>
                      <button className="w-full rounded-lg bg-blue-600 py-2 text-white">
                        Choose Plan
                      </button>
                    </div>

                    <div className="rounded-xl border p-6 text-center">
                      <h3 className="text-xl font-bold">Enterprise</h3>
                      <p className="my-4 text-4xl font-bold">$99</p>
                      <button className="w-full rounded-lg bg-blue-600 py-2 text-white">
                        Contact Sales
                      </button>
                    </div>
                  </div>
                </>
              </Tab.Item>
            </Tab>
          )}

          {activeTab === "reviews" && (
            <Tab>
              <Tab.Item title="Customer Reviews">
                <>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold">⭐⭐⭐⭐⭐ John Doe</h3>
                      <p className="mt-2 text-gray-600">
                        Excellent product. The interface is clean and very easy
                        to use.
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold">⭐⭐⭐⭐ Sarah Smith</h3>
                      <p className="mt-2 text-gray-600">
                        Great experience overall. Highly recommended for teams.
                      </p>
                    </div>

                    <div className="rounded-lg border p-4">
                      <h3 className="font-semibold">⭐⭐⭐⭐⭐ David Lee</h3>
                      <p className="mt-2 text-gray-600">
                        Fantastic support and modern design. Worth every penny.
                      </p>
                    </div>
                  </div>
                </>
              </Tab.Item>
            </Tab>
          )}
        </div>
      </div>
    </div>
  );
};
export default TabDemo;
