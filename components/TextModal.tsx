"use client";

import * as React from "react";
import { Text } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

export function TextModal({
  text,
  setText,
}: {
  text: string;
  setText: (text: string) => void;
}) {
  const [newText, setNewText] = React.useState(text);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant={"outline"}
          size={"lg"}
          className="rounded-full backdrop-blur-xl"
        >
          <Text />
          Text
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Text</DialogTitle>
          <DialogDescription>
            Edit the text content.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            className="w-full h-40"
          />
          <Button onClick={() => setText(newText)}>Save</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}