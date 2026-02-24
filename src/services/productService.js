const createProductService = () => {
  let cache = null;
  let lastFetchTime = null;
  let fetchCount = 0;

  return async function fetchProducts(signal) {
    // Return cached data
    if (cache) {
      console.log("Serving from cache");
      return cache;
    }

    fetchCount++;
    lastFetchTime = new Date();
    console.log("Fetch Count:", fetchCount);
    console.log("Last Fetch Time:", lastFetchTime);

    const response = await fetch("https://dummyjson.com/products", { signal });
    const data = await response.json();

    cache = data.products; // store in memory cache
    return cache;
  };
};

export const fetchProducts = createProductService();