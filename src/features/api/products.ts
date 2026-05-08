export const getProducts = async () => {
  const response = await fetch("https://fakestoreapi.com/products");

  if (!response.ok) {
    throw new Error(" Cannot fetch data");
  }

  const data = await response.json();

  console.log(data);

  return data;
};
