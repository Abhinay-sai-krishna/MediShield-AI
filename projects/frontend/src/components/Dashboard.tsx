import React, { useState, useEffect } from 'react';
import { useWallet } from '@txnlab/use-wallet-react';
import algosdk from 'algosdk';

export const Dashboard = () => {
    const { activeAccount } = useWallet();
    const [auditLogs, setAuditLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [inputType, setInputType] = useState<'json' | 'report'>('json');

    // Simulate reading Risk Log from Algorand Blockchain using Box storage
    useEffect(() => {
        const fetchBoxLogs = async () => {
            setLoading(true);
            try {
                // Mock data that would normally come from decoding Box values for Risk Registry
                const mockLogs = [
                    {
                        claimHash: "CLM-999-XYZ",
                        hospital: "HOSP123...",
                        riskScore: 80,
                        status: "Quarantine",
                        timestamp: "2026-03-02 10:00:00",
                        reputation: 90
                    }
                ];
                setAuditLogs(mockLogs);
            } catch (error) {
                console.error("Failed to read box state:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchBoxLogs();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans relative overflow-hidden py-10 px-4 sm:px-6 lg:px-8">
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="relative max-w-[1400px] mx-auto z-10">
                <header className="flex items-center justify-between mb-12 border-b border-gray-200 pb-6">
                    <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 drop-shadow-[0_0_15px_rgba(37,99,235,0.2)]">
                            [MediShield]
                        </span>
                        <span className="font-light text-gray-500 text-3xl">AI Dashboard</span>
                    </h1>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2 text-xs font-mono font-medium text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            LocalNet Online
                        </span>
                    </div>
                </header>

                {!activeAccount ? (
                    <div className="bg-white/80 backdrop-blur-md border border-gray-200 p-12 rounded-3xl text-center shadow-xl max-w-2xl mx-auto mt-24">
                        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-blue-200 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
                            <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-3 text-gray-900">Wallet Connection Required</h2>
                        <p className="text-gray-600 mb-8 leading-relaxed max-w-md mx-auto">Access Insurer controls and view live on-chain verification data by linking your Algorand wallet.</p>
                        <div className="inline-block px-4 py-2 bg-gray-100 border border-gray-200 rounded-full text-xs text-gray-600 font-mono">
                            Use the Connect button in the top right
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-12">
                            <div className="bg-white/80 backdrop-blur-2xl border border-gray-200 rounded-3xl p-8 shadow-xl relative overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/50 via-transparent to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center gap-3">
                                        <div className="p-2 bg-indigo-50 text-indigo-500 rounded-lg ring-1 ring-indigo-200">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                        </div>
                                        Agentic Verification Engine
                                    </h2>
                                    <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
                                        <button
                                            onClick={() => setInputType('json')}
                                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${inputType === 'json' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                                            Structured JSON
                                        </button>
                                        <button
                                            onClick={() => setInputType('report')}
                                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${inputType === 'report' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                                            Medical Report (Live Extraction)
                                        </button>
                                    </div>
                                </div>

                                <div className="flex flex-col xl:flex-row gap-8 items-stretch">
                                    <div className="flex-1 relative group/textarea">
                                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-200 to-purple-200 rounded-2xl blur opacity-0 group-hover/textarea:opacity-100 transition duration-500"></div>
                                        <textarea
                                            key={inputType}
                                            className="relative w-full h-full min-h-[160px] bg-gray-50 border border-gray-200 focus:border-indigo-400/40 rounded-2xl p-6 font-mono text-sm text-gray-800 leading-relaxed resize-none shadow-inner transition-all outline-none scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent"
                                            id="claimInput"
                                            placeholder={inputType === 'report' ? "Example: Case for Patient PAT-9921 at MAX-001. Diagnosed with I21.9. Package: Full Cover. Stay: 10 days. Billed: 1,85,000 INR. Consumables: 45,000." : ""}
                                            defaultValue={inputType === 'json' ? JSON.stringify({
                                                claim_id: "CLM-IND-" + Math.floor(Math.random() * 1000000),
                                                hospital_id: "HOSP-MAX-001",
                                                patient_id: "PAT-9921",
                                                icd10_diagnosis_code: "I21.9",
                                                procedure_category: "Cardiac Surgery",
                                                package_type: "Full Cover",
                                                billed_amount: 185000,
                                                length_of_stay_days: 10,
                                                room_category: "Private",
                                                consumables_cost: 45000,
                                                medicines_cost: 25000,
                                                region: "tier-1"
                                            }, null, 2) : "Patient PAT-9921 was admitted to MAX Hospital for urgent treatment of Acute Myocardial Infarction (ICD-10 I21.9). The Cardiac Surgery package was applied. Length of stay was 10 days in a Private room. Total billing: 1,85,000 INR. Consumables: 45,000 INR."}
                                        />
                                    </div>

                                    <div className="flex flex-col justify-center xl:min-w-[320px]">
                                        <button
                                            className="relative w-full px-8 py-6 bg-gradient-to-r from-[#6366f1] to-[#a855f7] hover:from-[#4f46e5] hover:to-[#9333ea] text-white font-bold rounded-2xl shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:shadow-[0_0_40px_rgba(168,85,247,0.5)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group/btn overflow-hidden border border-white/10"
                                            disabled={loading}
                                            onClick={async () => {
                                                setLoading(true);
                                                try {
                                                    const rawInput = (document.getElementById('claimInput') as HTMLTextAreaElement).value;
                                                    let result;
                                                    let usedPayload;

                                                    if (inputType === 'json') {
                                                        usedPayload = JSON.parse(rawInput);
                                                        const response = await fetch('http://localhost:8001/verify', {
                                                            method: 'POST',
                                                            headers: { 'Content-Type': 'application/json' },
                                                            body: JSON.stringify(usedPayload)
                                                        });
                                                        result = await response.json();
                                                    } else {
                                                        const response = await fetch('http://localhost:8001/extract-and-verify', {
                                                            method: 'POST',
                                                            headers: { 'Content-Type': 'application/json' },
                                                            body: JSON.stringify({ report_text: rawInput })
                                                        });
                                                        const data = await response.json();
                                                        usedPayload = data.extracted_data;
                                                        result = data.verification_result;
                                                    }

                                                    if (result.tx_id) {
                                                        setAuditLogs(prev => [{
                                                            claimHash: result.claim_id,
                                                            hospital: (usedPayload.hospital_address || "Unknown").substring(0, 10) + "...",
                                                            riskScore: result.aggregate_risk_score,
                                                            reasons: result.reasons || [],
                                                            txId: result.tx_id,
                                                            status: result.aggregate_risk_score > 75 ? "Quarantine" : "Active",
                                                            reputation: result.aggregate_risk_score > 75 ? 90 : 100,
                                                            timestamp: new Date().toLocaleTimeString()
                                                        }, ...prev]);
                                                    }
                                                } catch (e) {
                                                    console.error("Agent verification error:", e);
                                                    alert("Failed to run agent verification. Check browser console and backend logs.");
                                                } finally {
                                                    setLoading(false);
                                                }
                                            }}
                                        >
                                            {loading ? "Processing..." : (inputType === 'report' ? 'Extract & Verify' : 'Run AI Analysis')}
                                        </button>
                                        <div className="mt-6 flex items-start gap-3 bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-gray-700">
                                            {inputType === 'report' ? "Llama-3 will extract India-specific ICD-10 and Package codes from your report and route them to risk agents." : "Claims are analyzed by Indian Health Insurance auditors with on-chain reputation enforcement."}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <div className="bg-white/80 backdrop-blur-2xl border border-gray-200 rounded-3xl p-8 shadow-xl h-full">
                                <h2 className="text-xl font-bold mb-8">Global State Verification</h2>
                                <div className="overflow-x-auto rounded-xl border border-gray-200">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-gray-50 text-xs uppercase font-semibold text-gray-500">
                                                <th className="py-4 px-6">Hospital</th>
                                                <th className="py-4 px-6 text-center">Reputation</th>
                                                <th className="py-4 px-6">Status</th>
                                                <th className="py-4 px-6 text-right">Time</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {auditLogs.map((log, i) => (
                                                <tr key={i} className="border-t border-gray-100 hover:bg-gray-50">
                                                    <td className="py-5 px-6 font-mono text-sm">{log.hospital}</td>
                                                    <td className="py-5 px-6 text-center">
                                                        <span className={`px-3 py-1 rounded-full font-bold ${log.reputation < 100 ? 'text-red-600 bg-red-50' : 'text-emerald-600 bg-emerald-50'}`}>{log.reputation}</span>
                                                    </td>
                                                    <td className="py-5 px-6 text-xs font-bold uppercase">{log.status}</td>
                                                    <td className="py-5 px-6 text-right font-mono text-xs">{log.timestamp}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5">
                            <div className="bg-white/80 backdrop-blur-2xl border border-gray-200 rounded-3xl p-8 shadow-xl h-[600px] overflow-y-auto">
                                <h2 className="text-xl font-bold mb-8">Insurer Terminal</h2>
                                {auditLogs.map((log, i) => (
                                    <div key={i} className="mb-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm relative">
                                        <div className={`absolute top-4 right-4 w-3 h-3 rounded-full ${log.riskScore > 75 ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
                                        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Claim Hash</p>
                                        <p className="font-mono text-sm mb-4">{log.claimHash}</p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-xs font-bold text-gray-500">AI RISK SCORE</span>
                                            <span className={`text-4xl font-black ${log.riskScore > 75 ? 'text-red-500' : 'text-emerald-500'}`}>{log.riskScore}</span>
                                        </div>
                                        {log.reasons && log.reasons.length > 0 && (
                                            <div className="mt-4 p-3 bg-red-50 rounded-lg text-xs text-red-700">
                                                {log.reasons.map((r: string, idx: number) => <div key={idx}>• {r}</div>)}
                                            </div>
                                        )}
                                        <div className="mt-4 pt-4 border-t border-gray-50">
                                            <a href={`https://lora.algokit.io/localnet/transaction/${log.txId}`} target="_blank" className="text-[10px] font-mono text-blue-500 underline">Trace On-Chain</a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
