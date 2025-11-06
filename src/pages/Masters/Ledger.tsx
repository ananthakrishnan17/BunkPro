import React, { useState, useEffect } from "react";
import Modal from "../../components/Modal";
import FormInput from "../../components/FormInput";
import { getLedgers, createLedger, updateLedger, deleteLedger, type Ledger } from "../../api/ledgerApi";

export default function LedgerPage() {
  const [ledgers, setLedgers] = useState<Ledger[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLedger, setEditingLedger] = useState<Ledger | null>(null);
  const [formData, setFormData] = useState<Partial<Ledger>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadLedgers();
  }, []);

  const loadLedgers = async () => {
    setLoading(true);
    try {
      const data = await getLedgers();
      setLedgers(data);
    } catch (error) {
      console.error("Failed to load ledgers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.Ledger_Name || !formData.Ledger_AliasName) {
      alert("Ledger Name and Alias Name are required");
      return;
    }

    try {
      if (editingLedger) {
        await updateLedger(editingLedger.Ledger_No, formData as Ledger);
      } else {
        await createLedger(formData as Omit<Ledger, "Ledger_No">);
      }
      await loadLedgers();
      setIsModalOpen(false);
      setEditingLedger(null);
      setFormData({});
    } catch (error) {
      console.error("Failed to save ledger:", error);
    }
  };

  const handleEdit = (ledger: Ledger) => {
    setEditingLedger(ledger);
    setFormData(ledger);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this ledger?")) {
      try {
        await deleteLedger(id);
        await loadLedgers();
      } catch (error) {
        console.error("Failed to delete ledger:", error);
      }
    }
  };

  const openCreateModal = () => {
    setEditingLedger(null);
    setFormData({
      Ledger_Open: 0,
      Ledger_Credit: 0,
      Ledger_Debit: 0,
      Ledger_Close: 0,
      Ledger_ComPer: 0,
      AddLess: 0,
      CrBills: 0,
      CrDays: 0,
      CrAmount: 0,
      SCPer: 0,
      Ledger_Active: true,
      Ledger_MainBB: false,
      AllVehicle: false,
      UseIndent: false,
      AffectDis: false,
    });
    setIsModalOpen(true);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Ledger Master</h1>
        <button
          onClick={openCreateModal}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          Add Ledger
        </button>
      </div>

      {loading ? (
        <div className="text-white">Loading...</div>
      ) : (
        <div className="bg-gray-800 rounded-lg overflow-hidden">
          <table className="w-full text-white">
            <thead className="bg-gray-700">
              <tr>
                <th className="px-4 py-2 text-left">No</th>
                <th className="px-4 py-2 text-left">Name</th>
                <th className="px-4 py-2 text-left">Alias</th>
                <th className="px-4 py-2 text-left">Print Name</th>
                <th className="px-4 py-2 text-left">Under</th>
                <th className="px-4 py-2 text-left">Group</th>
                <th className="px-4 py-2 text-left">Opening</th>
                <th className="px-4 py-2 text-left">Active</th>
                <th className="px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {ledgers.map((ledger) => (
                <tr key={ledger.Ledger_No} className="border-t border-gray-700">
                  <td className="px-4 py-2">{ledger.Ledger_No}</td>
                  <td className="px-4 py-2">{ledger.Ledger_Name}</td>
                  <td className="px-4 py-2">{ledger.Ledger_AliasName}</td>
                  <td className="px-4 py-2">{ledger.Ledger_PrintName}</td>
                  <td className="px-4 py-2">{ledger.Ledger_Under}</td>
                  <td className="px-4 py-2">{ledger.Ledger_Gno}</td>
                  <td className="px-4 py-2">{ledger.Ledger_Open}</td>
                  <td className="px-4 py-2">{ledger.Ledger_Active ? "Yes" : "No"}</td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleEdit(ledger)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded mr-2"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(ledger.Ledger_No)}
                      className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingLedger ? "Edit Ledger" : "Add Ledger"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <FormInput
              label="Ledger Name"
              value={formData.Ledger_Name || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Name: value })}
              required
            />
            <FormInput
              label="Mother Tongue Name"
              value={formData.Ledger_MtName || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_MtName: value })}
            />
            <FormInput
              label="Alias Name"
              value={formData.Ledger_AliasName || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_AliasName: value })}
              required
            />
            <FormInput
              label="Alias Mother Tongue"
              value={formData.Ledger_AliasMtName || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_AliasMtName: value })}
            />
            <FormInput
              label="Print Name"
              value={formData.Ledger_PrintName || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_PrintName: value })}
            />
            <FormInput
              label="Under"
              type="number"
              value={formData.Ledger_Under || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_Under: Number(value) })}
            />
            <FormInput
              label="Group No"
              type="number"
              value={formData.Ledger_Gno || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_Gno: Number(value) })}
            />
            <FormInput
              label="Opening Balance"
              type="number"
              step="0.01"
              value={formData.Ledger_Open || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_Open: Number(value) })}
            />
            <FormInput
              label="Credit"
              type="number"
              step="0.01"
              value={formData.Ledger_Credit || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_Credit: Number(value) })}
            />
            <FormInput
              label="Debit"
              type="number"
              step="0.01"
              value={formData.Ledger_Debit || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_Debit: Number(value) })}
            />
            <FormInput
              label="Closing Balance"
              type="number"
              step="0.01"
              value={formData.Ledger_Close || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_Close: Number(value) })}
            />
            <FormInput
              label="Address 1"
              value={formData.Ledger_Add1 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Add1: value })}
            />
            <FormInput
              label="Address 2"
              value={formData.Ledger_Add2 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Add2: value })}
            />
            <FormInput
              label="Address 3"
              value={formData.Ledger_Add3 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Add3: value })}
            />
            <FormInput
              label="Address 4"
              value={formData.Ledger_Add4 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Add4: value })}
            />
            <FormInput
              label="Address 5"
              value={formData.Ledger_Add5 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Add5: value })}
            />
            <FormInput
              label="Area"
              type="number"
              value={formData.Ledger_Area || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_Area: Number(value) })}
            />
            <FormInput
              label="Phone"
              value={formData.Ledger_Ph || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Ph: value })}
            />
            <FormInput
              label="Cell"
              value={formData.Ledger_Cell || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_Cell: value })}
            />
            <FormInput
              label="TIN"
              value={formData.Ledger_TIN || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_TIN: value })}
            />
            <FormInput
              label="CST"
              value={formData.Ledger_CST || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_CST: value })}
            />
            <FormInput
              label="Entry Type"
              type="number"
              value={formData.Entry_Type || 0}
              onChange={(value) => setFormData({ ...formData, Entry_Type: Number(value) })}
            />
            <FormInput
              label="Price List No"
              type="number"
              value={formData.PriceList_No || 0}
              onChange={(value) => setFormData({ ...formData, PriceList_No: Number(value) })}
            />
            <FormInput
              label="Entry Mode"
              value={formData.Entry_Mode || ""}
              onChange={(value) => setFormData({ ...formData, Entry_Mode: value })}
            />
            <FormInput
              label="Tamil Address 1"
              value={formData.Ledger_TamilAdd1 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_TamilAdd1: value })}
            />
            <FormInput
              label="Tamil Address 2"
              value={formData.Ledger_TamilAdd2 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_TamilAdd2: value })}
            />
            <FormInput
              label="Tamil Address 3"
              value={formData.Ledger_TamilAdd3 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_TamilAdd3: value })}
            />
            <FormInput
              label="Tamil Address 4"
              value={formData.Ledger_TamilAdd4 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_TamilAdd4: value })}
            />
            <FormInput
              label="Tamil Address 5"
              value={formData.Ledger_TamilAdd5 || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_TamilAdd5: value })}
            />
            <FormInput
              label="Email"
              type="email"
              value={formData.Ledger_EMail || ""}
              onChange={(value) => setFormData({ ...formData, Ledger_EMail: value })}
            />
            <FormInput
              label="Commission %"
              type="number"
              step="0.01"
              value={formData.Ledger_ComPer || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_ComPer: Number(value) })}
            />
            <div className="flex items-center">
              <input
                type="checkbox"
                id="Ledger_Active"
                checked={formData.Ledger_Active || false}
                onChange={(e) => setFormData({ ...formData, Ledger_Active: e.target.checked })}
                className="mr-2"
              />
              <label htmlFor="Ledger_Active" className="text-white">Active</label>
            </div>
            <FormInput
              label="Add Balance"
              type="number"
              value={formData.Ledger_AddBal || 0}
              onChange={(value) => setFormData({ ...formData, Ledger_AddBal: Number(value) })}
            />
            <FormInput
              label="Add/Less"
              type="number"
              step="0.01"
              value={formData.AddLess || 0}
              onChange={(value) => setFormData({ ...formData, AddLess: Number(value) })}
            />
            <div className="flex items-center">
              <input
                type="checkbox"
                id="Ledger_MainBB"
                checked={formData.Ledger_MainBB || false}
                onChange={(e) => setFormData({ ...formData, Ledger_MainBB: e.target.checked })}
                className="mr-2"
              />
              <label htmlFor="Ledger_MainBB" className="text-white">Main BB</label>
            </div>
            <FormInput
              label="Credit Bills"
              type="number"
              value={formData.CrBills || 0}
              onChange={(value) => setFormData({ ...formData, CrBills: Number(value) })}
            />
            <FormInput
              label="Credit Days"
              type="number"
              value={formData.CrDays || 0}
              onChange={(value) => setFormData({ ...formData, CrDays: Number(value) })}
            />
            <FormInput
              label="Credit Amount"
              type="number"
              step="0.01"
              value={formData.CrAmount || 0}
              onChange={(value) => setFormData({ ...formData, CrAmount: Number(value) })}
            />
            <div className="flex items-center">
              <input
                type="checkbox"
                id="AllVehicle"
                checked={formData.AllVehicle || false}
                onChange={(e) => setFormData({ ...formData, AllVehicle: e.target.checked })}
                className="mr-2"
              />
              <label htmlFor="AllVehicle" className="text-white">All Vehicle</label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="UseIndent"
                checked={formData.UseIndent || false}
                onChange={(e) => setFormData({ ...formData, UseIndent: e.target.checked })}
                className="mr-2"
              />
              <label htmlFor="UseIndent" className="text-white">Use Indent</label>
            </div>
            <FormInput
              label="SC %"
              type="number"
              step="0.01"
              value={formData.SCPer || 0}
              onChange={(value) => setFormData({ ...formData, SCPer: Number(value) })}
            />
            <div className="flex items-center">
              <input
                type="checkbox"
                id="AffectDis"
                checked={formData.AffectDis || false}
                onChange={(e) => setFormData({ ...formData, AffectDis: e.target.checked })}
                className="mr-2"
              />
              <label htmlFor="AffectDis" className="text-white">Affect Discount</label>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
            >
              {editingLedger ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
