import React from "react";
import Child1 from "./Child1";

function Parent() {
  const message = "Hello ";

  return (
    <div className="box parent">
      <h2>Parent</h2>
      <Child1 data={message} />
    </div>
  );
}

export default Parent;