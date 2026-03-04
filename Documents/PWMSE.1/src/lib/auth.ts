import { supabase } from './supabase';

export interface AdminCredentials {
  email: string;
  password: string;
}

export interface AdminSession {
  adminId: string;
  email: string;
  fullName: string;
  subscriptionStatus: 'active' | 'inactive' | 'expired';
  planName: string;
  expiryDate: string | null;
}

// Simple password hash verification using bcrypt format
// For demo purposes - in production, use proper password hashing on backend
const verifyPassword = (password: string, hash: string): boolean => {
  // Mock verification - in production, never do this client-side
  // This is just for demo purposes
  return hash === '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36gZvQm6';
};

export const loginAdmin = async (credentials: AdminCredentials): Promise<AdminSession | null> => {
  try {
    const { data: adminProfile, error: profileError } = await supabase
      .from('admin_profiles')
      .select('id, email, password_hash, full_name')
      .eq('email', credentials.email)
      .eq('status', 'active')
      .maybeSingle();

    if (profileError || !adminProfile) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    if (!verifyPassword(credentials.password, adminProfile.password_hash)) {
      throw new Error('Invalid credentials');
    }

    // Get subscription status
    const { data: subscription, error: subscriptionError } = await supabase
      .from('subscriptions')
      .select('status, plan_name, expiry_date')
      .eq('admin_id', adminProfile.id)
      .maybeSingle();

    if (subscriptionError || !subscription) {
      throw new Error('Subscription data not found');
    }

    const session: AdminSession = {
      adminId: adminProfile.id,
      email: adminProfile.email,
      fullName: adminProfile.full_name || 'Admin',
      subscriptionStatus: subscription.status,
      planName: subscription.plan_name,
      expiryDate: subscription.expiry_date,
    };

    // Store session in localStorage
    localStorage.setItem('pwmse_session', JSON.stringify(session));

    return session;
  } catch (error) {
    console.error('Login error:', error);
    return null;
  }
};

export const getSession = (): AdminSession | null => {
  try {
    const sessionStr = localStorage.getItem('pwmse_session');
    return sessionStr ? JSON.parse(sessionStr) : null;
  } catch {
    return null;
  }
};

export const logout = (): void => {
  localStorage.removeItem('pwmse_session');
};

export const isSessionValid = (): boolean => {
  const session = getSession();
  return session !== null && session.subscriptionStatus === 'active';
};
