type SearchParams = Record<string, string | number | boolean | undefined>;

const normalizeSearchParams = (params: SearchParams) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined) {
      normalizedParams.set(key, String(value));
    }
  });

  return normalizedParams.toString();
};

export default normalizeSearchParams;
