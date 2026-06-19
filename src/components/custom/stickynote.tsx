import React from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

function StickyNote(props: Parameters<typeof Card>[0]) {
  return (
    <Card
      {...props}
      className="bg-yellow-200 rounded-none aspect-square space-y-4"
      style={{ borderBottomRightRadius: "20% 10%" }}
    >
      {props.children}
    </Card>
  );
}
const StickyNoteHeader = CardHeader;

function StickNoteTitle(props: Parameters<typeof CardTitle>[0]) {
  return (
    <CardTitle {...props} className="text-3xl">
      {props.children}
    </CardTitle>
  );
}

function StickNoteDescription(props: Parameters<typeof CardDescription>[0]) {
  return (
    <CardDescription {...props} className="text-nowrap text-xs">
      {props.children}
    </CardDescription>
  );
}

const StickyNoteAction = CardAction;
function StickyNoteContent(props: Parameters<typeof CardContent>[0]) {
  return (
    <CardContent {...props} className="flex-1">
      {props.children}
    </CardContent>
  );
}
const StickyNoteFooter = CardFooter;

export {
  StickyNote,
  StickyNoteHeader,
  StickNoteTitle,
  StickNoteDescription,
  StickyNoteContent,
  StickyNoteAction,
  StickyNoteFooter,
};
