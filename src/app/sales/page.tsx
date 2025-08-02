"use client";

import React, { use } from "react";

export default function Page() {
  const app = "Hello";

  function handleClick() {
    console.log("Button clicked!");
  }

  return (
    <>
      <h1>Hi {app}</h1>
      <button onClick={handleClick}>Touch Me</button>
    </>
  );
}
