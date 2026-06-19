"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { graphQlRequestInit } from "./utils";

export async function deleteTodoById(formData: FormData) {
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    body: JSON.stringify({
      query: `
          mutation DeleteTodo($id: ID!) {
           deleteTodo(where: {id: $id}) {
             id
           }
          }
        `,
      variables: { id: formData.get("id") },
    }),
  });
  if (!res.ok) {
    const json = await res.json();
    throw new Error(json.errors.at(0).message);
  }
  revalidateTag("todos", "max");
}

export async function updateTodo(formData: FormData) {
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    body: JSON.stringify({
      query: `
        mutation UpdateTodo($id: ID!, $title: String!, $details: String) {
          updateTodo(data: {details: $details, title: $title}, where: {id: $id}) {
            id
          }
        }
      `,
      variables: {
        id: formData.get("id"),
        title: formData.get("title"),
        details: formData.get("details"),
      },
    }),
  });
  if (!res.ok) {
    const json = await res.json();
    throw new Error(json.errors.at(0).message);
  }
  revalidateTag("todos", "max");
}

export async function createTodo(formData: FormData) {
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    body: JSON.stringify({
      query: `
        mutation CreateTodo($title: String!, $details: String) {
          createTodo(data: {
            title: $title
            details: $details
          }) {
            id
            title
            details
          }
        }
      `,
      variables: {
        title: formData.get("title"),
        details: formData.get("details"),
      },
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
