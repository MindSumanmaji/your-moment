import { useState, useEffect } from 'react';
import { getAdminConfig, updateAdminTemplates } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Loader2, Save } from 'lucide-react';

export default function Templates() {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [templates, setTemplates] = useState([]);

  useEffect(() => {
    document.title = "Template Pricing | MC Admin";
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const res = await getAdminConfig();
      if (res.data.status === 'success') {
        const { templates: t } = res.data.data;
        if (t) setTemplates(t);
      }
    } catch (err) {
      console.error(err);
      addToast('Failed to load templates', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = templates.map(t => ({ ...t, price: Number(t.price) }));
      await updateAdminTemplates(payload);
      setTemplates(payload);
      addToast('Template pricing saved successfully');
    } catch (err) {
      addToast('Error saving templates', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center text-white/30">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p className="text-sm font-medium">Loading templates...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white/90">Template Pricing</h2>
          <p className="text-sm text-white/40 mt-1.5">Manage the Wishbit cost for each digital gift template.</p>
        </div>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-[#0d0d0d] border border-white/5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-lg font-medium text-white/90">Pricing Configuration</h3>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="w-full sm:w-auto flex justify-center items-center gap-2 px-4 py-2 bg-fuchsia-500/20 text-fuchsia-400 hover:bg-fuchsia-500/30 rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save Templates
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((t, idx) => (
            <div key={t.id} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl">
              <div className="min-w-0 flex-1 mr-4">
                <p className="text-sm font-medium text-white/90 break-words">{t.id}</p>
              </div>
              <div className="relative w-32 shrink-0">
                <input 
                  type="number"
                  value={t.price}
                  onChange={(e) => {
                    const newT = [...templates];
                    newT[idx].price = e.target.value;
                    setTemplates(newT);
                  }}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-right text-white outline-none focus:border-fuchsia-500/50"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-white/30">WB</span>
              </div>
            </div>
          ))}
          {templates.length === 0 && (
            <p className="text-center text-white/30 text-sm py-4 col-span-full">No templates found.</p>
          )}
        </div>
      </section>
    </div>
  );
}
