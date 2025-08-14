"use client";

import * as React from "react";
import { Ligature } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function FontModal({
  font,
  setFont,
}: {
  font: string;
  setFont: (font: string) => void;
}) {
  const [selectedFont, setSelectedFont] = React.useState(font);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant={"outline"}
          size={"lg"}
          className="rounded-full backdrop-blur-xl"
        >
          <Ligature />
          Choose a Font
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Choose a Font</DialogTitle>
          <DialogDescription>
            Select a font for the text.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Select value={selectedFont} onValueChange={setSelectedFont}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select a font" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="font-sans">Sans Serif</SelectItem>
              <SelectItem value="font-serif">Serif</SelectItem>
              <SelectItem value="font-mono">Monospace</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => setFont(selectedFont)}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}