import api from "./axiosClient";

export type Customer = {
  Customer_Id?: number | string;
  Name: string;
  Phone?: string;
  Address?: string;
  GST?: string;
  // add fields according your DB
};

export const customersApi = {
  list: async () => {
    const r = await api.get("/customers");
    return r.data;
  },
  create: async (payload: Customer) => {
    const r = await api.post("/customers", payload);
    return r.data;
  },
  update: async (id: string | number, payload: Partial<Customer>) => {
    const r = await api.put(`/customers/${id}`, payload);
    return r.data;
  },
  remove: async (id: string | number) => {
    const r = await api.delete(`/customers/${id}`);
    return r.data;
  },
};
