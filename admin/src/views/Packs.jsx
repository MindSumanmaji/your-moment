import { useState, useEffect } from 'react';
import { getAdminConfig, updateAdminPacks } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Loader2, Save, Plus, Trash2 } from 'lucide-react';

export default function Packs() {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [packs, setPacks] = useState([]);

  useEffect(() => {
    document.title = "Wishbit Packs | MC Admin";
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const res = await getAdminConfig();
      if (res.data.status === 'success') {
        const { packs: p } = res.data.data;
        if (p) setPacks(p);
      }
    } catch (err) {
      console.error(err);
      addToast('Failed to load packs', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = packs.map(p => {
        const pack = {
          ...p, 
          amount: Number(p.amount),
          price: Number(p.price) 
        };
        if (p.discount) pack.discount = Number(p.discount);
        else delete pack.discount;
        return pack;
      });
      await updateAdminPacks(payload);
      setPacks(payload);
      addToast('Packs saved successfully');
    } catch (err) {
      addToast('Error saving packs', 'error');
    } finally {
      setSaving(false);
    }
  };

  const addPack = () => {
    setPacks([{ id: `pack_${Date.now()}`, amount: 0, price: 0, active: true }, ...packs]);
  };

  const removePack = (index) => {
    const newPacks = [...packs];
    newPacks.splice(index, 1);
    setPacks(newPacks);
  };

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center text-white/30">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p className="text-sm font-medium">Loading wishbit packs...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white/90">Wishbit Packs</h2>
          <p className="text-sm text-white/40 mt-1.5">Manage the real-world currency packages for Wishbits.</p>
        </div>
      </div>

      <section className="mt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-lg font-medium text-white/90">Packs Configuration</h3>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button 
              onClick={addPack}
              className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-white/80 rounded-xl text-sm font-medium transition-colors"
            >
              <Plus size={16} /> Add Pack
            </button>
            <button 
              onClick={handleSave}
              disabled={saving}
              className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-4 py-2 bg-amber-500/20 text-amber-500 hover:bg-amber-500/30 rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              Save Packs
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {packs.map((p, idx) => (
            <div key={idx} className="grid grid-cols-2 md:flex md:flex-nowrap md:items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl">
              <div className="col-span-2 md:col-span-1 md:flex-1 md:min-w-[120px]">
                <label className="block text-[10px] font-semibold text-white/40 uppercase mb-1">Pack ID</label>
                <input 
                  type="text"
                  value={p.id}
                  onChange={(e) => {
                    const newP = [...packs];
                    newP[idx].id = e.target.value;
                    setPacks(newP);
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30"
                />
              </div>
              
              <div className="col-span-1 md:w-32">
                <label className="block text-[10px] font-semibold text-white/40 uppercase mb-1">Amount (WB)</label>
                <input 
                  type="number"
                  value={p.amount}
                  onChange={(e) => {
                    const newP = [...packs];
                    newP[idx].amount = e.target.value;
                    setPacks(newP);
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30 text-right"
                />
              </div>

              <div className="col-span-1 md:w-32">
                <label className="block text-[10px] font-semibold text-white/40 uppercase mb-1">Price (₹)</label>
                <input 
                  type="number"
                  value={p.price}
                  onChange={(e) => {
                    const newP = [...packs];
                    newP[idx].price = e.target.value;
                    setPacks(newP);
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30 text-right"
                />
              </div>

              <div className="col-span-1 md:w-24">
                <label className="block text-[10px] font-semibold text-white/40 uppercase mb-1">Discount (%)</label>
                <input 
                  type="number"
                  value={p.discount || ''}
                  onChange={(e) => {
                    const newP = [...packs];
                    newP[idx].discount = e.target.value === '' ? '' : Number(e.target.value);
                    setPacks(newP);
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-white/30 text-right"
                  placeholder="0"
                />
              </div>

              <div className="col-span-2 md:col-span-1 flex items-center justify-between md:justify-end gap-4 pt-2 md:pt-0 md:mt-5 md:ml-auto">
                <label className="flex items-center gap-2 cursor-pointer">
                  <span className="md:hidden text-xs text-white/40 font-medium">Active</span>
                  <input 
                    type="checkbox"
                    checked={p.active !== false}
                    onChange={(e) => {
                      const newP = [...packs];
                      newP[idx].active = e.target.checked;
                      setPacks(newP);
                    }}
                    className="hidden"
                  />
                  <div className={`w-10 h-6 rounded-full p-1 transition-colors ${p.active !== false ? 'bg-green-500/80' : 'bg-white/20'}`}>
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${p.active !== false ? 'translate-x-4' : 'translate-x-0'}`} />
                  </div>
                </label>

                <button 
                  onClick={() => removePack(idx)}
                  className="p-2 text-white/30 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Trash2 size={18} />
                  <span className="md:hidden text-xs font-medium">Remove</span>
                </button>
              </div>
            </div>
          ))}
          {packs.length === 0 && (
            <p className="text-center text-white/30 text-sm py-4">No wishbit packs configured.</p>
          )}
        </div>
      </section>
    </div>
  );
}
