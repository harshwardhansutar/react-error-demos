import React from "react";

function Divide ({number, divisor}) {
    if (divisor ===0) {
        throw new Error("Cannot divide by zero");
    }
    return <h3>Result: {number / divisor}</h3>;
}

export default Divide;