export const unwrapData = (response) => response?.data?.data ?? response?.data;
export const asList = (response) => {
  const data = unwrapData(response);
  if (Array.isArray(data)) return data;
  return data?.content ?? data?.items ?? data?.results ?? [];
};
