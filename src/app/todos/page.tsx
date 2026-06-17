import { Input } from "@base-ui/react/input";
import { X } from "lucide-react";
import {
  StickNoteDescription,
  StickNoteTitle,
  StickyNote,
  StickyNoteAction,
  StickyNoteContent,
  StickyNoteHeader,
} from "@/components/custom/stickynote";
import { Button } from "@/components/ui/button";
import { getTodos } from "@/services/getTodos";

export default async function page() {
  const todos = await getTodos();
  return (
    <div className="md:max-w-3/4 mx-auto p-4">
      <ul className="grid grid-cols-2 gap-2">
        {todos.map((todo) => (
          <li key={todo.id}>
            <StickyNote>
              <StickyNoteHeader>
                <StickNoteTitle>{todo.title}</StickNoteTitle>
                <StickNoteDescription>
                  Created at:{" "}
                  <time>{new Date(todo.createdAt).toLocaleString()}</time>
                </StickNoteDescription>
                <StickyNoteAction>
                  <form
                    action={async () => {
                      "use server";
                      console.log(`delete ${todo.id}`);
                    }}
                  >
                    <Button
                      type="submit"
                      variant="ghost"
                      className="text-gray-400 focus:text-gray-800"
                    >
                      <X />
                    </Button>
                  </form>
                </StickyNoteAction>
              </StickyNoteHeader>
              <StickyNoteContent>
                <form action="">
                  <Input defaultValue={todo.details?.text} />
                  <Button type="submit" variant="outline" name="details">
                    Update
                  </Button>
                </form>
              </StickyNoteContent>
            </StickyNote>
          </li>
        ))}
      </ul>
    </div>
  );
}
