export function combineAndCalculateCategories(categories: any[]) {
  const categoryCounts: any = {};

  // Loop through each category
  categories.forEach((category) => {
    const { category: categoryName } = category;

    // Increment the count for the category
    categoryCounts[categoryName] = (categoryCounts[categoryName] || 0) + 1;
  });

  // Convert the counts to the desired format and return as an array
  const result = Object.entries(categoryCounts).map(([category, count]) => ({
    category,
    count,
  }));
  return result;
}
