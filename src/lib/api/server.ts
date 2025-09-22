export const apiClient = (
  url: string,
  method: string,
  queryParams = {},
  pathParams = {},
  body: FormData | string | null = null
) => {
  const baseUrl = "http://localhost:3001/";

  let finalUrl = url;
  for (const [key, value] of Object.entries(pathParams)) {
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      finalUrl = finalUrl.replace(`:${key}`, encodeURIComponent(value));
    }
  }

  const seacrchParams = new URLSearchParams();

  for (const [key, value] of Object.entries(queryParams)) {
    if (value === undefined || value === null) continue;

    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (item !== undefined && item !== null) {
          seacrchParams.append(key, item.toString());
        }
      });
    } else if (typeof value === "object") {
      seacrchParams.append(key, JSON.stringify(value));
    } else {
      seacrchParams.append(key, value.toString());
    }
  }

  const queryString = seacrchParams.toString();

  if (queryString) {
    finalUrl += `?${queryString}`;
  }

  const headers: HeadersInit = {};

  if (body && typeof body === "string") {
    headers["Content-Type"] = "application/json";
  }

  return fetch(`${baseUrl}${finalUrl}`, {
    method: method,
    headers: headers,
    credentials: "include",
    body: body,
  }).then(async (responce) => {
    if (!responce.ok) {
      throw new Error(`HTTP error! status: ${responce.status}`);
    }
    return await responce.json();
  });
};
