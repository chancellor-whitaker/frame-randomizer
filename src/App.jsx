import { useState } from "react";

import openInNewTab from "./openInNewTab";
import randomize from "./randomize";
import useData from "./useData";

const tabs = [
  { label: "Adventure Time", value: "adventuretime" },
  { label: "Bluey", value: "bluey" },
  { label: "Family Guy", value: "familyguy" },
  { label: "SpongeBob SquarePants", value: "spongebob" },
];

export default function App() {
  const data = useData("data.json");

  const [activeValue, setActiveValue] = useState("familyguy");

  const go = () => {
    const urls = randomize(data, activeValue);

    openInNewTab(urls.frontend);
  };

  return (
    <main className="container">
      <div className="my-3 p-3 bg-body rounded shadow-sm">
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pb-2 mb-3 border-bottom">
          <h1 className="h2">Frame Randomizer</h1>
          <div className="btn-group" role="group">
            {tabs.map(({ value, label }) => (
              <button
                className={[
                  "btn btn-primary",
                  value === activeValue && "active",
                ]
                  .filter((element) => element)
                  .join(" ")}
                onClick={() => setActiveValue(value)}
                type="button"
                key={value}
              >
                {label}
              </button>
            ))}
          </div>
          {/* <div className="btn-toolbar mb-2 mb-md-0">
            {" "}
            <div className="btn-group me-2">
              {" "}
              <button
                className="btn btn-sm btn-outline-secondary"
                type="button"
              >
                Share
              </button>{" "}
              <button
                className="btn btn-sm btn-outline-secondary"
                type="button"
              >
                Export
              </button>{" "}
            </div>{" "}
            <button
              className="btn btn-sm btn-outline-secondary dropdown-toggle d-flex align-items-center gap-1"
              type="button"
            >
              {" "}
              <svg aria-hidden="true" className="bi">
                <use xlinkHref="#calendar3" />
              </svg>
              This week
            </button>{" "}
          </div> */}
        </div>
        <div>
          <button className="btn btn-primary" type="button" onClick={go}>
            Go!
          </button>
        </div>
      </div>
    </main>
  );
}
