import React, { useRef, useEffect } from "react";

const RenderTracker = () => {
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  return <p>Render Count: {renderCount.current}</p>;
};

export default RenderTracker;
