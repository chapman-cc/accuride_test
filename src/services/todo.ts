import { revalidateTag } from "next/cache";

const graphQlRequestInit: RequestInit = {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${process.env.HYGRAPH_TOKEN}`,
  },
};

export async function getTodos() {
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    next: { tags: ["todos"] },
    cache: "force-cache",
    body: JSON.stringify({
      query: `query Todo {
        todos {
          id
          title
          details{text}
          createdAt
        }
      }`,
    }),
  });
  if (!res.ok) {
    throw new Error("Cannot fetch todos");
  }
  const json = await res.json();
  return json.data.todos;
}

export async function deleteTodoById(formData: FormData) {
  "use server";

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
