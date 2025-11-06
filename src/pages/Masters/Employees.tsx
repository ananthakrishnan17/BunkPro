import React, { useEffect, useState } from "react";
import Modal from "../../components/Modal";
import FormInput from "../../components/FormInput";
import { employeesApi } from "../../api/employeesApi";
import type { Employee } from "../../api/employeesApi";

export default function EmployeesPage() {
  const [list, setList] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [form, setForm] = useState<Employee>({
    Employee_Code: "",
    Employee_MtCode: "",
    Employee_Active: true,
    Employee_Name: "",
    Employee_MtName: "",
    Employee_Date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    Employee_Des: "",
    Employee_Add1: "",
    Employee_Add2: "",
    Employee_Add3: "",
    Employee_Add4: "",
    Employee_Add5: "",
    Employee_Phone: "",
    Employee_Remarks: "",
  });

  const fetch = async () => {
    setLoading(true);
    try {
      const res = await employeesApi.list();
      setList(res?.data ?? res ?? []);
    } catch (e) {
      console.warn("employees fetch failed, using local fallback", e);
      setList((prev) => prev.length ? prev : [
        {
          Employee_SNo: 1,
          Employee_Code: "EMP001",
          Employee_MtCode: "MT001",
          Employee_Active: true,
          Employee_Name: "John Doe",
          Employee_MtName: "John Doe",
          Employee_Date: "2023-01-01",
          Employee_Des: "Manager",
          Employee_Add1: "123 Main St",
          Employee_Add2: "City",
          Employee_Add3: "State",
          Employee_Add4: "Country",
          Employee_Add5: "Zip",
          Employee_Phone: "1234567890",
          Employee_Remarks: "Good employee",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetch(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({
      Employee_Code: "",
      Employee_MtCode: "",
      Employee_Active: true,
      Employee_Name: "",
      Employee_MtName: "",
      Employee_Date: new Date().toISOString().split('T')[0],
      Employee_Des: "",
      Employee_Add1: "",
      Employee_Add2: "",
      Employee_Add3: "",
      Employee_Add4: "",
      Employee_Add5: "",
      Employee_Phone: "",
      Employee_Remarks: "",
    });
    setOpen(true);
  };

  const openEdit = (e: Employee) => {
    setEditing(e);
    setForm({ ...e });
    setOpen(true);
  };

  const save = async () => {
    try {
      if (!form.Employee_Code || !form.Employee_Name) return alert("Employee code and name required");
      if (editing) {
        await employeesApi.update(editing.Employee_SNo!, form);
      } else {
        await employeesApi.create(form);
      }
      setOpen(false);
      fetch();
    } catch (e) {
      console.error(e);
      alert("Save failed (see console)");
    }
  };

  const remove = async (id: any) => {
    if (!confirm("Delete employee?")) return;
    try {
      await employeesApi.remove(id);
      fetch();
    } catch (e) {
      console.error(e);
      alert("Delete failed");
    }
  };

  return (
    <div className="flex flex-col p-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Employee Master</h2>
        <div>
          <button onClick={openCreate} className="px-3 py-2 bg-green-600 rounded">
            New Employee
          </button>
        </div>
      </div>

      <div className="bg-gray-800 rounded border border-gray-700 overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-700">
            <tr>
              <th className="p-2 text-left">SNo</th>
              <th className="p-2 text-left">Code</th>
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Designation</th>
              <th className="p-2 text-left">Phone</th>
              <th className="p-2 text-left">Active</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {list.map((e) => (
              <tr key={e.Employee_SNo} className="border-t border-gray-700">
                <td className="p-2">{e.Employee_SNo}</td>
                <td className="p-2">{e.Employee_Code}</td>
                <td className="p-2">{e.Employee_Name}</td>
                <td className="p-2">{e.Employee_Des}</td>
                <td className="p-2">{e.Employee_Phone}</td>
                <td className="p-2">{e.Employee_Active ? "Yes" : "No"}</td>
                <td className="p-2">
                  <button onClick={() => openEdit(e)} className="text-blue-400 mr-2">Edit</button>
                  <button onClick={() => remove(e.Employee_SNo)} className="text-red-400">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editing ? "Edit Employee" : "New Employee"}
      >
        <div className="space-y-4">
          <FormInput label="Employee Code" value={form.Employee_Code} onChange={(v) => setForm({ ...form, Employee_Code: v })} />
          <FormInput label="Mt Code" value={form.Employee_MtCode} onChange={(v) => setForm({ ...form, Employee_MtCode: v })} />
          <FormInput label="Name" value={form.Employee_Name} onChange={(v) => setForm({ ...form, Employee_Name: v })} />
          <FormInput label="Mt Name" value={form.Employee_MtName} onChange={(v) => setForm({ ...form, Employee_MtName: v })} />
          <FormInput label="Date" type="date" value={form.Employee_Date} onChange={(v) => setForm({ ...form, Employee_Date: v })} />
          <FormInput label="Designation" value={form.Employee_Des} onChange={(v) => setForm({ ...form, Employee_Des: v })} />
          <FormInput label="Address 1" value={form.Employee_Add1} onChange={(v) => setForm({ ...form, Employee_Add1: v })} />
          <FormInput label="Address 2" value={form.Employee_Add2} onChange={(v) => setForm({ ...form, Employee_Add2: v })} />
          <FormInput label="Address 3" value={form.Employee_Add3} onChange={(v) => setForm({ ...form, Employee_Add3: v })} />
          <FormInput label="Address 4" value={form.Employee_Add4} onChange={(v) => setForm({ ...form, Employee_Add4: v })} />
          <FormInput label="Address 5" value={form.Employee_Add5} onChange={(v) => setForm({ ...form, Employee_Add5: v })} />
          <FormInput label="Phone" value={form.Employee_Phone} onChange={(v) => setForm({ ...form, Employee_Phone: v })} />
          <FormInput label="Remarks" value={form.Employee_Remarks} onChange={(v) => setForm({ ...form, Employee_Remarks: v })} />
          <div className="flex items-center">
            <input type="checkbox" checked={form.Employee_Active} onChange={(ev) => setForm({ ...form, Employee_Active: ev.target.checked })} />
            <label className="ml-2">Active</label>
          </div>
          <div className="flex justify-end space-x-2">
            <button onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-600 rounded">Cancel</button>
            <button onClick={save} className="px-4 py-2 bg-blue-600 rounded">Save</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
