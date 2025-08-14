"use client";

import { Dock } from "@/components/Dock";
import { useState } from "react";

export default function Home() {
  const [text, setText] = useState(
    "Here is some placeholder text, feel free to delete me. Or maybe not.",
  );
  const [font, setFont] = useState("font-sans");
  const [backgroundColor, setBackgroundColor] = useState("#000000");
  const [textColor, setTextColor] = useState("#ffffff");

  return (
    <div
      style={{ backgroundColor }}
      className="h-screen w-screen flex items-center justify-center"
    >
      <h1
        style={{ color: textColor }}
        className={`scroll-m-20 text-justify text-[15rem] font-extrabold ${
          font || ""
        }`}
      >
        {text}
      </h1>
      <Dock
        text={text}
        setText={setText}
        font={font}
        setFont={setFont}
        backgroundColor={backgroundColor}
        setBackgroundColor={setBackgroundColor}
        textColor={textColor}
        setTextColor={setTextColor}
      />
    </div>
  );
}
