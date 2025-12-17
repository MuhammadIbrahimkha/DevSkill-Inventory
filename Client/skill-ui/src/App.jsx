import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Plus, Code } from 'lucide-react';

const API_URL = "https://localhost:7104/api/skills"; // Check your .NET port!

export default function App() {
  const [skills, setSkills] = useState([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [level, setLevel] = useState(50);

  useEffect(() => { fetchSkills(); }, []);

  const fetchSkills = async () => {
    const res = await axios.get(API_URL);
    setSkills(res.data);
  };

  const addSkill = async (e) => {
    e.preventDefault();
    await axios.post(API_URL, { name, category, proficiency: parseInt(level) });
    setName('');
    fetchSkills();
  };

  const deleteSkill = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchSkills();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="flex items-center justify-between mb-12">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            DevSkill Inventory
          </h1>
          <Code className="text-emerald-400" size={32} />
        </header>

        {/* Form */}
        <form onSubmit={addSkill} className="bg-slate-800 p-6 rounded-xl shadow-xl mb-10 flex flex-wrap gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm mb-2 text-slate-400">Skill Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-slate-700 p-2 rounded border border-slate-600 focus:outline-none focus:border-blue-500" placeholder="e.g. React" required />
          </div>
          <div>
            <label className="block text-sm mb-2 text-slate-400">Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="bg-slate-700 p-2 rounded border border-slate-600">
              <option>Frontend</option>
              <option>Backend</option>
              <option>Database</option>
            </select>
          </div>
          <button type="submit" className="bg-emerald-500 hover:bg-emerald-600 px-6 py-2 rounded font-bold transition-all flex items-center gap-2">
            <Plus size={20} /> Add
          </button>
        </form>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map(skill => (
            <div key={skill.id} className="bg-slate-800 p-5 rounded-lg border border-slate-700 hover:border-blue-500 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{skill.name}</h3>
                  <span className="text-xs text-blue-400 uppercase tracking-widest">{skill.category}</span>
                </div>
                <button onClick={() => deleteSkill(skill.id)} className="text-slate-500 hover:text-red-500 transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full transition-all duration-1000" style={{ width: `${skill.proficiency}%` }}></div>
              </div>
              <span className="text-xs text-slate-500 mt-2 block">{skill.proficiency}% Mastery</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}