import React, { useState } from "react";
import { postJob } from "../services/jobService";

export default function PostJob() {
  const [form, setForm] = useState({ title: "", company: "", description: "", location: "", skills: "", experience: "", salary: "", remote: false });
  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form, skills: form.skills.split(",").map(s => s.trim()) };
      const res = await postJob(payload);
      setMsg("Job posted successfully!");
      setForm({ title: "", company: "", description: "", location: "", skills: "", experience: "", salary: "", remote: false });
    } catch (err) {
      console.error(err);
      setMsg("Error posting job");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold text-indigo-700">Post a Job</h2>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <input name="title" value={form.title} onChange={handleChange} required placeholder="Job title" className="w-full p-3 border rounded" />
        <input name="company" value={form.company} onChange={handleChange} placeholder="Company" className="w-full p-3 border rounded" />
        <textarea name="description" value={form.description} onChange={handleChange} required placeholder="Job description" className="w-full p-3 border rounded" rows={6} />
        <div className="flex gap-2">
          <input name="location" value={form.location} onChange={handleChange} placeholder="Location" className="flex-1 p-3 border rounded" />
          <input name="experience" value={form.experience} onChange={handleChange} placeholder="Experience (yrs)" className="w-40 p-3 border rounded" />
          <input name="salary" value={form.salary} onChange={handleChange} placeholder="Salary (LPA)" className="w-40 p-3 border rounded" />
        </div>
        <input name="skills" value={form.skills} onChange={handleChange} placeholder="Skills (comma separated)" className="w-full p-3 border rounded" />
        <label className="flex items-center gap-2">
          <input type="checkbox" name="remote" checked={form.remote} onChange={handleChange} />
          Remote
        </label>

        <div className="flex items-center gap-3">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Publish Job</button>
          <div className="text-sm text-slate-600">{msg}</div>
        </div>
      </form>
    </div>
  );
}

