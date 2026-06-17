export async function getTodos() {
  const res = await fetch(process.env.HYGRAPH_API, {
    next: { tags: ["todos"] },
    cache: "force-cache",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query: `query Todo {
        todos {
          id
          title
          stage
          slug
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
