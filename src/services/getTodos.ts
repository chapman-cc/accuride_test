import { graphQlRequestInit } from "./utils";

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
