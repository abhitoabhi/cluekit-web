import React, { useState, useEffect, useCallback } from 'react';
import { CreditCard, Zap, ShieldCheck, CheckCircle2, ArrowRight, History, RefreshCw, Sparkles, Plus, Wallet, User, AlertCircle } from 'lucide-react';
import { createPaymentOrder, verifyPaymentOrder, fetchPaymentHistory, fetchUserCredits } from '../lib/api';

const ALLOWED_PACKS = [
  { mins: 10, price: 99, originalPrice: 199, label: 'Trial Pack', tag: '50% OFF' },
  { mins: 30, price: 249, originalPrice: 499, label: 'Starter Pack', tag: '50% OFF' },
  { mins: 60, price: 449, originalPrice: 899, label: 'Pro Pack', popular: true },
  { mins: 150, price: 999, originalPrice: 1999, label: 'Season Pass', tag: 'Best Value' },
];

export default function PaymentsUI({ user, onOpenLogin, userMinutes, setUserMinutes, selectedPreset }) {
  const [selectedMinutes, setSelectedMinutes] = useState(selectedPreset?.minutes || 60);
  const [pendingMockOrder, setPendingMockOrder] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [toast, setToast] = useState({ type: '', message: '' });
  const [orders, setOrders] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const activePack = ALLOWED_PACKS.find((p) => p.mins === selectedMinutes) || ALLOWED_PACKS[2];
  const totalAmount = activePack.price;

  const loadOrdersAndBalance = useCallback(async () => {
    if (!user) return;
    setLoadingHistory(true);
    try {
      const [hist, bal] = await Promise.all([
        fetchPaymentHistory(),
        fetchUserCredits(user.id, user.email),
      ]);
      setOrders(hist);
      if (bal && typeof bal.remaining_minutes === 'number') {
        setUserMinutes(bal.remaining_minutes);
      }
    } finally {
      setLoadingHistory(false);
    }
  }, [user, setUserMinutes]);

  useEffect(() => {
    loadOrdersAndBalance();
  }, [loadOrdersAndBalance]);

  const showToast = (type, message) => {
    setToast({ type, message });
    if (type === 'success') {
      setTimeout(() => setToast({ type: '', message: '' }), 7000);
    }
  };

  const handleStartCheckout = async () => {
    if (!user) {
      onOpenLogin();
      return;
    }

    setIsProcessing(true);
    setToast({ type: '', message: '' });
    try {
      const order = await createPaymentOrder(selectedMinutes);

      // Dev / Test mode when Razorpay keys aren't configured in backend/.env yet
      if (order.is_mock || !order.key_id) {
        setPendingMockOrder(order);
        setIsProcessing(false);
        return;
      }

      if (typeof window.Razorpay !== 'function') {
        throw new Error('Razorpay Checkout SDK failed to load. Please refresh and try again.');
      }

      const rzp = new window.Razorpay({
        key: order.key_id,
        amount: order.amount_paise,
        currency: order.currency,
        name: 'ClueKit AI',
        description: `${order.minutes_requested} Interview Minutes`,
        order_id: order.order_id,
        prefill: { email: user.email, name: user.name },
        theme: { color: '#2563eb' },
        handler: async (response) => {
          try {
            const verified = await verifyPaymentOrder(
              response.razorpay_order_id,
              response.razorpay_payment_id,
              response.razorpay_signature
            );
            setUserMinutes(verified.remaining_minutes);
            showToast('success', verified.message);
            await loadOrdersAndBalance();
          } catch (err) {
            showToast('error', err.message);
          }
        },
        modal: {
          ondismiss: () => {
            showToast('info', 'Checkout cancelled. No charges were made.');
            loadOrdersAndBalance();
          },
        },
      });
      rzp.on('payment.failed', (resp) => {
        showToast('error', `Payment failed: ${resp.error?.description || 'Please try again.'}`);
        loadOrdersAndBalance();
      });
      rzp.open();
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCompleteMockPayment = async () => {
    if (!pendingMockOrder) return;
    setIsProcessing(true);
    try {
      const mockPayId = `pay_mock_${Math.random().toString(36).slice(2, 11)}`;
      const mockSig = `sig_mock_${Math.random().toString(36).slice(2, 13)}`;
      const verified = await verifyPaymentOrder(pendingMockOrder.order_id, mockPayId, mockSig);
      setPendingMockOrder(null);
      setUserMinutes(verified.remaining_minutes);
      showToast('success', verified.message);
      await loadOrdersAndBalance();
    } catch (err) {
      showToast('error', err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Unauthenticated Banner */}
        {!user && (
          <div className="mb-8 p-6 rounded-2xl bg-white border border-blue-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Sign in with Google to Buy Credits</h3>
                <p className="text-xs text-slate-600">
                  Sign in with the same Google account you use in the ClueKit Desktop app so credits sync automatically.
                </p>
              </div>
            </div>

            <button
              onClick={onOpenLogin}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm shrink-0 flex items-center gap-2 transition-all"
            >
              <span>Sign in with Google</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Toast Alert */}
        {toast.message && (
          <div
            className={`mb-6 p-4 rounded-xl border text-sm font-semibold flex items-center justify-between shadow-sm ${
              toast.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : toast.type === 'error'
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-amber-50 border-amber-200 text-amber-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {toast.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 shrink-0" />
              )}
              <span>{toast.message}</span>
            </div>
            <button onClick={() => setToast({ type: '', message: '' })} className="opacity-60 hover:opacity-100">
              ✕
            </button>
          </div>
        )}

        {/* Page Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-200 mb-2">
              <Wallet className="w-3.5 h-3.5" />
              <span>ClueKit Wallet &amp; Credit Billing</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Buy Interview Credits
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Flat rate of <span className="text-slate-900 font-semibold">₹10 / Minute</span>. Credits never expire and sync immediately with your desktop app.
            </p>
          </div>

          <div className="bg-white border border-slate-200 px-4 py-2.5 rounded-xl flex items-center gap-3 shadow-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <div className="text-xs">
              <div className="text-slate-500">Razorpay Verified</div>
              <div className="font-bold text-slate-900">256-bit SSL Secure</div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Wallet Balance Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">
                  {user ? `${user.name}'s Balance` : 'Available Balance'}
                </span>
                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="text-4xl font-black text-slate-900 font-mono">{userMinutes}</span>
                  <span className="text-lg font-bold text-blue-600">Minutes</span>
                  <span className="text-xs text-slate-400 font-mono">({userMinutes * 60}s)</span>
                </div>
                <div className="mt-2 text-xs text-emerald-700 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>
                    {userMinutes <= 0
                      ? '0 credits — purchase a pack below to start interviews'
                      : `Est. Value: ₹${(userMinutes * 10).toLocaleString('en-IN')}.00 INR`}
                  </span>
                </div>
              </div>

              <button
                onClick={handleStartCheckout}
                disabled={isProcessing}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-60"
              >
                <Plus className="w-4 h-4" />
                <span>{user ? `Add ${selectedMinutes} Mins (₹${totalAmount})` : 'Sign in to Top-Up'}</span>
              </button>
            </div>

            {/* Pack Selection */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span>Select Credit Pack</span>
              </h2>
              <p className="text-xs text-slate-500 mb-5">Choose one of our prepaid minute packages</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {ALLOWED_PACKS.map((p) => (
                  <button
                    key={p.mins}
                    onClick={() => setSelectedMinutes(p.mins)}
                    className={`p-4 rounded-xl border text-left transition-all relative ${
                      selectedMinutes === p.mins
                        ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-600/20'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-2 right-2 px-2 py-0.5 rounded-full bg-blue-600 text-white text-[9px] font-bold">
                        POPULAR
                      </span>
                    )}
                    <div className="text-[11px] text-slate-500 font-medium">{p.label}</div>
                    <div className="text-xl font-black text-slate-900 font-mono mt-1">{p.mins} Mins</div>
                    <div className="text-sm font-bold text-emerald-700 mt-0.5">
                      ₹{p.price}{' '}
                      <span className="text-[11px] text-slate-400 line-through font-normal">₹{p.originalPrice}</span>
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={handleStartCheckout}
                disabled={isProcessing}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-60"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  {isProcessing
                    ? 'Creating Order...'
                    : user
                    ? `Pay ₹${totalAmount} via Razorpay`
                    : 'Sign in with Google to Pay'}
                </span>
              </button>
            </div>

            {/* Order History */}
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <History className="w-5 h-5 text-blue-600" />
                  <span>Recent Orders</span>
                </h2>
                <button
                  onClick={loadOrdersAndBalance}
                  className="text-xs font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingHistory ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
              </div>

              {orders.length === 0 ? (
                <p className="text-sm text-slate-500">No credit purchases yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-700">
                    <thead className="bg-slate-50 text-slate-500 uppercase font-mono text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Order ID</th>
                        <th className="py-2.5 px-3">Minutes</th>
                        <th className="py-2.5 px-3">Amount</th>
                        <th className="py-2.5 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono">
                      {orders.map((o, idx) => (
                        <tr key={idx}>
                          <td className="py-2.5 px-3 text-slate-900 font-semibold">{o.order_id}</td>
                          <td className="py-2.5 px-3 text-emerald-700 font-bold">+{o.minutes_requested}m</td>
                          <td className="py-2.5 px-3">₹{o.amount_inr}</td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                o.status === 'VERIFIED'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : o.status === 'FAILED'
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200'
                              }`}
                            >
                              {o.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-3.5">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>Billing Guarantees</span>
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Active Time Only:</strong> Credits drain only while an interview session is running.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Zero Expiry:</strong> Unused minutes stay in your account indefinitely.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Webhook Backup:</strong> Even if your browser closes early, Razorpay webhooks credit your account safely.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Dev/Test Checkout Modal (when Razorpay keys are not yet configured) */}
        {pendingMockOrder && (
          <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <h3 className="text-lg font-bold text-slate-900">Test Checkout (Dev Mode)</h3>
                <button
                  onClick={() => setPendingMockOrder(null)}
                  className="text-slate-400 hover:text-slate-700 font-bold"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs text-slate-600 mb-4">
                Razorpay API keys are not set in <code>backend/.env</code> yet, so you can simulate a successful payment to verify end-to-end credit addition.
              </p>
              <div className="bg-slate-50 rounded-xl p-4 space-y-2 text-xs mb-5 border border-slate-200">
                <div className="flex justify-between">
                  <span className="text-slate-500">Order ID</span>
                  <code className="font-semibold text-slate-900">{pendingMockOrder.order_id}</code>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Credits</span>
                  <strong className="text-slate-900">{pendingMockOrder.minutes_requested} minutes</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount</span>
                  <strong className="text-emerald-700">₹{pendingMockOrder.amount_inr}</strong>
                </div>
              </div>
              <div className="flex gap-2.5 justify-end">
                <button
                  onClick={() => setPendingMockOrder(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCompleteMockPayment}
                  disabled={isProcessing}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm disabled:opacity-60"
                >
                  {isProcessing ? 'Verifying...' : 'Simulate Successful Payment'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
