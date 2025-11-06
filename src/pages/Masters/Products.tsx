import React, { useEffect, useState } from "react";
import Modal from "../../components/Modal";
import FormInput from "../../components/FormInput";
import { productsApi } from "../../api/productsApi";
import type { Product } from "../../api/productsApi";


export default function ProductsPage() {
  const [list, setList] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState<Product>({ Product_Name: "", UOM: "Litre", OpeningStock: 0, Price: 0 });

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await productsApi.list();
      // assume res.data or res
      setList(res?.data ?? res ?? []);
    } catch (e) {
      // fallback dev data if API not ready
      console.warn("products fetch failed, using local fallback", e);
      setList((prev) => prev.length ? prev : [
        { Product_Id: 1, Product_Name: "Petrol", UOM: "Litre", OpeningStock: 1000, Price: 100 },
        { Product_Id: 2, Product_Name: "Diesel", UOM: "Litre", OpeningStock: 1200, Price: 90 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ Product_Name: "", UOM: "Litre", OpeningStock: 0, Price: 0 });
    setOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({ ...p });
    setOpen(true);
  };

  const save = async () => {
    try {
      if (!form.Product_Name) return alert("Product name required");
      if (editing) {
        await productsApi.update(editing.Product_Id!, form);
      } else {
        await productsApi.create(form);
      }
      setOpen(false);
      fetch();
    } catch (e) {
      console.error(e);
      alert("Save failed (see console)");
    }
  };

  const remove = async (id: any) => {
    if (!confirm("Delete product?")) return;
    try {
      await productsApi.remove(id);
      fetch();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  };

 return (
  <div className="flex flex-col p-2">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-xl font-semibold">Product Master</h2>
      <div>
        <button onClick={openCreate} className="px-3 py-2 bg-green-600 rounded">
          New Product
        </button>
      </div>
    </div>

    <div className="bg-gray-800 rounded border border-gray-700 overflow-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-700">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">UOM</th>
            <th className="px-4 py-2 text-left">Opening Stock</th>
            <th className="px-4 py-2 text-left">Price</th>
            <th className="px-4 py-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map((p) => (
            <tr key={p.Product_Id} className="border-t border-gray-600">
              <td className="px-4 py-2">{p.Product_Id}</td>
              <td className="px-4 py-2">{p.Product_Name}</td>
              <td className="px-4 py-2">{p.UOM}</td>
              <td className="px-4 py-2">{p.OpeningStock}</td>
              <td className="px-4 py-2">{p.Price}</td>
              <td className="px-4 py-2">
                <button onClick={() => openEdit(p)} className="text-blue-400 mr-2">Edit</button>
                <button onClick={() => remove(p.Product_Id)} className="text-red-400">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title={editing ? "Edit Product" : "New Product"}
    >
      <form onSubmit={(e) => { e.preventDefault(); save(); }} className="space-y-4">
        <FormInput
          label="Product Name"
          value={form.Product_Name}
          onChange={(v) => setForm({ ...form, Product_Name: v })}
        />
        <FormInput
          label="UOM"
          value={form.UOM || ""}
          onChange={(v) => setForm({ ...form, UOM: v })}
        />
        <FormInput
          label="Opening Stock"
          type="number"
          value={form.OpeningStock?.toString() || ""}
          onChange={(v) => setForm({ ...form, OpeningStock: parseFloat(v) || 0 })}
        />
        <FormInput
          label="Price"
          type="number"
          value={form.Price?.toString() || ""}
          onChange={(v) => setForm({ ...form, Price: parseFloat(v) || 0 })}
        />
        <div className="flex justify-end space-x-2">
          <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-600 rounded">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-blue-600 rounded">Save</button>
        </div>
      </form>
    </Modal>
  </div>
);

}
