import { SideBar } from "../components/SideBar.jsx";
import { PracticeBox } from "../components/PracticeBox.jsx";
import { useState, useEffect } from "react";

export function Practice(){
  const [selectedTopic, setSelectedTopic] = useState(
    () => localStorage.getItem("selectedTopic") || "",
  );

  useEffect(() => {
    localStorage.setItem("selectedTopic", selectedTopic);
  }, [selectedTopic]);

  return (
    <div className="container-fluid">

      <div className="row">
        <div className="col-md-3">
          <SideBar setSelectedTopic={setSelectedTopic} />
        </div>
        <div className="col-md-9">
          <PracticeBox selectedTopic={selectedTopic} />
        </div>
      </div>
    </div>
  );
}
