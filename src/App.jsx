import React from "react";
import ErrorBoundary from "./ErrorBoundary";
import Divide from "./Divide";

function App(){
  return (
    <ErrorBoundary>
      <Divide number={10} divisor={0}/>
    </ErrorBoundary>
  );
}

export default App;