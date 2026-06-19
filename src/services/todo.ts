"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { graphQlRequestInit } from "./utils";
import { graphql, type VariablesOf } from "@/graphql";

const DeleteTodoQuery = graphql(`
  mutation DeleteTodo($id: ID!) {
    deleteTodo(where: { id: $id }) {
      id
    }
  }
`);

export async function deleteTodoById(formData: FormData) {
  const id = formData.get("id");
  if (!id) {
    throw new Error("Id is required");
  }
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    body: JSON.stringify({
      query: DeleteTodoQuery,
      variables: { id: id as string } satisfies VariablesOf<
        typeof DeleteTodoQuery
      >,
    }),
  });
  if (!res.ok) {
    const json = await res.json();
    throw new Error(json.errors.at(0).message);
  }
  revalidateTag("todos", "max");
}

const UpdateTodoQuery = graphql(`
  mutation UpdateTodo($id: ID!, $title: String!, $details: String) {
    updateTodo(where: { id: $id }, data: { title: $title, details: $details }) {
      id
    }
  }
`);
export async function updateTodo(formData: FormData) {
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    body: JSON.stringify({
      query: UpdateTodoQuery,
      variables: {
        id: formData.get("id") as string,
        title: formData.get("title") as string,
        details: formData.get("details") as string | undefined,
      } satisfies VariablesOf<typeof UpdateTodoQuery>,
    }),
  });
  if (!res.ok) {
    const json = await res.json();
    throw new Error(json.errors.at(0).message);
  }
  revalidateTag("todos", "max");
}

const CreateTodoQuery = graphql(`
  mutation CreateTodo($title: String!, $details: String) {
    createTodo(data: { title: $title, details: $details }) {
      id
    }
  }
`);
export async function createTodo(formData: FormData) {
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    body: JSON.stringify({
      query: CreateTodoQuery,
      variables: {
        title: formData.get("title") as string,
        details: formData.get("details") as string | undefined,
      } satisfies VariablesOf<typeof CreateTodoQuery>,
    }),
  });
  if (!res.ok) {
    return res
      .json()
      .then((data) => data.errors.at(0).message)
      .then((message) => new Error(message));
  }
  revalidateTag("todos", "max");
  redirect("/todos");
}
