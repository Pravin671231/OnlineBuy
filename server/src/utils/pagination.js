
export const pagination = (page = 1, limit = 10) => {
  const currentPage = Math.max(1, Number(page) || 1);

  const perPage = Math.min(
    100,
    Math.max(1, Number(limit) || 10)
  );

  const skip = (currentPage - 1) * perPage;

  return {
    page: currentPage,
    limit: perPage,
    skip,
  };
};

// Pagination Response
export const paginationResponse = (
  totalProducts,
  page,
  limit
) => {
  const totalPages = Math.ceil(totalProducts / limit);

  return {
    totalProducts,
    currentPage: page,
    limit,
    totalPages,
  };
};
