export const graphQlRequestInit: RequestInit = {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: `Bearer ${process.env.HYGRAPH_TOKEN}`,
  },
};
