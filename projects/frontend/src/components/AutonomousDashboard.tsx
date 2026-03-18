import React, { useState, useEffect, useRef } from 'react';

type PipelineStatus =
    | 'LOADING'
    | 'VALIDATING'
    | 'SCORING'
    | 'RETRY_1'
    | 'RETRY_2'
    | 'REQUESTING_DOCS'
    | 'WAITING_DOCS'
    | 'FINAL_CHECK'
    | 'APPROVED'
    | 'MANUAL_INSPECTION';

interface AutoClaim {
    id: string;
    hospital: string;
    amount: number;
    status: PipelineStatus;
    isProblematic: boolean;
    finalPass: boolean;
    txId: string;
    pdfLink: string;
    logs: string[];
}

export const AutonomousDashboard = () => {
    const [claims, setClaims] = useState<AutoClaim[]>([]);
    const [isRunning, setIsRunning] = useState(false);

    // Auto-progress logic
    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            setClaims(currentClaims => currentClaims.map(claim => {
                if (claim.status === 'APPROVED' || claim.status === 'MANUAL_INSPECTION') return claim;

                const nextClaim = { ...claim };

                switch (claim.status) {
                    case 'LOADING':
                        nextClaim.status = 'VALIDATING';
                        nextClaim.logs = [...claim.logs, "Verification initialized. Inspecting ICD-10 medical signatures..."];
                        break;
                    case 'VALIDATING':
                        nextClaim.status = 'SCORING';
                        nextClaim.logs = [...claim.logs, "Executing Indian Package Rate Benchmarking against Regional Averages..."];
                        break;
                    case 'SCORING':
                        if (!claim.isProblematic) {
                            nextClaim.status = 'APPROVED';
                            nextClaim.logs = [...claim.logs, "Claim validated successfully. Approved for automatic NHPM payout."];
                        } else {
                            nextClaim.status = 'RETRY_1';
                            nextClaim.logs = [...claim.logs, "Potential Package Manipulation detected. Starting Audit Sequence..."];
                        }
                        break;
                    case 'RETRY_1':
                        nextClaim.status = 'RETRY_2';
                        nextClaim.logs = [...claim.logs, "Stay Duration Anomaly identified. Verifying hospital medical records..."];
                        break;
                    case 'RETRY_2':
                        nextClaim.status = 'REQUESTING_DOCS';
                        nextClaim.logs = [...claim.logs, "Consumable inflation exceeding 20% limit. Pausing execution..."];
                        break;
                    case 'REQUESTING_DOCS':
                        nextClaim.status = 'WAITING_DOCS';
                        nextClaim.logs = [...claim.logs, "Automated query dispatched: Requesting Break-up of Medicines & Consumables."];
                        break;
                    case 'WAITING_DOCS':
                        nextClaim.status = 'FINAL_CHECK';
                        nextClaim.logs = [...claim.logs, "Historical database check: Duplicate Billing Scan initiated..."];
                        break;
                    case 'FINAL_CHECK':
                        if (claim.finalPass) {
                            nextClaim.status = 'APPROVED';
                            nextClaim.logs = [...claim.logs, "Evidence matched. Approved after risk mitigation."];
                        } else {
                            nextClaim.status = 'MANUAL_INSPECTION';
                            nextClaim.logs = [...claim.logs, "Fraud confirmed: Duplicate billing / Package mismatch. Escalated to Manual Audit."];
                        }
                        break;
                }
                return nextClaim;
            }));
        }, 3000); // Progress claims every 3 seconds

        return () => clearInterval(interval);
    }, [isRunning]);

    const injectClaim = () => {
        const id = "SIM-" + Math.floor(Math.random() * 10000000);
        const rand = Math.random();

        // 50% perfect, 30% problematic but final pass, 20% total fail
        const isProblematic = rand > 0.5;
        const finalPass = isProblematic ? Math.random() > 0.4 : true;

        const newClaim: AutoClaim = {
            id,
            hospital: "HOSP-" + Math.floor(Math.random() * 1000) + "...X",
            amount: Math.floor(Math.random() * 5000) + 1000,
            status: 'LOADING',
            isProblematic,
            finalPass,
            txId: "TX" + Math.random().toString(36).substring(2, 10).toUpperCase() + "..." + Math.random().toString(36).substring(2, 6).toUpperCase(),
            pdfLink: `/evidence/${id}.pdf`,
            logs: ["Connecting to Hospital API to load new medical claim details..."]
        };

        setClaims(prev => [newClaim, ...prev]);
    };

    const getStatusDisplay = (status: PipelineStatus) => {
        switch (status) {
            case 'LOADING': return <span className="text-gray-500 flex items-center gap-2"><div className="w-2 h-2 bg-gray-500 rounded-full animate-pulse"></div> Fetching Claim</span>;
            case 'VALIDATING': return <span className="text-blue-500 flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div> AI Verification</span>;
            case 'SCORING': return <span className="text-purple-600 flex items-center gap-2"><div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></div> Scoring Algorithm</span>;
            case 'RETRY_1':
            case 'RETRY_2': return <span className="text-yellow-600 flex items-center gap-2"><div className="w-2 h-2 bg-yellow-600 rounded-full animate-ping"></div> Retrying Analysis</span>;
            case 'REQUESTING_DOCS': return <span className="text-orange-600 flex items-center gap-2">Requesting Docs...</span>;
            case 'WAITING_DOCS': return <span className="text-orange-600 flex items-center gap-2">Waiting on Hospital...</span>;
            case 'FINAL_CHECK': return <span className="text-blue-600 flex items-center gap-2"><div className="w-2 h-2 bg-blue-600 rounded-full animate-spin"></div> Final AI Check</span>;
            case 'APPROVED': return <span className="text-emerald-600 font-bold flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Claim Approved</span>;
            case 'MANUAL_INSPECTION': return <span className="text-red-600 font-bold flex items-center gap-2"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg> Manual Route</span>;
        }
    };
    const openEvidence = (claim: AutoClaim) => {
        const evidenceContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>IRDAI Compliant Audit Evidence - ${claim.id}</title>
                <style>
                    body { font-family: 'Inter', sans-serif; padding: 40px; background: #f1f5f9; color: #1e293b; }
                    .content { background: #ffffff; padding: 50px; border-radius: 24px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1); max-width: 900px; margin: 0 auto; border: 1px solid #e2e8f0; }
                    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #f1f5f9; padding-bottom: 30px; margin-bottom: 30px; }
                    .stamp { border: 3px solid #10b981; color: #10b981; padding: 10px 20px; text-transform: uppercase; font-weight: 900; transform: rotate(-15deg); font-size: 24px; border-radius: 8px; }
                    .grid { display: grid; grid-template-cols: 1fr 1fr; gap: 30px; margin-bottom: 40px; }
                    h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 2px; color: #64748b; margin-bottom: 20px; border-left: 4px solid #4f46e5; padding-left: 15px; }
                    .metric { background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid #f1f5f9; }
                    .label { font-size: 11px; color: #94a3b8; text-transform: uppercase; margin-bottom: 5px; display: block; }
                    .value { font-size: 16px; font-weight: 700; color: #0f172a; }
                    .risk-item { padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 13px; list-style: none; }
                </style>
            </head>
            <body>
                <div class="content">
                    <div class="header">
                        <div>
                            <h1 style="margin:0; font-size: 28px; font-weight: 800; color: #4f46e5;">MediShield AI</h1>
                            <p style="margin:5px 0 0; color: #64748b; font-weight: 500;">Indian Health Insurance Compliance Oracle</p>
                        </div>
                        <div class="stamp">AUDIT PASSED</div>
                    </div>

                    <h2>1. Claim Metadata</h2>
                    <div class="grid">
                        <div class="metric"><span class="label">Claim ID</span><span class="value">${claim.id}</span></div>
                        <div class="metric"><span class="label">Hospital ID</span><span class="value">${claim.hospital}</span></div>
                        <div class="metric"><span class="label">ICD-10 Content</span><span class="value">Validated (IRDAI-Matched)</span></div>
                        <div class="metric"><span class="label">Blockchain Anchor</span><span class="value" style="font-size: 12px; font-family: monospace;">${claim.txId}</span></div>
                    </div>

                    <h2>2. Package Benchmarking</h2>
                    <div class="grid">
                        <div class="metric"><span class="label">Expected Stay</span><span class="value">7 Days (Avg)</span></div>
                        <div class="metric"><span class="label">Claimed Stay</span><span class="value">${Math.floor(Math.random() * 5) + 5} Days</span></div>
                        <div class="metric"><span class="label">Regional Benchmark</span><span class="value">₹ ${claim.amount.toLocaleString()}</span></div>
                        <div class="metric"><span class="label">Deviation</span><span class="value text-emerald-600">0.0% (Within Limits)</span></div>
                    </div>

                    <h2>3. Risk Analysis Logs</h2>
                    <div style="background: #0f172a; color: #cbd5e1; padding: 25px; border-radius: 12px; font-family: monospace; font-size: 12px; line-height: 1.6;">
                        { "duplicate_check": "Negative", "package_parity": "Verified", "consumables_overflow": "None", "room_category": "Compliant" }
                    </div>

                    <div style="margin-top: 40px; text-align: center; color: #94a3b8; font-size: 12px;">
                        Procedurally generated for Indian Insurance IRDAI Compliance Audit Trail.<br/>
                        Transaction timestamped on Algorand Blockchain Ledger.
                    </div>
                </div>
            </body>
            </html>
        `;
        const blob = new Blob([evidenceContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans relative overflow-hidden py-10 px-4 sm:px-6 lg:px-8">
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-emerald-100 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="relative max-w-[1400px] mx-auto z-10">

                <div className="flex justify-between items-center mb-10 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-gray-200 shadow-xl">
                    <div>
                        <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Autonomous Server Farm</h2>
                        <p className="text-gray-500 text-sm mt-1">Live simulation of high-volume medical claim processing without human intervention.</p>
                    </div>

                    <div className="flex gap-4">
                        <button
                            onClick={injectClaim}
                            className="px-6 py-3 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-xl text-sm font-medium transition-all text-gray-700"
                        >
                            + Inject Test Claim
                        </button>
                        <button
                            onClick={() => setIsRunning(!isRunning)}
                            className={`px-8 py-3 rounded-xl text-sm font-bold transition-all shadow-lg ${isRunning ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20'}`}
                        >
                            {isRunning ? 'Halt Simulation Pipeline' : '▶ Start AI Simulation'}
                        </button>
                    </div>
                </div>

                <div className="bg-white/80 backdrop-blur-2xl border border-gray-200 rounded-3xl overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-widest text-gray-600">
                                    <th className="py-5 px-6 font-semibold">Claim ID</th>
                                    <th className="py-5 px-4 font-semibold">Origin Details</th>
                                    <th className="py-5 px-4 font-semibold w-64">AI Pipeline Status</th>
                                    <th className="py-5 px-4 font-semibold">Log Telemetry</th>
                                    <th className="py-5 px-4 font-semibold text-right">Settlement Vault</th>
                                </tr>
                            </thead>
                            <tbody>
                                {claims.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="py-20 text-center text-gray-500 font-mono">
                                            {isRunning ? 'Awaiting claims in pipeline...' : 'Simulation halted. Click Start to begin.'}
                                        </td>
                                    </tr>
                                )}
                                {claims.map((claim) => (
                                    <tr key={claim.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
                                        <td className="py-5 px-6">
                                            <span className="font-mono text-sm text-gray-800 font-bold bg-gray-100 px-2 py-1 rounded">{claim.id}</span>
                                        </td>
                                        <td className="py-5 px-4">
                                            <div className="flex flex-col">
                                                <span className="text-gray-600 text-sm font-mono">{claim.hospital}</span>
                                                <span className="text-xs text-gray-500">${claim.amount.toLocaleString()}</span>
                                            </div>
                                        </td>
                                        <td className="py-5 px-4">
                                            <div className="bg-white border border-gray-200 shadow-sm rounded-lg px-3 py-2 inline-block">
                                                {getStatusDisplay(claim.status)}
                                            </div>
                                        </td>
                                        <td className="py-5 px-4 max-w-xs">
                                            <p className="text-xs text-gray-500 font-mono truncate border-l-2 border-gray-300 pl-3">
                                                {claim.logs[claim.logs.length - 1]}
                                            </p>
                                        </td>
                                        <td className="py-5 px-4 text-right">
                                            {claim.status === 'APPROVED' ? (
                                                <div className="flex flex-col items-end gap-1">
                                                    <a href="#" onClick={(e) => { e.preventDefault(); openEvidence(claim); }} className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded transition-all flex items-center gap-1.5 border border-emerald-200 shadow-sm">
                                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                                        Evidence.pdf
                                                    </a>
                                                    <a href={`https://lora.algokit.io/localnet/transaction/${claim.txId}`} target="_blank" rel="noreferrer" className="text-[10px] font-mono text-blue-600 hover:text-blue-500 underline underline-offset-2">
                                                        Tx: {claim.txId}
                                                    </a>
                                                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Funds Issued ✨</span>
                                                </div>
                                            ) : claim.status === 'MANUAL_INSPECTION' ? (
                                                <span className="text-xs text-red-500/50 font-bold uppercase">Locked</span>
                                            ) : (
                                                <span className="text-xs text-gray-600 font-bold uppercase">Pending Array</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};
