import { graphQlRequestInit } from "./utils";
import { graphql, type ResultOf } from "@/graphql";

const GetTodosQuery = graphql(`
  query GetTodos {
    todos {
      id
      title
      details
      createdAt
    }
  }
`);
export async function getTodos() {
  const res = await fetch(process.env.HYGRAPH_API, {
    ...graphQlRequestInit,
    next: { tags: ["todos"] },
    cache: "force-cache",
    body: JSON.stringify(GetTodosQuery),
  });
  if (!res.ok) {
    throw new Error("Cannot fetch todos");
  }
  const json = (await res.json()) as { data: ResultOf<typeof GetTodosQuery> };
  return json.data.todos;
}
