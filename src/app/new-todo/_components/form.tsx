"use client";

import { type PropsWithChildren, useActionState } from "react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createTodo } from "@/services/todo";

export function StickyNoteCreateForm({ children }: PropsWithChildren) {
  const [error, action] = useActionState<Error | undefined, FormData>(
    (_, formData) => createTodo(formData),
    undefined,
  );
  return (
    <>
      {error && (
        <Card>
          <CardHeader>
            <CardTitle>Error</CardTitle>
            <CardDescription>{error.message}</CardDescription>
          </CardHeader>
        </Card>
      )}
      <form action={action}>{children}</form>
    </>
  );
}
