"use client";

import React from "react";

function ScrollStackItem({ children }: { children: React.ReactNode }) {
  return <div className="scroll-stack-item">{children}</div>;
}

function ScrollStackComponent({ children }: { children: React.ReactNode }) {
  return <div className="scroll-stack">{children}</div>;
}

// Add Item as a property on the component
const ScrollStack = Object.assign(ScrollStackComponent, {
  Item: ScrollStackItem
});

export default ScrollStack;
export { ScrollStackItem };
