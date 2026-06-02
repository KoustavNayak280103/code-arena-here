import { useState } from "react";
import Header from "./components/Header.jsx";
import ProblemList from "./components/ProblemList.jsx";
import ProblemView from "./components/ProblemView.jsx";

export default function App() {
  const [activeProblem, setActiveProblem] = useState(null);

  return (
    <>
      <Header
        onLogoClick={() => setActiveProblem(null)}
        activeProblemTitle={activeProblem?.title}
      />

      {activeProblem ? (
        <ProblemView
          problemId={activeProblem.id}
          onBack={() => setActiveProblem(null)}
        />
      ) : (
        <ProblemList onSelect={(p) => setActiveProblem(p)} />
      )}
    </>
  );
}
