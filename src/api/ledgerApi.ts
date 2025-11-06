import axiosClient from "./axiosClient";

export interface Ledger {
  Ledger_No: number;
  Ledger_Name: string;
  Ledger_MtName: string;
  Ledger_AliasName: string;
  Ledger_AliasMtName: string;
  Ledger_PrintName: string;
  Ledger_Under: number;
  Ledger_Gno: number;
  Ledger_Open: number;
  Ledger_Credit: number;
  Ledger_Debit: number;
  Ledger_Close: number;
  Ledger_Add1: string;
  Ledger_Add2: string;
  Ledger_Add3: string;
  Ledger_Add4: string;
  Ledger_Add5: string;
  Ledger_Area: number;
  Ledger_Ph: string;
  Ledger_Cell: string;
  Ledger_TIN: string;
  Ledger_CST: string;
  Entry_Type: number;
  PriceList_No: number;
  Entry_Mode: string;
  Ledger_TamilAdd1: string;
  Ledger_TamilAdd2: string;
  Ledger_TamilAdd3: string;
  Ledger_TamilAdd4: string;
  Ledger_TamilAdd5: string;
  Ledger_EMail: string;
  Ledger_ComPer: number;
  Ledger_Active: boolean;
  Ledger_AddBal: number;
  AddLess: number;
  Ledger_MainBB: boolean;
  CrBills: number;
  CrDays: number;
  CrAmount: number;
  AllVehicle: boolean;
  UseIndent: boolean;
  SCPer: number;
  AffectDis: boolean;
}

export const getLedgers = async (): Promise<Ledger[]> => {
  const response = await axiosClient.get("/api/ledger");
  return response.data;
};

export const createLedger = async (ledger: Omit<Ledger, "Ledger_No">): Promise<Ledger> => {
  const response = await axiosClient.post("/api/ledger", ledger);
  return response.data;
};

export const updateLedger = async (id: number, ledger: Ledger): Promise<Ledger> => {
  const response = await axiosClient.put(`/api/ledger/${id}`, ledger);
  return response.data;
};

export const deleteLedger = async (id: number): Promise<void> => {
  await axiosClient.delete(`/api/ledger/${id}`);
};
