import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { CreditCard, Check, Zap, Star, AlertCircle, Loader } from 'lucide-react';

interface Subscription {
  id: string;
  plan_type: 'monthly' | 'annual' | 'promo';
  status: 'active' | 'expired' | 'cancelled';
  expiry_date: string;
  price_php: number;
}

interface PaymentModalState {
  isOpen: boolean;
  planType: 'monthly' | 'annual' | 'promo' | null;
  isProcessing: boolean;
}

const PLANS = {
  monthly: {
    name: 'Monthly Plan',
    price: 500,
    duration: '30 days',
    features: [
      'Full network monitoring',
      'DNS threat detection',
      'Connection analytics',
      'Daily reports',
      'Email alerts',
    ],
  },
  annual: {
    name: 'Annual Plan',
    price: 5000,
    duration: '12 months',
    savings: 'Save ₱3,100!',
    features: [
      'Everything in Monthly',
      'Quarterly security reviews',
      'Priority support',
      'Advanced analytics',
      'Custom reports',
    ],
  },
  promo: {
    name: 'Promo Plan',
    price: 100,
    duration: '1 year',
    badge: 'Limited Time',
    features: [
      'Full annual access',
      'All basic features',
      'Manual approval required',
      'Perfect for small networks',
    ],
  },
};

export default function SubscriptionPage() {
  const [currentSubscription, setCurrentSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const [paymentModal, setPaymentModal] = useState<PaymentModalState>({
    isOpen: false,
    planType: null,
    isProcessing: false,
  });

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const session = await supabase.auth.getSession();
        if (!session.data.session?.user) {
          setLoading(false);
          return;
        }

        const { data } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('admin_id', session.data.session.user.id)
          .maybeSingle();

        if (data) {
          setCurrentSubscription(data);
        }
      } catch (error) {
        console.error('Error fetching subscription:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  const isSubscriptionActive = currentSubscription && new Date(currentSubscription.expiry_date) > new Date();

  const handleSimulatePayment = async () => {
    if (!paymentModal.planType) return;

    setPaymentModal((prev) => ({ ...prev, isProcessing: true }));

    const planConfig = PLANS[paymentModal.planType];

    setTimeout(async () => {
      try {
        const session = await supabase.auth.getSession();
        if (!session.data.session?.user) {
          alert('You must be logged in to subscribe');
          setPaymentModal({ isOpen: false, planType: null, isProcessing: false });
          return;
        }

        const now = new Date();
        let expiryDate = new Date();

        if (paymentModal.planType === 'monthly') {
          expiryDate.setDate(expiryDate.getDate() + 30);
        } else {
          expiryDate.setFullYear(expiryDate.getFullYear() + 1);
        }

        const subscriptionData = {
          admin_id: session.data.session.user.id,
          plan_type: paymentModal.planType,
          status: 'active',
          start_date: now.toISOString(),
          expiry_date: expiryDate.toISOString(),
          price_php: planConfig.price,
        };

        if (currentSubscription) {
          const { error } = await supabase
            .from('subscriptions')
            .update(subscriptionData)
            .eq('id', currentSubscription.id);

          if (error) throw error;
        } else {
          const { error } = await supabase
            .from('subscriptions')
            .insert([subscriptionData]);

          if (error) throw error;
        }

        setCurrentSubscription({
          ...subscriptionData,
          id: currentSubscription?.id || '',
        } as Subscription);

        alert(`Payment successful! Your ${planConfig.name} is now active.`);
        setPaymentModal({ isOpen: false, planType: null, isProcessing: false });
      } catch (error) {
        console.error('Error processing payment:', error);
        alert('Payment failed. Please try again.');
        setPaymentModal({ isOpen: false, planType: null, isProcessing: false });
      }
    }, 2000);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Subscription & Payment</h1>
        <p className="text-gray-600">Manage your PWMSE subscription plan</p>
      </div>

      {isSubscriptionActive && (
        <div className="mb-8 bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-green-900 mb-2">Subscription Active</h2>
              <p className="text-green-800 mb-3">
                Your current plan: <span className="font-semibold capitalize">{currentSubscription?.plan_type} Plan</span>
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <p className="text-xs text-green-700 mb-1">Plan Price</p>
                  <p className="text-xl font-bold text-green-900">₱{currentSubscription?.price_php}</p>
                </div>
                <div>
                  <p className="text-xs text-green-700 mb-1">Expiry Date</p>
                  <p className="text-lg font-semibold text-green-900">
                    {currentSubscription && new Date(currentSubscription.expiry_date).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-green-700 mb-1">Days Remaining</p>
                  <p className="text-lg font-semibold text-green-900">
                    {currentSubscription &&
                      Math.ceil((new Date(currentSubscription.expiry_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-green-700 mb-1">Status</p>
                  <p className="text-lg font-semibold text-green-900">Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!isSubscriptionActive && !loading && (
        <div className="mb-8 bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-lg font-semibold text-orange-900 mb-1">No Active Subscription</h2>
              <p className="text-orange-800">Choose a plan below to activate your access to PWMSE monitoring features.</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {(['monthly', 'annual', 'promo'] as const).map((planKey) => {
          const plan = PLANS[planKey];
          const isSelected = currentSubscription?.plan_type === planKey;

          return (
            <div
              key={planKey}
              className={`relative rounded-lg border-2 transition-all ${
                isSelected ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {plan.badge}
                </div>
              )}
              {isSelected && (
                <div className="absolute -top-3 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Check className="w-3 h-3" />
                  Active
                </div>
              )}

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{plan.name}</h3>
                    <p className="text-sm text-gray-600">{plan.duration}</p>
                  </div>
                  {planKey === 'annual' && <Star className="w-6 h-6 text-yellow-500" />}
                  {planKey === 'monthly' && <Zap className="w-6 h-6 text-blue-500" />}
                  {planKey === 'promo' && <CreditCard className="w-6 h-6 text-red-500" />}
                </div>

                <div className="mb-6">
                  <div className="text-4xl font-bold text-gray-900">₱{plan.price}</div>
                  {plan.savings && <p className="text-sm font-semibold text-green-600 mt-2">{plan.savings}</p>}
                </div>

                <button
                  onClick={() =>
                    setPaymentModal({
                      isOpen: true,
                      planType: planKey,
                      isProcessing: false,
                    })
                  }
                  disabled={isSelected}
                  className={`w-full py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                    isSelected
                      ? 'bg-gray-100 text-gray-500 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-5 h-5" />
                      Current Plan
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5" />
                      Subscribe Now
                    </>
                  )}
                </button>

                <div className="border-t border-gray-200 mt-6 pt-6">
                  <p className="text-xs font-semibold text-gray-700 mb-3">INCLUDES:</p>
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex gap-4">
          <AlertCircle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-900 mb-2">Important Disclaimer</h3>
            <p className="text-sm text-yellow-800 leading-relaxed">
              This subscription grants access to the Piso WiFi Monitoring & Security Dashboard only. It does NOT provide internet access or Piso WiFi usage.
              The PWMSE tool is designed for network administrators and security personnel to monitor network security metrics and manage threats.
              All subscription data is encrypted and stored securely in compliance with data protection regulations.
            </p>
          </div>
        </div>
      </div>

      {paymentModal.isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Simulate Payment</h2>

            {paymentModal.planType && (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Plan Selected</p>
                <p className="text-lg font-semibold text-gray-900 capitalize mb-3">
                  {PLANS[paymentModal.planType].name}
                </p>
                <div className="border-t border-gray-200 pt-3">
                  <p className="text-sm text-gray-600 mb-1">Price</p>
                  <p className="text-2xl font-bold text-gray-900">₱{PLANS[paymentModal.planType].price}</p>
                </div>
              </div>
            )}

            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-semibold text-blue-900 mb-2 flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                GCash Payment Method (Simulated)
              </p>
              <p className="text-xs text-blue-800">
                This is a mock payment for demonstration. In production, this would connect to real GCash integration.
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setPaymentModal({ isOpen: false, planType: null, isProcessing: false })}
                disabled={paymentModal.isProcessing}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSimulatePayment}
                disabled={paymentModal.isProcessing}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {paymentModal.isProcessing ? (
                  <>
                    <Loader className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4" />
                    Simulate GCash Payment
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
