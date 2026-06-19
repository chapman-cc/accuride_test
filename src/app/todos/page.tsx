import { Input } from "@base-ui/react/input";
import { X } from "lucide-react";
import {
  ModeContent,
  ModeContext,
  ModeTrigger,
} from "@/components/custom/sticknote-client";
import {
  StickNoteDescription,
  StickNoteTitle,
  StickyNote,
  StickyNoteAction,
  StickyNoteContent,
  StickyNoteHeader,
} from "@/components/custom/stickynote";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getTodos } from "@/services/getTodos";
import { deleteTodoById, updateTodo } from "@/services/todo";

export default async function page() {
  const todos = await getTodos();
  return (
    <div className="md:max-w-3/4 mx-auto p-4">
      <ul className="grid grid-cols-2 gap-2">
        {todos.map((todo) => (
          <li key={todo.id}>
            <StickyNote>
              <ModeContext defaultMode="Normal">
                <ModeContent showOnMode="Normal">
                  <StickyNoteHeader>
                    <StickNoteTitle>
                      <ModeTrigger mode="Edit">{todo.title}</ModeTrigger>
                    </StickNoteTitle>
                    <StickNoteDescription>
                      Created at:{" "}
                      <time>{new Date(todo.createdAt).toLocaleString()}</time>
                    </StickNoteDescription>
                    <StickyNoteAction>
                      <form action={deleteTodoById}>
                        <Button
                          className="text-gray-400 focus:text-gray-800"
                          type="submit"
                          variant="ghost"
                          name="id"
                          value={todo.id}
                        >
                          <X />
                        </Button>
                      </form>
                    </StickyNoteAction>
                  </StickyNoteHeader>
                  <StickyNoteContent>
                    <ModeTrigger mode="Edit">
                      <p>{todo.details}</p>
                    </ModeTrigger>
                  </StickyNoteContent>
                </ModeContent>

                <ModeContent showOnMode="Edit">
                  <form action={updateTodo}>
                    <StickyNoteHeader>
                      <StickNoteTitle>
                        <Input name="title" defaultValue={todo.title} />
                      </StickNoteTitle>
                      <StickNoteDescription>
                        Created at:{" "}
                        <time>{new Date(todo.createdAt).toLocaleString()}</time>
                      </StickNoteDescription>
                    </StickyNoteHeader>
                    <StickyNoteContent>
                      <Textarea
                        name="details"
                        defaultValue={todo.details ?? undefined}
                      />
                      <Button type="submit" variant="outline">
                        Update
                      </Button>
                      <ModeTrigger mode="Normal">Cancel</ModeTrigger>
                    </StickyNoteContent>
                    <Input hidden name="id" defaultValue={todo.id} />
                  </form>
                </ModeContent>
              </ModeContext>
            </StickyNote>
          </li>
        ))}
      </ul>
    </div>
  );
}
