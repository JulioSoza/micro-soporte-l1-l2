import api from "./axios";

export async function getCustomersRequest() {
  const response = await api.get("/customers");
  return response.data;
}

export async function getProductsByCustomerRequest(nit: string) {
  const response = await api.get(`/customers/${nit}/products`);
  return response.data;
}