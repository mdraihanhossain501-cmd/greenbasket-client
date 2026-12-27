export const toList = (data, key) => (Array.isArray(data) ? data : data?.[key] ?? []);
