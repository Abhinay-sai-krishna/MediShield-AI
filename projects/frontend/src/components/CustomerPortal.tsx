import React, { useState, useEffect } from 'react';

interface Props {
    back: () => void;
}

export const CustomerPortal: React.FC<Props> = ({ back }) => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [retryCount, setRetryCount] = useState(0);
    const [pipelineStatus, setPipelineStatus] = useState<string>("");
    const [policies, setPolicies] = useState<any[]>([]);
    const [holders, setHolders] = useState<any[]>([]);
    const [billImage, setBillImage] = useState<string | null>(null);
    const [billPreview, setBillPreview] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        policy_code: "",
        policy_holder_code: "",
        hospital_id: "HOSP-MAX-001",
        icd10_diagnosis_code: "I21.9",
        procedure_category: "Cardiac Surgery",
        package_type: "Full Cover",
        billed_amount: 185000,
        length_of_stay_days: 10,
        room_category: "Private",
        consumables_cost: 45000,
        medicines_cost: 25000,
        region: "tier-1"
    });

    useEffect(() => {
        const loadRegistry = async () => {
            try {
                const pRes = await fetch("http://localhost:8001/enterprise/policies");
                const hRes = await fetch("http://localhost:8001/enterprise/holders");
                const ps = await pRes.json();
                const hs = await hRes.json();

                const policyList = Object.values(ps);
                const holderList = Object.values(hs);

                setPolicies(policyList);
                setHolders(holderList);

                if (policyList.length > 0 && holderList.length > 0) {
                    setFormData(prev => ({
                        ...prev,
                        policy_code: (policyList[0] as any).code || Object.keys(ps)[0],
                        policy_holder_code: (holderList[0] as any).code || Object.keys(hs)[0]
                    }));
                }
            } catch (e) {
                console.error("Registry fetch failed:", e);
            }
        };
        loadRegistry();
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const b64 = reader.result as string;
                setBillImage(b64);
                setBillPreview(b64);
            };
            reader.readAsDataURL(file);
        }
    };

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const handleSubmit = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        setLoading(true);
        setResult(null);
        setRetryCount(0);

        let currentRetry = 0;

        const processSubmission = async () => {
            setPipelineStatus(currentRetry > 0 ? `Visual AI Retry #${currentRetry}...` : "Scanning Bill for AI Artifacts...");
            await sleep(1500);

            try {
                const response = await fetch("http://localhost:8001/customer/submit", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        ...formData,
                        bill_image: billImage
                    })
                });
                if (!response.ok) {
                    const errorData = await response.json();
                    setPipelineStatus(`${errorData.detail || "Access Denied"}`);
                    return;
                }

                const data = await response.json();

                // Retry logic: If risk score > 45, simulate AI refinement retry
                if (data.risk_score > 45 && currentRetry < 2) {
                    currentRetry++;
                    setRetryCount(currentRetry);
                    await processSubmission();
                } else {
                    setResult(data);
                    setPipelineStatus(data.status === 'Approved' ? "Verification Complete: Approved" : "Verification Complete: Escalated");
                }
            } catch (error) {
                if (currentRetry < 2) {
                    currentRetry++;
                    setRetryCount(currentRetry);
                    await processSubmission();
                } else {
                    setPipelineStatus("Pipeline Failure: Network Error");
                }
            }
        };

        await processSubmission();
        setLoading(false);
    };

    return (
        <div className="py-12 max-w-5xl mx-auto">
            <button onClick={back} className="mb-8 flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Landing Page
            </button>

            <div className="flex flex-col lg:flex-row gap-12">
                {/* Form Side */}
                <div className="flex-1 bg-white p-10 rounded-[40px] border border-slate-200 shadow-2xl shadow-slate-200/50">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path></svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-800">Claim Submission</h2>
                            <p className="text-slate-500 font-bold text-sm tracking-tight uppercase tracking-wider">Customer Portal</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Registered Policy</label>
                                <select
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                                    value={formData.policy_code}
                                    onChange={e => setFormData({ ...formData, policy_code: e.target.value })}
                                >
                                    {policies.map((p: any) => (
                                        <option key={p.code} value={p.code}>{p.code} - {p.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Policy Holder ID</label>
                                <select
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all appearance-none cursor-pointer"
                                    value={formData.policy_holder_code}
                                    onChange={e => setFormData({ ...formData, policy_holder_code: e.target.value })}
                                >
                                    {holders.map((h: any) => (
                                        <option key={h.code} value={h.code}>{h.code} - {h.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Diagnosis (ICD-10)</label>
                                <input
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.icd10_diagnosis_code}
                                    onChange={e => setFormData({ ...formData, icd10_diagnosis_code: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Procedure Category</label>
                                <input
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.procedure_category}
                                    onChange={e => setFormData({ ...formData, procedure_category: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Billed Total (INR)</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.billed_amount}
                                    onChange={e => setFormData({ ...formData, billed_amount: Number(e.target.value) })}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Room Category</label>
                                <input
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.room_category}
                                    onChange={e => setFormData({ ...formData, room_category: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Stay Days</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.length_of_stay_days}
                                    onChange={e => setFormData({ ...formData, length_of_stay_days: Number(e.target.value) })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Consumables (INR)</label>
                                <input
                                    type="number"
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.consumables_cost}
                                    onChange={e => setFormData({ ...formData, consumables_cost: Number(e.target.value) })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Package Type</label>
                                <input
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.package_type}
                                    onChange={e => setFormData({ ...formData, package_type: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">Region</label>
                                <input
                                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:border-blue-500 outline-none transition-all"
                                    value={formData.region}
                                    onChange={e => setFormData({ ...formData, region: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="col-span-2 space-y-4 pt-4 border-t border-slate-100">
                            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Scan Medical Bill (Verification)</label>
                            <div
                                className={`relative border-2 border-dashed rounded-3xl p-8 transition-all flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 group ${billPreview ? 'bg-slate-50 border-blue-500' : 'bg-slate-50/50 border-slate-200'}`}
                                onClick={() => document.getElementById('bill-upload')?.click()}
                            >
                                <input
                                    id="bill-upload"
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                {billPreview ? (
                                    <div className="flex flex-col items-center gap-4">
                                        <img src={billPreview} className="w-32 h-32 object-cover rounded-2xl shadow-lg border-4 border-white" alt="Bill Preview" />
                                        <div className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full flex items-center gap-2">
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                            Bill Scanned Successfully
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-3">
                                        <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-slate-400 transition-all group-hover:scale-110 group-hover:text-blue-500 group-hover:shadow-blue-100">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-sm font-black text-slate-600">Click or Drag to Upload Bill</p>
                                            <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tighter">AI will verify authenticity & OCR data</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="col-span-2 pt-6">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-black py-4 rounded-2xl shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-3"
                            >
                                {loading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        Verify & Submit Claim
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Results Side */}
                <div className="lg:w-96 space-y-6">
                    <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-2xl overflow-hidden relative min-h-[400px]">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                            Processing Pipeline
                        </h3>

                        {!result && !loading && (
                            <div className="flex flex-col items-center justify-center h-[250px] text-slate-500 text-center px-4">
                                <div className="w-16 h-16 border-2 border-dashed border-slate-700 rounded-3xl mb-4 flex items-center justify-center">
                                    <svg className="w-8 h-8 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                </div>
                                <p className="font-bold text-sm">Awaiting Submission</p>
                            </div>
                        )}

                        {loading && (
                            <div className="space-y-4">
                                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-1/3 animate-[loading_2s_infinite]"></div>
                                </div>
                                <p className="text-xs font-mono text-slate-400">{pipelineStatus}</p>
                                {retryCount > 0 && <span className="text-[10px] bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded-full font-bold">Retry {retryCount}</span>}
                            </div>
                        )}

                        {result && (
                            <div className="space-y-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest block mb-1">Status</span>
                                        <div className={`text-lg font-black ${result.status === 'Approved' ? 'text-emerald-400' : result.status === 'Rejected' ? 'text-red-400' : 'text-amber-400'}`}>
                                            {result.status}
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest block mb-1">Risk AI</span>
                                        <div className="text-2xl font-black text-white">{result.risk_score} <span className="text-xs text-slate-500">/ 100</span></div>
                                    </div>
                                </div>

                                <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700/50 space-y-3">
                                    <div>
                                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest block mb-1">Policy Holder</span>
                                        <div className="text-sm font-black text-white">{result.holder_name}</div>
                                        <div className="text-[10px] text-slate-500 font-mono">{result.policy_name}</div>
                                    </div>
                                    <hr className="border-slate-700/50" />
                                    <div>
                                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest block mb-2">Audit Logs</span>
                                        <div className="space-y-2 max-h-[120px] overflow-y-auto pr-2 custom-scrollbar">
                                            {result.reasons.map((reason: string, i: number) => (
                                                <div key={i} className="text-[11px] font-mono text-slate-300 leading-relaxed border-l-2 border-slate-600 pl-3">
                                                    {reason}
                                                </div>
                                            ))}
                                            {result.reasons.length === 0 && <div className="text-[11px] font-mono text-emerald-400">Audit trail clear. AI confidence high.</div>}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 flex flex-col gap-3">
                                    <div className="flex justify-between items-end border-t border-slate-800 pt-4">
                                        <span className="text-[10px] font-black text-slate-500 uppercase">Coverage</span>
                                        <span className="text-xl font-black text-blue-400">₹ {result.coverage_amount.toLocaleString()}</span>
                                    </div>
                                    <a
                                        href={`https://lora.algokit.io/localnet/transaction/${result.tx_id}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-4 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 p-4 rounded-2xl flex items-center justify-between group transition-all no-underline"
                                    >
                                        <div className="flex flex-col gap-1 overflow-hidden">
                                            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Verified On-Chain Receipt</span>
                                            <span className="text-[11px] font-mono text-slate-400 truncate w-48">{result.tx_id}</span>
                                        </div>
                                        <div className="bg-blue-600 p-2 rounded-lg shadow-lg group-hover:scale-110 transition-transform">
                                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                                            </svg>
                                        </div>
                                    </a>

                                    {result.sbt_id && (
                                        <a
                                            href={`https://lora.algokit.io/localnet/asset/${result.sbt_id}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-2 bg-red-500/10 hover:bg-red-500/20 border-2 border-dashed border-red-500/50 p-4 rounded-2xl flex items-center justify-between group transition-all no-underline animate-[pulse_2s_infinite]"
                                        >
                                            <div className="flex flex-col gap-1 overflow-hidden">
                                                <span className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1">
                                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
                                                    Soulbound Fraud Certificate
                                                </span>
                                                <span className="text-[11px] font-black text-white italic">Malpractice ID: {result.sbt_id}</span>
                                            </div>
                                            <div className="bg-red-600 p-2 rounded-lg shadow-lg group-hover:scale-110 transition-transform">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                                                </svg>
                                            </div>
                                        </a>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl">
                        <h4 className="text-sm font-black text-blue-800 mb-2 uppercase tracking-wide">Autonomous Mode</h4>
                        <p className="text-xs text-blue-600 font-medium leading-relaxed">
                            MediShield will perform 2 automatic retries if risk score exceeds threshold. Escalation only triggers after human override or retry failure.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};
