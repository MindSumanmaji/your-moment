import { useState, useEffect } from 'react';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import { 
  CreditCard, 
  Loader2,
  Image as ImageIcon,
  X,
  Check,
  Zap,
  ChevronDown
} from 'lucide-react';

export default function Dashboard() {
  const { addToast } = useToast();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [expandedTx, setExpandedTx] = useState(new Set());
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: null, txId: null, userId: null, amount: null });
  const [rejectReason, setRejectReason] = useState("");

  const toggleExpand = (id) => {
    setExpandedTx(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const txRes = await api.get('/admin/transactions');
      if (txRes.data.status === 'success') setTransactions(txRes.data.data);
    } catch (err) {
      console.error("Failed to fetch data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Dashboard | MC Admin";
    fetchData();
  }, []);

  const handleLogout = () => {
    signOut(auth);
  };

  const confirmApprove = async () => {
    const { txId, userId } = modalConfig;
    setModalConfig({ isOpen: false });
    setProcessingId(txId);
    try {
      await api.post(`/admin/transactions/${txId}/approve`, { userId });
      addToast('Transaction approved successfully');
      fetchData();
    } catch (err) {
      addToast("Error approving: " + (err.response?.data?.detail || err.message), 'error');
    } finally {
      setProcessingId(null);
    }
  };

  const confirmReject = async () => {
    const { txId, userId } = modalConfig;
    if (!rejectReason.trim()) return;
    setModalConfig({ isOpen: false });
    setProcessingId(txId);
    try {
      await api.post(`/admin/transactions/${txId}/reject`, { reason: rejectReason, userId });
      addToast('Transaction rejected');
      fetchData();
    } catch (err) {
      addToast("Error rejecting: " + (err.response?.data?.detail || err.message), 'error');
    } finally {
      setProcessingId(null);
      setRejectReason("");
    }
  };

  return (
    <>
      <main className="max-w-5xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-white/90">Pending Approvals</h2>
            <p className="text-sm text-white/40 mt-1.5">Review and process recent wishbit purchases</p>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3">
          {loading && transactions.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-white/30">
              <Loader2 className="animate-spin mb-4" size={32} />
              <p className="text-sm font-medium">Fetching transactions...</p>
            </div>
          ) : transactions.length === 0 ? (
            <div className="py-24 flex flex-col items-center justify-center text-white/30 border border-dashed border-white/10 rounded-3xl bg-white/[0.01]">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <Check className="text-white/20" size={24} />
              </div>
              <p className="text-base font-medium text-white/50">You're all caught up!</p>
              <p className="text-xs mt-1">No pending transactions to review.</p>
            </div>
          ) : (
            transactions.map(tx => (
              <div 
                key={tx.id} 
                className={`group flex flex-col p-5 md:p-6 rounded-3xl bg-[#0d0d0d] border border-white/5 hover:bg-[#121212] hover:border-white/10 transition-all duration-300 shadow-xl shadow-black/20 ${processingId === tx.id ? 'opacity-50 pointer-events-none' : ''}`}
              >
                {/* Top Row: User Info & Actions */}
                <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-5 md:gap-4">
                  {/* User Info */}
                  <div className="flex items-start md:items-center gap-3 md:gap-4">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center text-white/40 shrink-0 border border-white/5 mt-1 md:mt-0">
                      <CreditCard className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 md:gap-3">
                        <p className="text-base md:text-lg font-medium text-white/90 truncate">{tx.userName || 'Unknown User'}</p>
                        <span className="px-2 md:px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500/80 text-[9px] md:text-[10px] font-bold uppercase tracking-widest shrink-0">Pending</span>
                      </div>
                      <div className="text-xs md:text-sm text-white/40 mt-1 flex flex-col md:flex-row md:items-center gap-1 md:gap-2">
                        <span className="truncate">{tx.userEmail || 'No Email'}</span>
                        <span className="w-1 h-1 rounded-full bg-white/20 hidden md:block shrink-0"></span>
                        <span className="truncate">{tx.description || 'Wishbit Purchase'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Amount & Actions */}
                  <div className="flex items-center justify-between md:justify-end gap-4 md:gap-8 pl-[3.25rem] md:pl-0 mt-1 md:mt-0">
                    <div className="text-left md:text-right shrink-0">
                      <p className="text-xl md:text-3xl font-semibold tracking-tight text-white/90">₹{tx.price}</p>
                      <p className="text-[10px] md:text-sm text-fuchsia-400/80 font-medium tracking-wide">{tx.amount} Wishbits</p>
                    </div>
                    
                    <div className="w-[1px] h-12 bg-white/10 hidden md:block"></div>
                    
                    <div className="flex items-center gap-1.5 md:gap-3">
                      {expandedTx.has(tx.id) && (
                        <>
                          <button 
                            onClick={() => setModalConfig({ isOpen: true, type: 'reject', txId: tx.id, userId: tx.userId, amount: tx.amount })}
                            disabled={processingId === tx.id}
                            className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-white/5 text-white/40 hover:bg-red-500/10 hover:text-red-400 transition-all border border-transparent hover:border-red-500/20 disabled:opacity-50"
                            title="Reject Transaction"
                          >
                            <X size={18} className="md:w-5 md:h-5" />
                          </button>
                          <button 
                            onClick={() => setModalConfig({ isOpen: true, type: 'approve', txId: tx.id, userId: tx.userId, amount: tx.amount })}
                            disabled={processingId === tx.id}
                            className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-white/5 text-white/40 hover:bg-green-500/10 hover:text-green-400 transition-all border border-transparent hover:border-green-500/20 disabled:opacity-50"
                            title="Approve & Credit"
                          >
                            {processingId === tx.id ? <Loader2 size={18} className="animate-spin md:w-5 md:h-5" /> : <Check size={18} className="md:w-5 md:h-5" />}
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => toggleExpand(tx.id)}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-white/5 text-white/40 hover:bg-white/10 hover:text-white transition-all ml-1 md:ml-2"
                        title={expandedTx.has(tx.id) ? "Hide Details" : "Show Details"}
                      >
                        <ChevronDown size={18} className={`md:w-5 md:h-5 transition-transform duration-300 ${expandedTx.has(tx.id) ? 'rotate-180' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Detailed Grid */}
                {expandedTx.has(tx.id) && (
                  <div className="mt-5 md:mt-6 pt-5 border-t border-white/5 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 text-sm font-mono">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-white/40 font-sans uppercase tracking-wider text-xs font-bold">Order ID</span>
                      <span className="text-white/80 select-all break-all" title={tx.orderId || tx.id}>{tx.orderId || tx.id}</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-white/40 font-sans uppercase tracking-wider text-xs font-bold">Transaction ID</span>
                      <span className="text-white/90 bg-white/10 px-2.5 py-1 rounded-md font-bold tracking-wider select-all text-sm w-fit">{tx.transactionId || 'N/A'}</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-white/40 font-sans uppercase tracking-wider text-xs font-bold">User ID</span>
                      <span className="text-white/60 break-all select-all" title={tx.userId}>{tx.userId}</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-white/40 font-sans uppercase tracking-wider text-xs font-bold">Pack ID</span>
                      <span className="text-white/60">{tx.metadata?.packId || 'N/A'}</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-white/40 font-sans uppercase tracking-wider text-xs font-bold">Date & Time</span>
                      <span className="text-white/60 font-sans text-sm">{tx.timestamp ? new Date(tx.timestamp).toLocaleString() : 'N/A'}</span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-white/40 font-sans uppercase tracking-wider text-xs font-bold">Payment Proof</span>
                      {tx.screenshotUrl ? (
                        <a 
                          href={tx.screenshotUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="flex items-center gap-2 text-fuchsia-400 hover:text-fuchsia-300 transition-colors bg-fuchsia-500/10 px-3 py-1.5 rounded-lg w-fit font-sans font-medium text-sm"
                        >
                          <ImageIcon size={14} /> View Screenshot
                        </a>
                      ) : (
                        <span className="text-white/20 text-sm">No proof uploaded</span>
                      )}
                    </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </main>

      {/* Confirmation Modal */}
      {modalConfig.isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-6 md:p-8 w-full max-w-md shadow-2xl">
            <h2 className="text-xl font-semibold mb-2 text-white/90">
              {modalConfig.type === 'approve' ? 'Approve Transaction' : 'Reject Transaction'}
            </h2>
            <p className="text-white/50 text-sm mb-6">
              {modalConfig.type === 'approve' 
                ? `Are you sure you want to approve this transaction and credit ${modalConfig.amount || ''} Wishbits to the user's account?` 
                : 'Please provide a reason for rejecting this transaction. This will be visible to the user.'}
            </p>

            {modalConfig.type === 'reject' && (
              <textarea
                autoFocus
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white mb-6 outline-none focus:border-red-500/50 resize-none h-28"
                placeholder="Type your reason here..."
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
              />
            )}

            <div className="flex gap-3 justify-end">
              <button 
                onClick={() => { setModalConfig({ isOpen: false }); setRejectReason(""); }}
                className="px-5 py-2.5 rounded-xl font-medium text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={modalConfig.type === 'approve' ? confirmApprove : confirmReject}
                disabled={modalConfig.type === 'reject' && !rejectReason.trim()}
                className={`px-5 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                  modalConfig.type === 'approve' 
                    ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' 
                    : 'bg-red-500/20 text-red-400 hover:bg-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                {modalConfig.type === 'approve' ? 'Yes, Approve' : 'Reject Transaction'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
