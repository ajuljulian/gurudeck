exports.handler = async (event) => {
  const claims = event?.requestContext?.authorizer?.jwt?.claims || {};

  return {
    statusCode: 200,
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      message: "users lambda from Node.js",
      path: event.rawPath,
      method: event.requestContext?.http?.method,
      user: {
        sub: claims.sub || null,
        scope: claims.scope || null
      }
    })
  };
};