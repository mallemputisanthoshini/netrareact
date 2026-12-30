import { useState } from "react";
import Header from "./components/Header";
import { initialRovers } from "./data/rover";
import Kpi from "./components/kpi";
import Fleet from "./components/Fleet";
import "./App.css";

function App() {
  const [rovers, setRover] = useState(initialRovers);

  return (
    <>
      <Header />
      <main className="page">
        <Kpi rovers={rovers} />
        <Fleet rovers={rovers} />
      </main>
    </>
  );
}

export default App;
