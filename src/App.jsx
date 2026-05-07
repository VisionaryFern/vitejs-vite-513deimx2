import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Layout, 
  Target, 
  MessageSquare, 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  Copy,
  Globe,
  Users,
  Save
} from 'lucide-react';

const App = () => {
  const [campaignData, setCampaignData] = useState({
    name: "Campaña Día de la Madre 2024",
    status: "En Producción",
    commercial: {
      brands: "IZIPIZI - Sun & Reading",
      offer: "10% OFF en 2da unidad + Estuche de regalo",
      startDate: "2024-05-01",
      endDate: "2024-05-12",
    },
    marketing: {
      hook: "Este año, regálale una nueva forma de ver el mundo.",
      cta: "Descubre el regalo ideal aquí",
    },
    creativity: {
      mood: "Lifestyle luminoso, flores naturales, estética fresca.",
    },
    checklist: [
      { id: 1, category: "Redes", asset: "Post Feed Cuadrado", dim: "1080x1080", done: false },
      { id: 2, category: "Redes", asset: "Stories", dim: "1080x1920", done: false },
      { id: 3, category: "Web", asset: "Banner Desktop", dim: "1920x800", done: false },
      { id: 4, category: "Web", asset: "Banner Mobile", dim: "800x1000", done: false },
      { id: 5, category: "Paid Media", asset: "Anuncio Meta (Feed)", dim: "1080x1080", done: false },
    ]
  });

  const updateField = (section, field, value) => {
    if (section === 'root') {
      setCampaignData(prev => ({ ...prev, [field]: value }));
    } else {
      setCampaignData(prev => ({
        ...prev,
        [section]: { ...prev[section], [field]: value }
      }));
    }
  };

  const toggleCheck = (id) => {
    setCampaignData(prev => ({
      ...prev,
      checklist: prev.checklist.map(item => 
        item.id === id ? { ...item, done: !item.done } : item
      )
    }));
  };

  const addRow = () => {
    const newId = Date.now();
    setCampaignData(prev => ({
      ...prev,
      checklist: [...prev.checklist, { id: newId, category: "NUEVO", asset: "Nuevo Activo", dim: "0x0", done: false }]
    }));
  };

  const deleteRow = (id) => {
    setCampaignData(prev => ({
      ...prev,
      checklist: prev.checklist.filter(i => i.id !== id)
    }));
  };

  const progress = Math.round((campaignData.checklist.filter(i => i.done).length / campaignData.checklist.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto mb-6 flex justify-between items-center">
        <div className="flex items-center gap-2 text-slate-500 font-medium">
          <Users size={18} />
          <span>Panel de Colaboración Marketing x Comercial</span>
        </div>
        <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold border border-green-100">
          <Save size={14} /> <span>Modo Edición Activo</span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden mb-8">
        <div className="p-8 border-b border-slate-100 bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex-1 w-full">
            <input 
              value={campaignData.name}
              onChange={(e) => updateField('root', 'name', e.target.value)}
              className="text-3xl font-black text-slate-900 bg-transparent border-none focus:ring-0 p-0 w-full mb-2"
              placeholder="Nombre de la Campaña..."
            />
            <div className="flex items-center gap-4">
              <select 
                value={campaignData.status}
                onChange={(e) => updateField('root', 'status', e.target.value)}
                className="text-xs font-bold bg-slate-100 border-none rounded-full px-4 py-1.5 cursor-pointer focus:ring-2 focus:ring-blue-500"
              >
                <option value="Idea">💡 Idea</option>
                <option value="En Producción">🎨 En Producción</option>
                <option value="Revisión">👀 Revisión</option>
                <option value="Completada">✅ Lanzada</option>
              </select>
              <div className="text-slate-400 text-sm flex items-center gap-1">
                <Globe size={14} /> <span>Acceso compartido</span>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-end gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest text-right w-full">Progreso de Activos</span>
            <div className="w-48 bg-slate-200 h-3 rounded-full overflow-hidden">
              <div className="bg-blue-600 h-full transition-all duration-700 ease-out" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="text-xl font-black text-blue-600">{progress}%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="p-8 hover:bg-slate-50/50 transition-colors">
            <div className="flex items-center gap-2 mb-6 text-blue-600 font-bold uppercase tracking-widest text-xs">
              <Target size={16} /> <span>Comercial</span>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] text-slate-400 font-black uppercase">Marcas / Productos</label>
                <input value={campaignData.commercial.brands} onChange={(e) => updateField('commercial', 'brands', e.target.value)} className="w-full text-sm mt-1 border-slate-200 rounded-lg focus:ring-blue-500 border-slate-200" />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-black uppercase">La Oferta (Gancho)</label>
                <textarea rows="3" value={campaignData.commercial.offer} onChange={(e) => updateField('commercial', 'offer', e.target.value)} className="w-full text-sm mt-1 border-blue-100 bg-blue-50/30 rounded-lg focus:ring-0 font-bold text-blue-900" />
              </div>
            </div>
          </div>

          <div className="p-8 hover:bg-slate-50/50 transition-colors">
            <div className="flex items-center gap-2 mb-6 text-orange-600 font-bold uppercase tracking-widest text-xs">
              <MessageSquare size={16} /> <span>Marketing</span>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] text-slate-400 font-black uppercase">Frase Principal (Hook)</label>
                <input value={campaignData.marketing.hook} onChange={(e) => updateField('marketing', 'hook', e.target.value)} className="w-full text-sm mt-1 border-slate-200 rounded-lg" />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-black uppercase">Call to Action (CTA)</label>
                <input value={campaignData.marketing.cta} onChange={(e) => updateField('marketing', 'cta', e.target.value)} className="w-full text-sm mt-1 bg-green-50 text-green-700 font-bold border-green-100 rounded-lg" />
              </div>
            </div>
          </div>

          <div className="p-8 hover:bg-slate-50/50 transition-colors">
            <div className="flex items-center gap-2 mb-6 text-purple-600 font-bold uppercase tracking-widest text-xs">
              <ImageIcon size={16} /> <span>Concepto Visual</span>
            </div>
            <textarea rows="6" value={campaignData.creativity.mood} onChange={(e) => updateField('creativity', 'mood', e.target.value)} className="w-full text-sm mt-1 border-slate-200 rounded-lg focus:ring-purple-500" placeholder="Describe la estética..." />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="p-6 bg-slate-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Layout size={20} className="text-blue-400" />
            <span className="font-bold tracking-tight">Checklist de Activos para Diseño</span>
          </div>
          <button onClick={addRow} className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all">
            <Plus size={16} /> Agregar Gráfica
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="px-8 py-4 w-20 text-center">Estado</th>
                <th className="px-8 py-4">Canal</th>
                <th className="px-8 py-4">Pieza</th>
                <th className="px-8 py-4">Medidas</th>
                <th className="px-8 py-4 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {campaignData.checklist.map((item) => (
                <tr key={item.id} className={`group transition-all ${item.done ? 'bg-green-50/30' : 'hover:bg-slate-50'}`}>
                  <td className="px-8 py-5 text-center">
                    <button onClick={() => toggleCheck(item.id)} className={`transition-all ${item.done ? 'text-green-500 scale-125' : 'text-slate-200 hover:text-slate-300'}`}>
                      {item.done ? <CheckCircle2 size={28} /> : <Circle size={28} />}
                    </button>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-[10px] font-black px-3 py-1 rounded-md bg-white border border-slate-200 text-slate-500 uppercase">{item.category}</span>
                  </td>
                  <td className={`px-8 py-5 text-sm font-bold ${item.done ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {item.asset}
                  </td>
                  <td className="px-8 py-5 font-mono text-xs text-slate-400">
                    {item.dim}
                  </td>
                  <td className="px-8 py-5">
                    <button onClick={() => deleteRow(item.id)} className="text-slate-200 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;