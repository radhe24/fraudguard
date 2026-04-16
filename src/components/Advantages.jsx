import React from 'react';
import { TrendingUp, ShieldCheck, Zap, BarChart3, Activity, Clock, Users, ArrowRight } from 'lucide-react';

const Advantages = ({ onViewOverview }) => {
    return (
        <div className="w-full max-w-7xl relative mx-auto space-y-16 pb-12 animate-fade-in overflow-hidden">
            
            {/* Ambient Background Glows */}
            <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-[var(--accent-blue)] opacity-10 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-[20%] left-[-50px] w-72 h-72 bg-[var(--accent-teal)] opacity-10 rounded-full blur-[80px] pointer-events-none"></div>

            {/* Hero Section */}
            <div className="text-center space-y-6 pt-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-[var(--accent-blue)] text-sm font-semibold tracking-wide mb-2 animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <TrendingUp className="w-4 h-4" /> E-Commerce Return on Investment
                </div>
                <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight leading-tight">
                    Securing the Future of <br/> <span className="text-gradient">Digital Retail P&L</span>
                </h1>
                <p className="max-w-3xl mx-auto text-lg text-[var(--text-secondary)] leading-relaxed animate-fade-in" style={{ animationDelay: '200ms' }}>
                    FraudGuard redefines retail security by moving beyond traditional tabular models. By understanding the <strong>structural graph connectivity</strong> between buyers and products over time, we halt organized Wardrobing and Return Abuse milliseconds before a refund is issued.
                </p>
            </div>

            {/* Core Value Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 pt-4">
                
                {/* Card 1 */}
                <div className="group relative panel p-8 bg-white/80 backdrop-blur-xl border border-white/40 hover:border-[var(--accent-blue)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6 border border-blue-200 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                        <ShieldCheck className="w-7 h-7 text-[var(--accent-blue)]" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 relative z-10">Revenue Preservation</h3>
                    <p className="text-gray-600 leading-relaxed relative z-10">
                        Retailers lose billions annually to fraudulent "friendly" returns. Our GraphSAGE model accurately blocks serial abusers, safeguarding your profit margins without penalizing legitimate customers.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="group relative panel p-8 bg-white/80 backdrop-blur-xl border border-white/40 hover:border-green-400 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animationDelay: '200ms' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center mb-6 border border-green-200 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                        <Activity className="w-7 h-7 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 relative z-10">Real-Time Processing</h3>
                    <p className="text-gray-600 leading-relaxed relative z-10">
                        Traditional models suffer from immense processing lag. FraudGuard leverages optimized GNN inference pipelines to score risk in absolutely real-time at checkout.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="group relative panel p-8 bg-white/80 backdrop-blur-xl border border-white/40 hover:border-[var(--accent-teal)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden" style={{ animationDelay: '300ms' }}>
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="w-14 h-14 rounded-2xl bg-teal-100 flex items-center justify-center mb-6 border border-teal-200 group-hover:scale-110 transition-transform duration-500 shadow-inner">
                        <Users className="w-7 h-7 text-[var(--accent-teal)]" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3 relative z-10">Fraud Ring Detection</h3>
                    <p className="text-gray-600 leading-relaxed relative z-10">
                        By interconnecting user nodes to product nodes, we uncover hidden networks of malicious buyers dynamically coordinating bulk exploitation across your entire product catalog.
                    </p>
                </div>
            </div>

            {/* Live Metrics Showcase */}
            <div className="relative mt-20 panel p-1 bg-gradient-to-r from-blue-100 via-gray-100 to-[var(--accent-teal)]/20 animate-fade-in delay-500 group">
                <div className="bg-white/95 backdrop-blur-2xl rounded-[var(--radius-lg)] p-8 md:p-12 h-full flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
                    <div className="flex-1 space-y-6 z-10">
                        <div className="flex items-center gap-3 mb-2 text-gray-800">
                            <Zap className="w-6 h-6 text-yellow-500 fill-yellow-500 animate-pulse" />
                            <h2 className="text-3xl font-bold">Why Real-Time Matters</h2>
                        </div>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            Batch processing models only tell you what you lost yesterday. Through continuous dynamic pipeline evaluation via our <code className="px-2 py-1 bg-gray-100 rounded text-sm text-[var(--accent-blue)]">GraphSage.py</code> backend, FraudGuard injects directly into the platform's API to immediately revoke return privileges if anomalous graph edges are formed on checkout or refund initiation.
                        </p>
                        
                        <div className="flex flex-col gap-4 mt-8 pt-4 border-t border-[var(--border-subtle)]">
                            <div className="flex items-center gap-4 text-gray-700">
                                <div className="p-2 bg-blue-50 rounded text-[var(--accent-blue)]"><Clock className="w-5 h-5"/></div>
                                <span className="font-medium text-lg">Sub-millisecond inference speeds per transaction batch.</span>
                            </div>
                            <div className="flex items-center gap-4 text-gray-700">
                                <div className="p-2 bg-green-50 rounded text-green-600"><BarChart3 className="w-5 h-5"/></div>
                                <span className="font-medium text-lg">Continuous active dashboard tracking without data staleness.</span>
                            </div>
                        </div>
                    </div>
                    
                    {/* Animated Data Pipeline Illustration */}
                    <div className="flex-1 w-full h-[300px] bg-gray-900 rounded-2xl relative border-4 border-gray-800 shadow-2xl flex items-center justify-center group-hover:shadow-[0_0_50px_rgba(59,130,246,0.3)] transition-all duration-700">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                        
                        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 transform -translate-y-1/2"></div>
                        <div className="absolute w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_15px_#60a5fa] top-1/2 left-[-10px] transform -translate-y-1/2 animate-[ping_3s_linear_infinite]"></div>

                        <div className="z-10 flex flex-col items-center justify-center p-6 bg-black/60 backdrop-blur-md rounded-xl border border-gray-700 min-w-[200px] transform hover:scale-105 transition-transform">
                            <span className="text-gray-400 text-sm font-semibold tracking-wider uppercase mb-1">Live Interception</span>
                            <span className="text-green-400 text-4xl font-black tabular-nums tracking-wider text-shadow-sm">System OK</span>
                            <div className="flex gap-2 mt-4">
                                <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
                                <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse delay-75"></span>
                                <span className="w-3 h-3 rounded-full bg-teal-500 animate-pulse delay-150"></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

             <div className="flex justify-center items-center py-10">
                 <button onClick={onViewOverview} className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
                    <span className="text-lg">View Platform Overview</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                 </button>
             </div>
            
        </div>
    );
};

export default Advantages;
