import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import Modal from "../../components/Modal";
import FormInput from "../../components/FormInput";
import { customersApi } from "../../api/customersApi";
import type { Customer } from "../../api/customersApi";


export default function CustomersPage() {
  const [list, setList] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Customer | null>(null);
  const [form, setForm] = useState<Customer>({ Name: "", Phone: "", Address: "" });

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await customersApi.list();
      setList(res?.data ?? res ?? []);
    } catch (e) {
      console.warn("customers fetch failed, using fallback", e);
      setList((prev) => prev.length ? prev : [
        { Customer_Id: 1, Name: "Walk-in Customer", Phone: "", Address: "" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ Name: "", Phone: "", Address: "" });
    setOpen(true);
  };

  const openEdit = (c: Customer) => {
    setEditing(c);
    setForm({ ...c });
    setOpen(true);
  };

  const save = async () => {
    try {
      if (!form.Name) return alert("Customer name required");
      if (editing) {
        await customersApi.update(editing.Customer_Id!, form);
      } else {
        await customersApi.create(form);
      }
      setOpen(false);
      fetch();
    } catch (e) {
      console.error(e);
      alert("Save failed");
    }
  };

  const remove = async (id: any) => {
    if (!confirm("Delete customer?")) return;
    try {
      await customersApi.remove(id);
      fetch();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  };

  return (
    <Layout>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Customer Master</h2>
        <div>
          <button onClick={openCreate} className="px-3 py-2 bg-green-600 rounded">New Customer</button>
        </div>
      </div>

      <div className="bg-gray-800 rounded border border-gray-700 overflow-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-900">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Address</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-4 text-center">Loading...</td></tr>
            ) : list.length === 0 ? (
              <tr><td colSpan={4} className="p-4 text-center">No customers</td></tr>
            ) : list.map((c) => (
              <tr key={c.Customer_Id} className="border-t border-gray-700">
                <td className="p-3">{c.Name}</td>
                <td className="p-3">{c.Phone}</td>
                <td className="p-3">{c.Address}</td>
                <td className="p-3 text-center">
                  <button onClick={() => openEdit(c)} className="mr-2 px-2 py-1 bg-gray-700 rounded">Edit</button>
                  <button onClick={() => remove(c.Customer_Id)} className="px-2 py-1 bg-red-600 rounded">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? "Edit Customer" : "New Customer"}>
        <div className="space-y-3">
          <FormInput label="Name" value={form.Name || ""} onChange={(v) => setForm(s => ({ ...s, Name: v }))} />
          <FormInput label="Phone" value={form.Phone || ""} onChange={(v) => setForm(s => ({ ...s, Phone: v }))} />
          <FormInput label="Address" value={form.Address || ""} onChange={(v) => setForm(s => ({ ...s, Address: v }))} />
          <div className="flex justify-end gap-2 mt-2">
            <button onClick={() => setOpen(false)} className="px-3 py-2 bg-gray-700 rounded">Cancel</button>
            <button onClick={save} className="px-3 py-2 bg-green-600 rounded">Save</button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
}
