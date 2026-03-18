import React, { useState } from 'react';
import { useWallet } from '@txnlab/use-wallet-react';
import ConnectWallet from './components/ConnectWallet';
import { Dashboard } from './components/Dashboard';
import { EnterpriseDashboard } from './components/EnterpriseDashboard';
import { CustomerPortal } from './components/CustomerPortal';

type View = 'LANDING' | 'CUSTOMER' | 'ENTERPRISE_SELECT' | 'ENTERPRISE_REQUEST' | 'ENTERPRISE_DASHBOARD';

const Home: React.FC = () => {
  const [view, setView] = useState<View>('LANDING');
  const [openWalletModal, setOpenWalletModal] = useState(false);
  const { activeAddress } = useWallet();

  return (
    <div className="min-h-screen bg-slate-50 relative font-sans text-slate-900 overflow-x-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-100 rounded-full blur-[120px] opacity-60"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-emerald-100 rounded-full blur-[100px] opacity-50"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setView('LANDING')}
        >
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight text-slate-800">MediShield <span className="text-blue-600">AI</span></span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setOpenWalletModal(true)}
            className="px-6 py-2.5 bg-white border border-slate-200 rounded-full text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm"
          >
            {activeAddress ? `${activeAddress.substring(0, 6)}...${activeAddress.substring(activeAddress.length - 4)}` : 'Connect Wallet'}
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
        {view === 'LANDING' && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] mb-6">
              Secure Healthcare Claims <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">Optimized by AI</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mb-12 font-medium leading-relaxed">
              The industry standard for Indian health insurance verification.
              Autonomous risk scoring, policy validation, and on-chain audit trails in seconds.
            </p>

            <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
              {/* Customer Card */}
              <div
                onClick={() => setView('CUSTOMER')}
                className="group p-8 bg-white rounded-[32px] border border-slate-200 shadow-xl shadow-slate-200/50 hover:border-blue-400 hover:shadow-2xl hover:shadow-blue-200/30 transition-all cursor-pointer text-left"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Policy Holder</h3>
                <p className="text-slate-500 font-medium">Instantly submit medical claims for AI verification and coverage analysis.</p>
                <div className="mt-6 flex items-center gap-2 text-blue-600 font-bold text-sm">
                  Submit Claim
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </div>
              </div>

              {/* Enterprise Card */}
              <div
                onClick={() => setView('ENTERPRISE_SELECT')}
                className="group p-8 bg-slate-900 rounded-[32px] shadow-2xl shadow-slate-900/20 hover:scale-[1.02] transition-all cursor-pointer text-left overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
                <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-blue-400 mb-6 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-7h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Hospital / Insurer</h3>
                <p className="text-slate-400 font-medium">Scalable B2B infrastructure for high-volume claim auditing and policy management.</p>
                <div className="mt-6 flex items-center gap-2 text-blue-400 font-bold text-sm">
                  Enter Platform
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'CUSTOMER' && <CustomerPortal back={() => setView('LANDING')} />}

        {view === 'ENTERPRISE_SELECT' && (
          <div className="py-20 flex flex-col items-center">
            <button
              onClick={() => setView('LANDING')}
              className="mb-8 flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold text-sm transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              Back to Home
            </button>
            <h2 className="text-4xl font-black text-slate-900 mb-12">Enterprise Solutions</h2>
            <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
              <div
                onClick={() => setView('ENTERPRISE_REQUEST')}
                className="p-8 bg-white border border-slate-200 rounded-3xl hover:border-blue-500 transition-all cursor-pointer shadow-sm"
              >
                <h4 className="text-xl font-bold mb-3">Requesting Service</h4>
                <p className="text-slate-500 mb-6">Integrate MediShield AI APIs into your existing hospital or insurance workflow.</p>
                <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">Explore API</span>
              </div>
              <div
                onClick={() => setView('ENTERPRISE_DASHBOARD')}
                className="p-8 bg-white border border-slate-200 rounded-3xl hover:border-emerald-500 transition-all cursor-pointer shadow-sm"
              >
                <h4 className="text-xl font-bold mb-3">Use Existing Service</h4>
                <p className="text-slate-500 mb-6">Access your policy management portal to define rules, ICD mappings, and holders.</p>
                <span className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold uppercase tracking-wider">Access Dashboard</span>
              </div>
            </div>
          </div>
        )}

        {view === 'ENTERPRISE_REQUEST' && (
          <div className="py-20 max-w-4xl mx-auto">
            <button onClick={() => setView('ENTERPRISE_SELECT')} className="mb-8 text-sm font-bold text-slate-500 hover:text-slate-800 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
              Back
            </button>
            <div className="bg-slate-900 rounded-[32px] p-10 text-white shadow-2xl">
              <h2 className="text-3xl font-black mb-6">API Integration (SaaS)</h2>
              <p className="text-slate-400 mb-10 text-lg">Connect your hospital HIS or insurer CRM to our headless verification engine.</p>

              <div className="space-y-8">
                <div>
                  <h4 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">Request Endpoint</h4>
                  <div className="bg-slate-800 p-4 rounded-xl font-mono text-sm border border-slate-700">
                    POST https://api.medishield.ai/v1/verify-claim
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">Example Request</h4>
                  <div className="bg-slate-800 p-6 rounded-2xl font-mono text-xs text-blue-200 border border-slate-700 overflow-x-auto">
                    <pre>{`{
  "policy_code": "POL-PLATINUM",
  "policy_holder_code": "PH-1001",
  "hospital_id": "MAX-BLR-01",
  "icd10_diagnosis_code": "I21.9",
  "procedure_category": "Cardiac Surgery",
  "billed_amount": 185000,
  "region": "tier-1"
}`}</pre>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-4">Example Response</h4>
                  <div className="bg-slate-800 p-6 rounded-2xl font-mono text-xs text-emerald-200 border border-slate-700 overflow-x-auto">
                    <pre>{`{
  "status": "Approved",
  "risk_score": 12,
  "coverage_amount": 185000,
  "transaction_id": "tx_abc123ez99",
  "processing_time_ms": 142
}`}</pre>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-slate-800 grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-black">$499</div>
                  <div className="text-xs text-slate-500 uppercase font-bold mt-1">Basic (1k/mo)</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black">$1,299</div>
                  <div className="text-xs text-slate-500 uppercase font-bold mt-1">Pro (5k/mo)</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black">Custom</div>
                  <div className="text-xs text-slate-500 uppercase font-bold mt-1">Enterprise</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'ENTERPRISE_DASHBOARD' && <EnterpriseDashboard back={() => setView('ENTERPRISE_SELECT')} />}
      </main>

      <ConnectWallet openModal={openWalletModal} closeModal={() => setOpenWalletModal(false)} />
    </div>
  );
};

export default Home;
