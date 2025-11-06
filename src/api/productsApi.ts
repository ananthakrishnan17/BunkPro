import api from "./axiosClient";

export type Product = {
  Product_Id?: number | string; // matches your DB naming; adjust if needed
  Product_Name: string;
  UOM?: string;
  OpeningStock?: number;
  Price?: number;
  // add fields as per your DB schema
};

export const productsApi = {
  list: async () => {
    const r = await api.get("/products");
    return r.data;
  },
  create: async (payload: Product) => {
    const r = await api.post("/products", payload);
    return r.data;
  },
  update: async (id: string | number, payload: Partial<Product>) => {
    const r = await api.put(`/products/${id}`, payload);
    return r.data;
  },
  remove: async (id: string | number) => {
    const r = await api.delete(`/products/${id}`);
    return r.data;
  },
};
