export {};

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      HYGRAPH_TOKEN: string;
      HYGRAPH_API: string;
    }
  }
}
