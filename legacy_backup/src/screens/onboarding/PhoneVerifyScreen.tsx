import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const PhoneVerifyScreen: React.FC = () => {
  const { navigateTo, goBack, updateProfile } = useAppState();
  const [phoneNumber, setPhoneNumber] = useState('712 345 678');
  const [otp, setOtp] = useState(['4', '8', '2', '9', '1', '0']);
  const [codeSent, setCodeSent] = useState(false);

  const handleSendCode = () => {
    if (!codeSent) {
      setCodeSent(true);
    } else {
      updateProfile({ phone: `+254 ${phoneNumber}` });
      navigateTo('farm_profile');
    }
  };

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) val = val.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
  };

  return (
    <div className="min-h-full bg-slate-50 flex flex-col justify-between p-6">
      {/* Top Header */}
      <div>
        <div className="flex items-center mb-6 pt-2">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-2xl bg-white border border-slate-200/60 flex items-center justify-center text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
          Your Phone Number
        </h1>
        <p className="text-slate-500 text-sm leading-relaxed mb-8">
          We'll send a 6-digit verification code to keep your account secure.
        </p>

        {/* Form Fields */}
        <div className="space-y-6">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              PHONE NUMBER
            </label>
            <div className="flex gap-3">
              <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-2xl px-3.5 py-3.5 shadow-sm text-slate-700 font-bold text-sm shrink-0">
                <span className="text-base">🇰🇪</span>
                <span>+254</span>
              </div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="712 345 678"
                className="flex-1 bg-white border border-slate-200 rounded-2xl px-4 py-3.5 text-base font-semibold text-slate-900 shadow-sm focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
              />
            </div>
          </div>

          {/* OTP Section */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 text-center">
              VERIFICATION CODE
            </label>
            <div className="flex justify-between gap-2 max-w-xs mx-auto">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-11 h-12 text-center text-lg font-bold text-slate-800 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20"
                />
              ))}
            </div>

            <div className="text-center mt-3">
              <button
                onClick={() => setCodeSent(true)}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                Didn't receive it? Resend code
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Submit */}
      <div className="pt-6 pb-4 space-y-3">
        <button
          onClick={handleSendCode}
          className="w-full bg-[#134e36] text-white py-4 rounded-2xl font-bold text-base shadow-lg shadow-emerald-950/20 hover:bg-[#0f3e2b] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
        >
          <span>{codeSent ? 'Verify & Continue' : 'Send Code'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>

        <p className="text-[11px] text-slate-400 text-center leading-normal px-4">
          By signing up you agree to receive SMS notifications for security purposes.
        </p>
      </div>
    </div>
  );
};
