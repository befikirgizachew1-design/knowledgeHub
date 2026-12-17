export const getPaginationOptions = (query) => {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);

  const requestedLimit = Number.parseInt(query.limit, 10) || 10;

  const limit = Math.min(Math.max(requestedLimit, 1), 100);

  const skip = (page - 1) * limit;

  const allowedSortFields = ["createdAt", "updatedAt", "title", "viewCount"];

  const sortBy = allowedSortFields.includes(query.sortBy)
    ? query.sortBy
    : "createdAt";

  const order = query.order === "asc" ? "asc" : "desc";

  return {
    page,
    limit,
    skip,
    sortBy,
    order,
  };
};
