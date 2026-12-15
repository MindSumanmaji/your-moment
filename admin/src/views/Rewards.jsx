import { useState, useEffect } from 'react';
import { getAdminConfig, updateAdminSettings } from '../services/api';
import { useToast } from '../context/ToastContext';
import { Loader2, Save } from 'lucide-react';

export default function Rewards() {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [settings, setSettings] = useState({
    welcome_bonus: 0,
    ref_signup_bonus: 0,
    referral_reward: 0,
    daily_bonus: 0,
    milestone_unit_reward: 0,
  });

  useEffect(() => {
    document.title = "Global Rewards | MC Admin";
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      setLoading(true);
      const res = await getAdminConfig();
      if (res.data.status === 'success') {
        const { settings: s } = res.data.data;
        if (s) setSettings(s);
      }
    } catch (err) {
      console.error(err);
      addToast('Failed to load rewards config', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const payload = {};
      for (const key in settings) {
        payload[key] = Number(settings[key]);
      }
      await updateAdminSettings(payload);
      setSettings(payload);
      addToast('Rewards settings saved successfully');
    } catch (err) {
      addToast('Error saving settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-32 flex flex-col items-center justify-center text-white/30">
        <Loader2 className="animate-spin mb-4" size={32} />
        <p className="text-sm font-medium">Loading configurations...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white/90">Global Rewards</h2>
          <p className="text-sm text-white/40 mt-1.5">Manage the platform's Wishbit reward amounts.</p>
        </div>
      </div>

      <section className="p-6 md:p-8 rounded-3xl bg-[#0d0d0d] border border-white/5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h3 className="text-lg font-medium text-white/90">Reward Amounts</h3>
          <button 
            onClick={handleSave}
            disabled={saving}
            className="w-full sm:w-auto flex justify-center items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save Changes
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.keys(settings).map((key) => (
            key !== 'default_template_price' && (
              <div key={key} className="flex flex-col gap-2">
                <label className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                  {key.replace(/_/g, ' ')}
                </label>
                <div className="relative">
                  <input 
                    type="number"
                    value={settings[key]}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-white/30 transition-colors"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-white/30 font-medium">WB</span>
                </div>
              </div>
            )
          ))}
        </div>
      </section>
    </div>
  );
}
