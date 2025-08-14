"use client";

import * as React from "react";
import { Paintbrush } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function ColorPicker({
  backgroundColor,
  setBackgroundColor,
  textColor,
  setTextColor,
}: {
  backgroundColor: string;
  setBackgroundColor: (color: string) => void;
  textColor: string;
  setTextColor: (color: string) => void;
}) {
  const [bg, setBg] = React.useState(backgroundColor);
  const [text, setText] = React.useState(textColor);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={"outline"}
          className="rounded-full backdrop-blur-xl"
        >
          <Paintbrush className="mr-2 h-4 w-4" />
          Colors
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="space-y-2">
            <h4 className="font-medium leading-none">Colors</h4>
            <p className="text-sm text-muted-foreground">
              Choose the colors for the background and text.
            </p>
          </div>
          <div className="grid gap-2">
            <div className="grid grid-cols-3 items-center gap-4">
              <label>Background</label>
              <input
                type="color"
                value={bg}
                onChange={(e) => setBg(e.target.value)}
                className="col-span-2 h-8"
              />
            </div>
            <div className="grid grid-cols-3 items-center gap-4">
              <label>Text</label>
              <input
                type="color"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="col-span-2 h-8"
              />
            </div>
            <Button
              onClick={() => {
                setBackgroundColor(bg);
                setTextColor(text);
              }}
            >
              Save
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}