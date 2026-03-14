import React, { useState } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
const componentsData = [
  { id: 1, name: "Resistor", x: 120, y: 90, color: "red" },
  { id: 2, name: "Capacitor", x: 300, y: 90, color: "blue" },
  { id: 3, name: "Inductor", x: 470, y: 90, color: "green" },
  { id: 4, name: "Diode", x: 650, y: 90, color: "orange" },
  { id: 5, name: "LED", x: 830, y: 90, color: "purple" },

  { id: 6, name: "Ground", x: 120, y: 270, color: "red" },
  { id: 7, name: "Battery", x: 300, y: 270, color: "blue" },
  { id: 8, name: "Switch", x: 470, y: 270, color: "green" },
  { id: 9, name: "Transistor", x: 650, y: 270, color: "orange" },
  { id: 10, name: "Variable Resistor", x: 830, y: 270, color: "purple" },

  { id: 11, name: "Cell", x: 200, y: 450, color: "red" },
  { id: 12, name: "Potentiometer", x: 450, y: 450, color: "blue" },
  { id: 13, name: "Polar Capacitor", x: 650, y: 450, color: "green" },
  { id: 14, name: "Op Amp", x: 830, y: 450, color: "orange" }
];

function Dashboard() {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [image, setImage] = useState(null);

  return (
    <div className="dashboard">

      <UploadBox setImage={setImage} />

      <div className="layout">

<DiagramViewer
  image={image}
  selected={selectedComponent}
/>
        <ComponentList
  components={componentsData}
  setSelected={setSelectedComponent}
/>



      </div>

    </div>
  );
}

export default Dashboard;