import React, { useState, useEffect } from 'react';

interface Props {
    back: () => void;
}

export const EnterpriseDashboard: React.FC<Props> = ({ back }) => {
    const [policies, setPolicies] = useState<any>({});
    const [holders, setHolders] = useState<any>({});
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'policies' | 'holders'>('policies');
    const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);
    const [isHolderModalOpen, setIsHolderModalOpen] = useState(false);

    const [newPolicy, setNewPolicy] = useState({
        code: "POL-BRONZE",
        name: "Bronze Health Cover",
        coverage_limit: 250000,
        room_eligibility: ["General"],
        coverage_percentage: 60,
        icd_mappings: {
            "I21.9": { "max_stay": 5, "name": "Heart Attack" },
            "E11.9": { "max_stay": 2, "name": "Diabetes" }
        }
    });

    const [newHolder, setNewHolder] = useState({
        code: "PH-1004",
        name: "Vijay Singh",
        policy_code: "POL-PLATINUM"
    });

    const fetchAllData = async () => {
        setLoading(true);
        try {
            const pRes = await fetch("http://localhost:8001/enterprise/policies");
            const hRes = await fetch("http://localhost:8001/enterprise/holders");
            const pData = await pRes.json();
            const hData = await hRes.json();
            setPolicies(pData);
            setHolders(hData);
        } catch (error) {
            console.error("Error fetching enterprise data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreatePolicy = async () => {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8001/enterprise/create-policy", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newPolicy)
            });
            if (response.ok) {
                await fetchAllData();
                setIsPolicyModalOpen(false);
            }
        } catch (error) {
            console.error("Error creating policy:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateHolder = async () => {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8001/enterprise/add-holder", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newHolder)
            });
            if (response.ok) {
                await fetchAllData();
                setIsHolderModalOpen(false);
            }
        } catch (error) {
            console.error("Error creating holder:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllData();
    }, []);

    return (
        <div className="py-12 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-12 bg-white/50 backdrop-blur-xl p-8 rounded-[40px] border border-slate-200 shadow-xl shadow-slate-200/50">
                <div>
                    <button onClick={back} className="mb-4 flex items-center gap-2 text-slate-500 hover:text-slate-800 font-black transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                        Landing
                    </button>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-slate-300">
                            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-7h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-900">Policy Management</h2>
                            <p className="text-slate-500 font-bold text-sm uppercase tracking-widest tracking-tighter">Enterprise Admin</p>
                        </div>
                    </div>
                </div>

                <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                    <button
                        onClick={() => setActiveTab('policies')}
                        className={`px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'policies' ? 'bg-white text-slate-900 shadow-md border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                        Policies
                    </button>
                    <button
                        onClick={() => setActiveTab('holders')}
                        className={`px-8 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'holders' ? 'bg-white text-slate-900 shadow-md border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                        Holders
                    </button>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Sidebar Stats */}
                <div className="space-y-6">
                    <div className="p-8 bg-blue-600 rounded-[32px] text-white shadow-2xl shadow-blue-200">
                        <h4 className="text-xs font-black uppercase tracking-widest text-blue-200 mb-6">Active Policies</h4>
                        <div className="text-5xl font-black mb-1">{Object.keys(policies).length}</div>
                        <p className="text-sm font-bold text-blue-100 opacity-80 mt-2 tracking-tight">Across 14 regional nodes</p>
                    </div>
                    <div className="p-8 bg-slate-900 rounded-[32px] text-white shadow-2xl shadow-slate-200">
                        <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Audited Volume</h4>
                        <div className="text-5xl font-black mb-1">1,242</div>
                        <p className="text-sm font-bold text-slate-400 opacity-80 mt-2 tracking-tight">Claims processed on-chain</p>
                    </div>
                </div>

                {/* Content Area */}
                <div className="md:col-span-2 space-y-6">
                    {activeTab === 'policies' ? (
                        <div className="space-y-4">
                            {Object.entries(policies).map(([code, p]: any) => (
                                <div key={code} className="p-8 bg-white border border-slate-200 rounded-[32px] shadow-sm hover:border-blue-300 transition-all group">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest block mb-2">{code}</span>
                                            <h4 className="text-xl font-black text-slate-900">{p.name}</h4>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest block mb-1">Coverage</span>
                                            <div className="text-lg font-black text-slate-900">{p.coverage_percentage}%</div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                                        <div>
                                            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-1">Room Class</span>
                                            <div className="text-sm font-bold text-slate-700">{p.room_eligibility.join(", ")}</div>
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest block mb-1">Max Limit</span>
                                            <div className="text-sm font-bold text-slate-700">₹ {p.coverage_limit.toLocaleString()}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="btn-group pt-4">
                                <button
                                    onClick={() => setIsPolicyModalOpen(true)}
                                    className="px-8 py-4 bg-slate-50 border-2 border-dashed border-slate-200 rounded-[32px] text-slate-400 font-bold text-sm w-full hover:bg-slate-100 hover:border-slate-300 transition-all flex items-center justify-center gap-2 group"
                                >
                                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                    Add New Policy Registry
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-xl shadow-slate-200/20">
                            <h4 className="text-lg font-black text-slate-900 mb-8 flex items-center gap-3">
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                Live Policy Holders
                            </h4>
                            <div className="space-y-4">
                                {Object.entries(holders).map(([code, h]: any) => (
                                    <div key={code} className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-colors border border-transparent hover:border-slate-200">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-xs font-black text-slate-400 border border-slate-200">
                                                {code.split('-')[1]}
                                            </div>
                                            <div>
                                                <div className="text-sm font-black text-slate-800">{h.name}</div>
                                                <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">{h.policy_code}</div>
                                            </div>
                                        </div>
                                        <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-wider border border-emerald-100">
                                            Active
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-8 border-t border-slate-100">
                                <button
                                    onClick={() => setIsHolderModalOpen(true)}
                                    className="text-sm font-black text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-2"
                                >
                                    + Provision New Policy Holder Code
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Policy Modal */}
            {isPolicyModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-6 overflow-y-auto">
                    <div className="bg-white w-full max-w-lg rounded-[48px] p-10 shadow-2xl relative animate-in fade-in zoom-in duration-300">
                        <button
                            onClick={() => setIsPolicyModalOpen(false)}
                            className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                        <h3 className="text-3xl font-black text-slate-900 mb-8">New Policy Registry</h3>
                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Policy ID (Registry Code)</label>
                                <input
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-sm focus:border-blue-600 outline-none transition-all"
                                    value={newPolicy.code}
                                    onChange={e => setNewPolicy({ ...newPolicy, code: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Policy Name</label>
                                <input
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:border-blue-600 outline-none transition-all"
                                    value={newPolicy.name}
                                    onChange={e => setNewPolicy({ ...newPolicy, name: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Max Limit (INR)</label>
                                    <input
                                        type="number"
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-sm focus:border-blue-600 outline-none transition-all"
                                        value={newPolicy.coverage_limit}
                                        onChange={e => setNewPolicy({ ...newPolicy, coverage_limit: parseInt(e.target.value) })}
                                    />
                                </div>
                                <div>
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Coverage %</label>
                                    <input
                                        type="number"
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-sm focus:border-blue-600 outline-none transition-all"
                                        value={newPolicy.coverage_percentage}
                                        onChange={e => setNewPolicy({ ...newPolicy, coverage_percentage: parseInt(e.target.value) })}
                                    />
                                </div>
                            </div>
                            <button
                                onClick={handleCreatePolicy}
                                disabled={loading}
                                className="w-full bg-slate-900 hover:bg-black text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center gap-3 mt-8"
                            >
                                {loading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
                                Commit to AI Registry
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Holder Modal */}
            {isHolderModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-6 overflow-y-auto">
                    <div className="bg-white w-full max-w-lg rounded-[48px] p-10 shadow-2xl relative animate-in fade-in zoom-in duration-300">
                        <button
                            onClick={() => setIsHolderModalOpen(false)}
                            className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                        <h3 className="text-3xl font-black text-slate-900 mb-8">Provision Holder</h3>
                        <div className="space-y-6">
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Holder ID (PH-XXX)</label>
                                <input
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-mono text-sm focus:border-blue-600 outline-none transition-all"
                                    value={newHolder.code}
                                    onChange={e => setNewHolder({ ...newHolder, code: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Full Name</label>
                                <input
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:border-blue-600 outline-none transition-all"
                                    value={newHolder.name}
                                    onChange={e => setNewHolder({ ...newHolder, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block mb-2">Linked Policy Code</label>
                                <select
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:border-blue-600 outline-none transition-all"
                                    value={newHolder.policy_code}
                                    onChange={e => setNewHolder({ ...newHolder, policy_code: e.target.value })}
                                >
                                    {Object.keys(policies).map(code => (
                                        <option key={code} value={code}>{code}</option>
                                    ))}
                                </select>
                            </div>
                            <button
                                onClick={handleCreateHolder}
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest shadow-2xl transition-all flex items-center justify-center gap-3 mt-8"
                            >
                                {loading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>}
                                Provision Account
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
