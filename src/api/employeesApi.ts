import api from "./axiosClient";

export type Employee = {
  Employee_SNo?: number;
  Employee_Code: string;
  Employee_MtCode: string;
  Employee_Active: boolean;
  Employee_Name: string;
  Employee_MtName: string;
  Employee_Date: string; // datetime as string
  Employee_Des: string;
  Employee_Add1: string;
  Employee_Add2: string;
  Employee_Add3: string;
  Employee_Add4: string;
  Employee_Add5: string;
  Employee_Phone: string;
  Employee_Remarks: string;
};

export const employeesApi = {
  list: async () => {
    const r = await api.get("/employees");
    return r.data;
  },
  create: async (payload: Employee) => {
    const r = await api.post("/employees", payload);
    return r.data;
  },
  update: async (id: string | number, payload: Partial<Employee>) => {
    const r = await api.put(`/employees/${id}`, payload);
    return r.data;
  },
  remove: async (id: string | number) => {
    const r = await api.delete(`/employees/${id}`);
    return r.data;
  },
};
