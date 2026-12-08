import { supabase } from './supabase';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'https://cluekit-backend.onrender.com';

async function getAccessToken() {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token || null;
}

export async function fetchUserCredits(userId = null, email = null) {
  const token = await getAccessToken();
  if (token) {
    try {
      const res = await fetch(`${BACKEND_URL}/api/credits`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        return await res.json();
      }
    } catch (err) {
      console.warn('[Web API] Backend /api/credits unreachable, falling back to Supabase:', err.message);
    }
  }

  // Fallback: direct Supabase profile table query
  try {
    let query = supabase.from('profile').select('credits, id, email');
    if (userId) query = query.eq('id', userId);
    else if (email) query = query.eq('email', email);
    const { data, error } = await query.maybeSingle();
    if (!error && data && data.credits !== undefined && data.credits !== null) {
      const mins = Number(data.credits);
      return { remaining_seconds: Math.round(mins * 60), remaining_minutes: mins };
    }
  } catch (err) {
    console.warn('[Web API] Supabase fallback error:', err);
  }
  return { remaining_seconds: 0, remaining_minutes: 0 };
}

export async function createPaymentOrder(packageMinutes) {
  const token = await getAccessToken();
  if (!token) throw new Error('Please sign in with Google first.');
  const res = await fetch(`${BACKEND_URL}/api/payments/create-order`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ package_minutes: packageMinutes }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || 'Failed to create payment order.');
  return data;
}

export async function verifyPaymentOrder(razorpayOrderId, razorpayPaymentId, razorpaySignature) {
  const token = await getAccessToken();
  if (!token) throw new Error('Session expired. Please sign in again.');
  const res = await fetch(`${BACKEND_URL}/api/payments/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      razorpay_order_id: razorpayOrderId,
      razorpay_payment_id: razorpayPaymentId,
      razorpay_signature: razorpaySignature,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || 'Payment verification failed.');
  return data;
}

export async function fetchPaymentHistory() {
  const token = await getAccessToken();
  if (!token) return [];
  try {
    const res = await fetch(`${BACKEND_URL}/api/payments/history`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.orders || [];
  } catch {
    return [];
  }
}
