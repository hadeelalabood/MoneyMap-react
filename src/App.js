import Header from "./Header";
import SideBarMenu from "./SideBarMenu";
import Canvas from "./Canvas";
import { useState } from "react";
export default function App() {
  const [activeCanvas, setActiveCanavas] = useState("Overview");
  return (
    <div className="grid">
      <Header />
      <SideBarMenu
        activeCanvas={activeCanvas}
        onCanvasChange={setActiveCanavas}
      />
      <Canvas activeCanvas={activeCanvas} />
    </div>
  );
}
