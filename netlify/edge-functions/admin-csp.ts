type EdgeContext = { next: () => Promise<Response> };

export default async (_request: Request, context: EdgeContext) => {
  const response = await context.next();

  response.headers.set(
    "Content-Security-Policy",
    "default-src 'self' https:; script-src 'self' 'unsafe-eval' 'unsafe-inline' https:; style-src 'self' 'unsafe-inline' https:; connect-src 'self' https:; img-src 'self' data: blob: https:; font-src 'self' data: https:; frame-src 'self' https:;"
  );

  return response;
};

export const config = {
  path: "/admin/*",
};
