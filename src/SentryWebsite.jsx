import React, { useState } from 'react';
import {
    AlertTriangle,
    Flame,
    ShieldAlert,
    StopCircle,
    Activity,
    Menu,
    X,
    ChevronRight,
    Zap,
    Ban,
    HardHat,
    Factory,
    Cpu,
    Eye,
    Diamond,
    Check,
    Settings,
    BarChart,
    MousePointer2
} from 'lucide-react';

const SentryWebsite = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-600 selection:text-white">

            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-orange-600 rounded-sm flex items-center justify-center border border-orange-500 shadow-lg shadow-orange-900/50">
                                <ShieldAlert className="text-white w-6 h-6" />
                            </div>
                            <span className="font-bold text-2xl tracking-tighter text-white">SENTRY</span>
                        </div>

                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-8">
                                <a href="#problem" className="text-slate-300 hover:text-orange-500 font-medium transition-colors">The Threat</a>
                                <a href="#solution" className="text-slate-300 hover:text-orange-500 font-medium transition-colors">Solution</a>
                                <a href="#comparison" className="text-slate-300 hover:text-orange-500 font-medium transition-colors">Compare</a>
                                <a href="#specs" className="text-slate-300 hover:text-orange-500 font-medium transition-colors">Specs</a>
                                <button className="bg-orange-600 text-white px-5 py-2.5 rounded font-bold hover:bg-orange-500 transition-all shadow-lg hover:shadow-orange-900/20 uppercase tracking-wide text-sm">
                                    Request Pilot
                                </button>
                            </div>
                        </div>

                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 hover:text-white p-2">
                                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-slate-900 border-b border-slate-700">
                        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
                            <a href="#problem" className="block px-3 py-3 text-lg font-medium text-slate-300 hover:text-orange-500">The Threat</a>
                            <a href="#solution" className="block px-3 py-3 text-lg font-medium text-slate-300 hover:text-orange-500">Solution</a>
                            <a href="#comparison" className="block px-3 py-3 text-lg font-medium text-slate-300 hover:text-orange-500">Compare</a>
                            <button className="w-full mt-4 bg-orange-600 text-white px-5 py-3 rounded font-bold hover:bg-orange-500 transition-colors uppercase">
                                Request Pilot
                            </button>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex flex-col justify-center bg-slate-950">
                {/* Background Texture */}
                <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-orange-900/30 border border-orange-700/50 text-orange-500 text-sm font-bold mb-6 uppercase tracking-wider">
                                <Flame size={16} className="animate-pulse" />
                                Fire Prevention System
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight text-white">
                                Automated Hazard & <br />
                                <span className="text-orange-500">Contaminant Detection.</span>
                            </h1>

                            <p className="text-xl text-slate-400 mb-8 max-w-lg leading-relaxed">
                                The only industrial vision system that stops fires (batteries/vapes), ensures purity (plastics/paper), and prevents downtime. Installs in minutes. Retrains in seconds.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-500 transition-all shadow-[0_0_20px_rgba(234,88,12,0.4)] flex items-center justify-center gap-2 uppercase tracking-wide">
                                    Request Pilot <ChevronRight size={20} />
                                </button>
                                <button className="px-8 py-4 rounded-lg font-bold text-lg border-2 border-slate-700 bg-transparent hover:bg-slate-800 text-slate-300 transition-all flex items-center justify-center gap-2 uppercase tracking-wide">
                                    Prevent Downtime
                                </button>
                            </div>
                        </div>

                        {/* Visual: Split Comparison */}
                        <div className="relative">
                            <div className="relative bg-slate-900 rounded-2xl border-4 border-slate-800 shadow-2xl overflow-hidden aspect-video group">
                                {/* Simulated Split View */}
                                <div className="absolute inset-0 flex">
                                    {/* Left: Normal View */}
                                    <div className="w-1/2 bg-neutral-800 relative overflow-hidden border-r-2 border-white/20">
                                        <div className="absolute inset-0 opacity-40 grayscale bg-[url('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
                                        <div className="absolute top-4 left-4 bg-black/50 px-2 py-1 rounded text-xs font-mono text-white">FEED: CAM-01</div>
                                    </div>

                                    {/* Right: Sentry View */}
                                    <div className="w-1/2 bg-neutral-800 relative overflow-hidden">
                                        <div className="absolute inset-0 opacity-60 bg-[url('https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>

                                        {/* Detection Overlay */}
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-16 border-4 border-red-600 shadow-[0_0_30px_rgba(220,38,38,0.6)] animate-pulse flex flex-col items-center justify-between pb-1">
                                            <div className="bg-red-600 text-white text-[10px] font-bold px-1 w-full text-center uppercase tracking-tighter">LI-ION DETECTED</div>
                                        </div>

                                        <div className="absolute top-4 right-4 bg-red-900/80 border border-red-600 px-3 py-1 rounded text-xs font-bold text-red-100 flex items-center gap-2 animate-pulse">
                                            <StopCircle size={14} /> STOPPING BELT
                                        </div>
                                    </div>
                                </div>

                                {/* Center Divider */}
                                <div className="absolute inset-y-0 left-1/2 w-1 bg-white/50 -translate-x-1/2 z-10"></div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/80 text-white text-xs font-bold px-3 py-1 rounded-full border border-slate-600 z-20">
                                    VS
                                </div>
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-600/20 blur-3xl rounded-full pointer-events-none"></div>
                        </div>
                    </div>
                </div>
            </header>

            {/* The Problem Section */}
            <section id="problem" className="py-24 bg-slate-900 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 text-orange-500 font-bold mb-4 uppercase tracking-wider">
                            <AlertTriangle size={20} />
                            Critical Risk Factor
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">The Hidden Threat in Your Waste Stream.</h2>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                            Disposable vapes and lithium-ion batteries are causing record numbers of MRF fires.
                            Human spotters miss them. Thermal cameras only catch them <span className="text-white italic">after</span> they ignite.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl">
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Activity className="text-red-500" />
                                Facility Fire Incidents (Year over Year)
                            </h3>
                            {/* Simple CSS Chart */}
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                                        <span>2020</span>
                                        <span>264 Incidents</span>
                                    </div>
                                    <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-slate-600 w-[40%]"></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                                        <span>2022</span>
                                        <span>390 Incidents</span>
                                    </div>
                                    <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-orange-800 w-[65%]"></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between text-sm font-bold text-white mb-2">
                                        <span>2024 (Projected)</span>
                                        <span className="text-red-500">Record High</span>
                                    </div>
                                    <div className="h-4 bg-slate-800 rounded-full overflow-hidden relative">
                                        <div className="h-full bg-red-600 w-[90%] animate-pulse"></div>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-6 text-sm text-slate-500 italic">*Data aggregated from waste industry reports.</p>
                        </div>

                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold text-white mb-6">The Real Cost of Ignition</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-red-900/30 rounded-lg flex items-center justify-center shrink-0 border border-red-900/50">
                                        <Factory className="text-red-500 w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-white">Massive Insurance Premiums</h4>
                                        <p className="text-slate-400">Facilities with fire history face 30-50% rate hikes or total coverage denial.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-orange-900/30 rounded-lg flex items-center justify-center shrink-0 border border-orange-900/50">
                                        <Ban className="text-orange-500 w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-white">Unplanned Downtime</h4>
                                        <p className="text-slate-400">A single belt fire can shut down operations for weeks while equipment is replaced.</p>
                                    </div>
                                </li>
                                <li className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-yellow-900/30 rounded-lg flex items-center justify-center shrink-0 border border-yellow-900/50">
                                        <HardHat className="text-yellow-500 w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-white">Risk to Employee Safety</h4>
                                        <p className="text-slate-400">Toxic fumes and explosions put your most valuable asset—your people—in danger.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Solution Section (Capabilities) */}
            <section id="solution" className="py-24 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-orange-500 font-bold tracking-wider uppercase">Multi-Mission Capability</span>
                        <h2 className="text-4xl font-bold mt-2 mb-6">One Camera. Multiple Missions.</h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                            The Sentry system is designed to handle multiple detection tasks simultaneously, maximizing your ROI from day one.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Mission 1: Safety */}
                        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all group">
                            <div className="h-48 bg-slate-950 relative flex items-center justify-center border-b border-slate-800">
                                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:8px_8px] opacity-20"></div>
                                <div className="flex gap-2">
                                    <ShieldAlert className="w-16 h-16 text-red-500 group-hover:scale-110 transition-transform duration-300" />
                                    <Flame className="w-16 h-16 text-orange-500 group-hover:scale-110 transition-transform duration-300" />
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-white mb-3">Safety</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    Instant detection of Lithium-Ion batteries, vapes, and gas canisters. Auto-stop the line before explosion risks.
                                </p>
                            </div>
                        </div>

                        {/* Mission 2: Purity */}
                        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all group relative">
                            <div className="h-48 bg-slate-950 relative flex items-center justify-center border-b border-slate-800">
                                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:8px_8px] opacity-20"></div>
                                <div className="flex gap-2">
                                    <Diamond className="w-16 h-16 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                                    <Check className="w-16 h-16 text-green-500 group-hover:scale-110 transition-transform duration-300" />
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-white mb-3">Purity</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    Identify high-value contaminants. Spot plastic film in paper lines or metal in plastic streams to avoid rejected bales.
                                </p>
                            </div>
                        </div>

                        {/* Mission 3: Operations */}
                        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all group">
                            <div className="h-48 bg-slate-950 relative flex items-center justify-center border-b border-slate-800">
                                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:8px_8px] opacity-20"></div>
                                <div className="flex gap-2">
                                    <Settings className="w-16 h-16 text-slate-400 group-hover:scale-110 transition-transform duration-300" />
                                    <BarChart className="w-16 h-16 text-purple-500 group-hover:scale-110 transition-transform duration-300" />
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-bold text-white mb-3">Operations</h3>
                                <p className="text-slate-400 leading-relaxed">
                                    Monitor line flow. Detect jams, count volume, or train your own custom agents to spot specific defects in real-time.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Teacher Mode Section */}
            <section className="py-24 bg-slate-900 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                         {/* Visual Side */}
                        <div className="order-2 lg:order-1 relative">
                            <div className="bg-slate-950 rounded-xl border border-slate-700 p-2 shadow-2xl">
                                <div className="bg-slate-800 rounded-t-lg p-2 flex items-center gap-2 mb-1">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    <span className="text-xs text-slate-400 ml-2">Sentry_Training_Mode.exe</span>
                                </div>
                                <div className="relative aspect-video bg-neutral-800 rounded overflow-hidden group cursor-crosshair">
                                    <img src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=2070&auto=format&fit=crop" alt="Waste Stream" className="w-full h-full object-cover opacity-50 grayscale" />

                                    {/* Bounding Box Interaction */}
                                    <div className="absolute top-1/3 left-1/3 w-32 h-32 border-2 border-orange-500 bg-orange-500/10">
                                        <div className="absolute -bottom-6 left-0 bg-orange-600 text-white text-[10px] font-bold px-1 uppercase">New Detergent Bottle</div>
                                        <div className="absolute -right-3 -bottom-3 text-white drop-shadow-md">
                                            <MousePointer2 className="fill-white text-black" size={24} />
                                        </div>
                                    </div>

                                    {/* Training Dialog */}
                                    <div className="absolute bottom-4 right-4 bg-slate-900 border border-slate-700 p-4 rounded-lg shadow-xl w-64">
                                        <label className="text-xs text-slate-400 block mb-1">Label Class</label>
                                        <div className="font-mono text-sm text-white font-bold mb-3 border-b border-slate-700 pb-2">HDPE_Bottle_Brand_X</div>
                                        <button className="w-full bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold py-2 rounded transition-colors uppercase tracking-wide">
                                            Learn Object
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content Side */}
                        <div className="order-1 lg:order-2">
                             <div className="inline-flex items-center gap-2 text-orange-500 font-bold mb-6 uppercase tracking-wider">
                                <Zap size={20} />
                                Teacher Mode
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">
                                Adapts to Your <br />Waste Stream.
                            </h2>
                            <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                                Waste streams change. Sentry changes with them. Did a new type of vape appear this week? Highlight it, label it, and Sentry learns it instantly. No waiting for software updates.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3 text-slate-300">
                                    <Check className="text-green-500 shrink-0" size={20} />
                                    <span>Retrain models on-site in minutes, not months.</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-300">
                                    <Check className="text-green-500 shrink-0" size={20} />
                                    <span>Zero coding required. If you can draw a box, you can train Sentry.</span>
                                </li>
                                <li className="flex items-center gap-3 text-slate-300">
                                    <Check className="text-green-500 shrink-0" size={20} />
                                    <span>Share new detection models across all your facilities instantly.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section id="comparison" className="py-24 bg-slate-900 border-y border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-12 text-center">Why Sentry Wins</h2>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-700">
                                    <th className="py-6 px-4 text-slate-400 font-medium uppercase tracking-wider text-sm">Feature</th>
                                    <th className="py-6 px-4 bg-orange-900/10 border-t-4 border-orange-500 text-white font-bold text-lg w-1/3">
                                        Sentry Safety System
                                    </th>
                                    <th className="py-6 px-4 text-slate-300 font-bold text-lg opacity-60">Human Spotters</th>
                                    <th className="py-6 px-4 text-slate-300 font-bold text-lg opacity-60">Massive Sorting Robots</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                <tr>
                                    <td className="py-6 px-4 font-medium text-slate-300">Cost</td>
                                    <td className="py-6 px-4 bg-orange-900/5 text-orange-400 font-bold">Low (Retrofittable)</td>
                                    <td className="py-6 px-4 text-slate-500">High (Hourly Wages)</td>
                                    <td className="py-6 px-4 text-slate-500">$250k+ CapEx</td>
                                </tr>
                                <tr>
                                    <td className="py-6 px-4 font-medium text-slate-300">Installation</td>
                                    <td className="py-6 px-4 bg-orange-900/5 text-white font-bold">&lt; 1 Hour (Bolt-on)</td>
                                    <td className="py-6 px-4 text-slate-500">N/A</td>
                                    <td className="py-6 px-4 text-slate-500">Weeks of Construction</td>
                                </tr>
                                <tr>
                                    <td className="py-6 px-4 font-medium text-slate-300">Detection Method</td>
                                    <td className="py-6 px-4 bg-orange-900/5 text-white font-bold">AI + Text Reading (OCR)</td>
                                    <td className="py-6 px-4 text-slate-500">Fatigue-prone</td>
                                    <td className="py-6 px-4 text-slate-500">Shape-based only</td>
                                </tr>
                                <tr>
                                    <td className="py-6 px-4 font-medium text-slate-300">Action</td>
                                    <td className="py-6 px-4 bg-orange-900/5 text-white font-bold">Physical Line Stop</td>
                                    <td className="py-6 px-4 text-slate-500">Too slow</td>
                                    <td className="py-6 px-4 text-slate-500">Air Jets (High maintenance)</td>
                                </tr>
                                <tr>
                                    <td className="py-6 px-4 font-medium text-slate-300">Reliability</td>
                                    <td className="py-6 px-4 bg-orange-900/5 text-white font-bold">Crash-Proof Rust OS</td>
                                    <td className="py-6 px-4 text-slate-500">N/A</td>
                                    <td className="py-6 px-4 text-slate-500">Windows/Linux bloat</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 bg-slate-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-16 text-center">Zero-Latency Protection</h2>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-800 z-0"></div>

                        {/* Step 1 */}
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-slate-900 rounded-full border-4 border-slate-800 flex items-center justify-center mb-6 shadow-xl">
                                <Eye size={40} className="text-slate-300" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">1. Watch</h3>
                            <p className="text-slate-400 px-4">Sentry Camera mounts over the belt in minutes.</p>
                        </div>

                        {/* Step 2 */}
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-slate-900 rounded-full border-4 border-orange-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(234,88,12,0.3)]">
                                <Zap size={40} className="text-orange-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">2. Detect</h3>
                            <p className="text-slate-400 px-4">AI Identifies a Lithium-Ion battery or Vape instantly.</p>
                        </div>

                        {/* Step 3 */}
                        <div className="relative z-10 flex flex-col items-center text-center">
                            <div className="w-24 h-24 bg-red-900/20 rounded-full border-4 border-red-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(220,38,38,0.4)] animate-pulse">
                                <HandStopIcon />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">3. Act</h3>
                            <p className="text-slate-400 px-4">Relay triggers. Belt stops. Red light spins. Hazard removed.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Use Cases Strip */}
            <section className="py-20 bg-slate-950 border-t border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center mb-12">
                        <span className="text-slate-500 font-medium uppercase tracking-widest text-sm">Trusted in Critical Environments</span>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Use Case 1 */}
                        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl flex flex-col items-center text-center hover:bg-slate-900 transition-colors">
                            <div className="w-12 h-12 bg-green-900/20 rounded-lg flex items-center justify-center mb-4 text-green-500 border border-green-900/30">
                                <Factory size={24} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">MRFs & Recycling</h3>
                            <p className="text-slate-500 text-sm">Battery detection, Purity sorting</p>
                        </div>

                        {/* Use Case 2 */}
                        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl flex flex-col items-center text-center hover:bg-slate-900 transition-colors">
                            <div className="w-12 h-12 bg-blue-900/20 rounded-lg flex items-center justify-center mb-4 text-blue-500 border border-blue-900/30">
                                <Settings size={24} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">Scrap Metal</h3>
                            <p className="text-slate-500 text-sm">Gas tank detection, Cylinder sorting</p>
                        </div>

                         {/* Use Case 3 */}
                        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-xl flex flex-col items-center text-center hover:bg-slate-900 transition-colors">
                            <div className="w-12 h-12 bg-purple-900/20 rounded-lg flex items-center justify-center mb-4 text-purple-500 border border-purple-900/30">
                                <Cpu size={24} />
                            </div>
                            <h3 className="text-white font-bold text-lg mb-2">Manufacturing</h3>
                            <p className="text-slate-500 text-sm">Assembly verification, Part counting (Coming Soon)</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer & Lead Capture */}
            <footer className="bg-slate-900 border-t border-slate-800 pt-20 pb-10">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="bg-slate-950 border border-slate-800 p-8 rounded-2xl shadow-2xl mb-16">
                        <h2 className="text-2xl font-bold text-white mb-2">Check Your Eligibility</h2>
                        <p className="text-slate-400 mb-8">See if your facility qualifies for the Sentry Pilot Program.</p>

                        <form className="space-y-4 text-left">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                                <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-orange-500 focus:outline-none" placeholder="John Doe" />
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Facility Type</label>
                                    <select className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-orange-500 focus:outline-none">
                                        <option>MRF (Material Recovery)</option>
                                        <option>Scrap Metal Yard</option>
                                        <option>Municipal Transfer Station</option>
                                        <option>E-Waste Facility</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Estimated Monthly Tonnage</label>
                                    <select className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-orange-500 focus:outline-none">
                                        <option>&lt; 1,000 Tons</option>
                                        <option>1,000 - 5,000 Tons</option>
                                        <option>5,000+ Tons</option>
                                    </select>
                                </div>
                            </div>
                            <button type="button" className="w-full bg-orange-600 text-white font-bold py-4 rounded hover:bg-orange-500 transition-colors uppercase tracking-wide mt-4">
                                Check Eligibility
                            </button>
                        </form>
                    </div>

                    <div className="flex flex-col items-center opacity-60">
                        <p className="text-sm font-medium text-slate-500 uppercase tracking-widest mb-4">Engineered by Alumni From</p>
                        <div className="flex gap-8 items-center grayscale">
                           <span className="text-xl font-bold font-serif text-slate-400">Scale AI</span>
                           <span className="text-xl font-bold font-sans text-slate-400">amazon</span>
                        </div>
                    </div>

                    <div className="mt-20 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600">
                        <div className="flex items-center gap-2 mb-4 md:mb-0">
                            <ShieldAlert size={16} />
                            <span className="font-bold">SENTRY INDUSTRIAL</span>
                        </div>
                        <p>&copy; 2025 Sentry Safety Systems. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

// Custom Icon for the Stop Hand
const HandStopIcon = () => (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500">
        <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
        <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
        <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
    </svg>
);

export default SentryWebsite;
