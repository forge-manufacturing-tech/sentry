import React, { useState } from 'react';
import {
    Cpu,
    Eye,
    Zap,
    Server,
    MessageSquare,
    ShieldCheck,
    Menu,
    X,
    ChevronRight,
    Monitor,
    Cable,
    Usb,
    Network
} from 'lucide-react';

const SentryWebsite = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeIoView, setActiveIoView] = useState('ot'); // 'it' or 'ot'

    return (
        <div className="min-h-screen bg-neutral-950 text-white font-sans selection:bg-amber-500 selection:text-black">

            {/* Navigation */}
            <nav className="fixed w-full z-50 bg-neutral-950/80 backdrop-blur-md border-b border-neutral-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-amber-500 rounded-sm flex items-center justify-center">
                                <Eye className="text-black w-5 h-5" />
                            </div>
                            <span className="font-bold text-xl tracking-tighter">SENTRY</span>
                        </div>

                        <div className="hidden md:block">
                            <div className="ml-10 flex items-baseline space-x-8">
                                <a href="#product" className="hover:text-amber-500 transition-colors">The Hardware</a>
                                <a href="#specs" className="hover:text-amber-500 transition-colors">Specs</a>
                                <a href="#demo" className="hover:text-amber-500 transition-colors">Live Demo</a>
                                <button className="bg-amber-500 text-black px-4 py-2 rounded font-semibold hover:bg-amber-400 transition-colors">
                                    Pre-order
                                </button>
                            </div>
                        </div>

                        <div className="md:hidden">
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white">
                                {isMenuOpen ? <X /> : <Menu />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-neutral-900 border-b border-neutral-800">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <a href="#product" className="block px-3 py-2 text-base font-medium hover:text-amber-500">The Hardware</a>
                            <a href="#specs" className="block px-3 py-2 text-base font-medium hover:text-amber-500">Specs</a>
                            <a href="#demo" className="block px-3 py-2 text-base font-medium hover:text-amber-500">Live Demo</a>
                        </div>
                    </div>
                )}
            </nav>

            {/* Hero Section */}
            <header className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[80vh] flex flex-col justify-center">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://lh3.googleusercontent.com/pw/AP1GczO3QH0KlmGtzMCh0BBJavzWwFiD_aOEsvJ-6cpaZLoNhaguc8CX3o5mK_Z2MyJC5f3C69cTUD5nKosEe1cVobvSPTNKP_LM3nVpzGIoaoFdYjH4ep37vK22STqBGgD_5jETlqSjmjXjZzh3H0fZrNOEeA=w1024-h559-s-no-gm"
                        alt="Sentry Device in Action"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/90 via-neutral-950/80 to-neutral-900"></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/80 backdrop-blur border border-neutral-800 text-amber-500 text-sm font-medium mb-6">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                        </span>
                        Generative AI on the Edge
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight drop-shadow-2xl">
                        The first sensor that <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-500 to-amber-700">
                            thinks like you.
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl text-neutral-300 mb-10 drop-shadow-md">
                        AMD Strix Halo. 128GB Unified VRAM. Integrated Global Shutter Vision.
                        <br className="hidden md:block" /> No Cloud. No Code. Just pure, local intelligence.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="bg-amber-500 text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-amber-400 transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                            Configure Your Sentry
                        </button>
                        <button className="px-8 py-4 rounded-lg font-bold text-lg border border-neutral-500 bg-neutral-950/50 backdrop-blur hover:bg-neutral-900 transition-all flex items-center justify-center gap-2">
                            <Monitor size={20} /> Watch the Reveal
                        </button>
                    </div>
                </div>
            </header>

            {/* The Product Viz - Split I/O Concept */}
            <section id="product" className="py-24 bg-neutral-900 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-16 text-center">
                        <h2 className="text-3xl font-bold mb-4">A Unibody Powerhouse</h2>
                        <p className="text-neutral-400">Designed for the Data Scientist. Built for the Electrician.</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* Interactive Hardware Schematic */}
                        <div className="relative group perspective-1000">
                            <div className="relative bg-neutral-800 rounded-3xl border border-neutral-700 p-8 shadow-2xl transition-all duration-500 transform hover:scale-[1.02]">

                                {/* Device Chassis Representation */}
                                <div className="aspect-[4/3] relative bg-neutral-950 rounded-2xl border border-neutral-800 overflow-hidden flex flex-col">

                                    {/* Top: The Camera & Heatsink */}
                                    <div className="flex-1 bg-gradient-to-br from-neutral-800 to-neutral-900 relative p-6 flex flex-col items-center justify-center border-b border-neutral-800">
                                        {/* Heatsink Fins Pattern */}
                                        <div className="absolute inset-x-0 top-0 h-4 flex justify-between px-8 opacity-30">
                                            {[...Array(20)].map((_, i) => (
                                                <div key={i} className="w-1 h-full bg-black"></div>
                                            ))}
                                        </div>

                                        {/* The Lens */}
                                        <div className="w-32 h-32 rounded-full bg-neutral-950 border-4 border-neutral-700 flex items-center justify-center shadow-2xl ring-1 ring-amber-500/20 relative z-10">
                                            <div className="w-24 h-24 rounded-full bg-neutral-900 border-2 border-neutral-600 flex items-center justify-center overflow-hidden">
                                                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-900 to-purple-900 opacity-60 mix-blend-overlay"></div>
                                                <div className="absolute w-2 h-2 bg-white rounded-full top-6 left-6 blur-[1px]"></div>
                                            </div>
                                            <span className="absolute -bottom-8 text-xs font-mono text-neutral-500">Sony IMX Global Shutter</span>
                                        </div>

                                        <div className="absolute top-6 right-6 flex gap-2">
                                            <span className="px-2 py-1 bg-neutral-950 rounded text-xs text-amber-500 border border-amber-500/30 font-mono">
                                                STRIX HALO INSIDE
                                            </span>
                                        </div>
                                    </div>

                                    {/* Bottom: The Split I/O Deck */}
                                    <div className="h-32 bg-neutral-900 flex">

                                        {/* Side A: IT Ports */}
                                        <div
                                            className={`flex-1 p-4 border-r border-neutral-800 transition-colors cursor-pointer ${activeIoView === 'it' ? 'bg-neutral-800/50' : 'hover:bg-neutral-900'}`}
                                            onClick={() => setActiveIoView('it')}
                                        >
                                            <div className="text-xs text-neutral-500 font-mono mb-2 uppercase tracking-wider">Side A: IT Interface</div>
                                            <div className="flex justify-around items-center h-12">
                                                <div className="group/port flex flex-col items-center gap-1">
                                                    <div className="h-2 w-8 bg-neutral-700 rounded-sm mb-1 group-hover/port:bg-white transition-colors"></div>
                                                    <Usb size={14} className="text-neutral-600" />
                                                </div>
                                                <div className="group/port flex flex-col items-center gap-1">
                                                    <div className="h-6 w-8 bg-neutral-700 rounded-sm mb-1 border-t-4 border-neutral-600 group-hover/port:bg-white transition-colors"></div>
                                                    <Network size={14} className="text-neutral-600" />
                                                </div>
                                                <div className="group/port flex flex-col items-center gap-1">
                                                    <div className="h-2 w-10 bg-neutral-700 rounded-sm mb-1 group-hover/port:bg-white transition-colors"></div>
                                                    <Monitor size={14} className="text-neutral-600" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Side B: OT Ports (Terminal Block) */}
                                        <div
                                            className={`flex-1 p-4 transition-colors cursor-pointer ${activeIoView === 'ot' ? 'bg-neutral-800/50' : 'hover:bg-neutral-900'}`}
                                            onClick={() => setActiveIoView('ot')}
                                        >
                                            <div className="text-xs text-amber-500/80 font-mono mb-2 uppercase tracking-wider">Side B: Industrial Control</div>
                                            <div className="flex items-center justify-center h-12">
                                                {/* Terminal Block Visual */}
                                                <div className="bg-green-700 h-10 w-full rounded-sm flex items-center justify-between px-2 border-b-4 border-neutral-950 shadow-inner">
                                                    {[1, 2, 3, 4, 5, 6].map(pin => (
                                                        <div key={pin} className="w-3 h-3 bg-neutral-300 rounded-full border border-neutral-400 shadow-sm flex items-center justify-center">
                                                            <div className="w-1 h-1 bg-neutral-800 rounded-full"></div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Explainer Text */}
                        <div className="space-y-8">
                            {activeIoView === 'it' ? (
                                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                                    <div className="w-12 h-12 bg-neutral-800 rounded-lg flex items-center justify-center mb-4 text-blue-400">
                                        <Monitor />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Side A: The Data Center</h3>
                                    <p className="text-neutral-400 mb-6 leading-relaxed">
                                        Standard connectivity for debugging and peripherals. Plug in a monitor via HDMI to see the Strix Halo powered desktop environment, or connect via Ethernet for telemetry.
                                    </p>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3 text-sm">
                                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                            <span className="text-white font-mono">1x HDMI 2.1 (4K Output)</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm">
                                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                            <span className="text-white font-mono">2.5 GbE Ethernet</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm">
                                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                                            <span className="text-white font-mono">2x USB 4.0</span>
                                        </li>
                                    </ul>
                                </div>
                            ) : (
                                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                                    <div className="w-12 h-12 bg-neutral-800 rounded-lg flex items-center justify-center mb-4 text-amber-500">
                                        <Cable />
                                    </div>
                                    <h3 className="text-2xl font-bold mb-2">Side B: The Control Loop</h3>
                                    <p className="text-neutral-400 mb-6 leading-relaxed">
                                        No soldering. No dongles. A dedicated, pluggable Phoenix Contact interface handles
                                        power and I/O. Compatible with every PLC from 1980 to today.
                                    </p>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3 text-sm">
                                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                                            <span className="text-white font-mono">Pins 1-2: 12-24V DC Power In</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm">
                                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                                            <span className="text-white font-mono">Pin 3: Opto-Isolated Trigger IN (5V)</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm">
                                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                                            <span className="text-white font-mono">Pin 4: Relay Digital OUT (Pass/Fail)</span>
                                        </li>
                                        <li className="flex items-center gap-3 text-sm">
                                            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                                            <span className="text-white font-mono">Pin 5-6: 0-10V Analog OUT</span>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Feature Grid */}
            <section className="py-24 bg-neutral-950">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 transition-colors group">
                            <Cpu className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">AMD Strix Halo</h3>
                            <p className="text-neutral-400 text-sm leading-relaxed">
                                The most powerful APU ever placed in a sensor. Dedicated NPU and massive GPU cores crush industrial workloads.
                            </p>
                        </div>
                        <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 transition-colors group">
                            <Server className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">128GB Unified VRAM</h3>
                            <p className="text-neutral-400 text-sm leading-relaxed">
                                Run Llama-3-70B or proprietary VLMs entirely on-device. No quantization necessary. No cloud latency.
                            </p>
                        </div>
                        <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-amber-500/50 transition-colors group">
                            <ShieldCheck className="w-10 h-10 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-2">Air-Gapped Security</h3>
                            <p className="text-neutral-400 text-sm leading-relaxed">
                                Your proprietary defect data never leaves the chassis. Full ITAR/defense compliance out of the box.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interactive Demo Section */}
            <section id="demo" className="py-24 bg-neutral-900 border-y border-neutral-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">Don't Code. Just Ask.</h2>
                            <p className="text-lg text-neutral-400 mb-8">
                                Traditional sensors need thousands of labeled images. Sentry needs a conversation.
                                Using the 128GB VRAM, Sentry understands context, allowing you to program subjective quality checks in English.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center shrink-0 border border-neutral-700">1</div>
                                    <p className="text-neutral-300">Connect via HDMI or Web Interface.</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-neutral-800 flex items-center justify-center shrink-0 border border-neutral-700">2</div>
                                    <p className="text-neutral-300">Type your inspection criteria naturally.</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center shrink-0">3</div>
                                    <p className="text-white font-medium">Sentry generates the inspection logic instantly.</p>
                                </div>
                            </div>
                        </div>

                        {/* Chat UI Mockup */}
                        <div className="bg-neutral-950 rounded-xl border border-neutral-800 overflow-hidden shadow-2xl">
                            <div className="bg-neutral-900 px-4 py-3 border-b border-neutral-800 flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="ml-2 text-xs text-neutral-500 font-mono">Sentry OS v2.0 - Local Session</span>
                            </div>

                            <div className="p-6 h-[400px] flex flex-col justify-between font-mono text-sm">
                                <div className="space-y-6">

                                    {/* AI Message */}
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 bg-amber-500/10 rounded flex items-center justify-center shrink-0">
                                            <Zap size={16} className="text-amber-500" />
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-amber-500">Sentry System Ready.</p>
                                            <p className="text-neutral-300">128GB VRAM Allocation: <span className="text-green-500">OK</span></p>
                                            <p className="text-neutral-300">Sensor Stream: <span className="text-green-500">ACTIVE (12MP Global Shutter)</span></p>
                                            <p className="text-neutral-300">How should I inspect this line?</p>
                                        </div>
                                    </div>

                                    {/* User Message */}
                                    <div className="flex gap-4 flex-row-reverse">
                                        <div className="w-8 h-8 bg-neutral-800 rounded flex items-center justify-center shrink-0">
                                            <span className="text-xs">OP</span>
                                        </div>
                                        <div className="bg-neutral-800 p-3 rounded-lg text-neutral-200">
                                            Inspect these wooden panels. Reject any panel that has a knot larger than 2cm, or if the grain direction is horizontal. Darker wood stains are acceptable.
                                        </div>
                                    </div>

                                    {/* AI Processing */}
                                    <div className="flex gap-4">
                                        <div className="w-8 h-8 bg-amber-500/10 rounded flex items-center justify-center shrink-0">
                                            <Zap size={16} className="text-amber-500" />
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-neutral-300">Processing request...</p>
                                            <div className="bg-neutral-900 border border-neutral-800 p-3 rounded text-xs text-neutral-400">
                                                <div>&gt; Loading Wood_Grain_Llama_3_FineTune...</div>
                                                <div>&gt; Calibrating measurement scale...</div>
                                                <div>&gt; Setting Trigger Logic:</div>
                                                <div className="pl-4 text-green-400">IF (Knot_Size &gt; 20mm) OR (Grain_Angle &lt; 45deg) THEN Output_Pin_4 = HIGH</div>
                                            </div>
                                            <p className="text-neutral-300">Configuration loaded. Ready to trigger.</p>
                                        </div>
                                    </div>

                                </div>

                                {/* Input Area */}
                                <div className="mt-4 relative">
                                    <input
                                        type="text"
                                        placeholder="Refine instruction..."
                                        className="w-full bg-neutral-900 border border-neutral-700 rounded p-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                                    />
                                    <button className="absolute right-2 top-2 p-1 bg-amber-500 rounded text-black hover:bg-amber-400">
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Tech Specs */}
            <section id="specs" className="py-24 bg-neutral-950">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold mb-12 text-center">Technical Specifications</h2>

                    <div className="grid md:grid-cols-2 gap-y-12 gap-x-16">
                        <div>
                            <h3 className="text-amber-500 font-mono uppercase text-sm tracking-wider mb-4 border-b border-neutral-800 pb-2">Compute Core</h3>
                            <dl className="space-y-4">
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Processor</dt>
                                    <dd className="font-medium">AMD Strix Halo APU</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Memory</dt>
                                    <dd className="font-medium">128GB LPDDR5X (Unified)</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Storage</dt>
                                    <dd className="font-medium">2TB NVMe Gen5 SSD</dd>
                                </div>
                            </dl>
                        </div>

                        <div>
                            <h3 className="text-amber-500 font-mono uppercase text-sm tracking-wider mb-4 border-b border-neutral-800 pb-2">Integrated Vision</h3>
                            <dl className="space-y-4">
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Sensor</dt>
                                    <dd className="font-medium">12MP Global Shutter CMOS</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Lens Mount</dt>
                                    <dd className="font-medium">Standard C-Mount</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Frame Rate</dt>
                                    <dd className="font-medium">Up to 120fps @ Full Res</dd>
                                </div>
                            </dl>
                        </div>

                        <div>
                            <h3 className="text-amber-500 font-mono uppercase text-sm tracking-wider mb-4 border-b border-neutral-800 pb-2">Industrial I/O (Side B)</h3>
                            <dl className="space-y-4">
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Connector</dt>
                                    <dd className="font-medium">6-pin Phoenix Contact</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Input</dt>
                                    <dd className="font-medium">5V Opto-Isolated Trigger</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Output</dt>
                                    <dd className="font-medium">Digital Relay + Analog (0-10V)</dd>
                                </div>
                            </dl>
                        </div>

                        <div>
                            <h3 className="text-amber-500 font-mono uppercase text-sm tracking-wider mb-4 border-b border-neutral-800 pb-2">Connectivity (Side A)</h3>
                            <dl className="space-y-4">
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Video Out</dt>
                                    <dd className="font-medium">HDMI 2.1</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Network</dt>
                                    <dd className="font-medium">2.5GbE LAN + WiFi 7</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="text-neutral-400">Peripherals</dt>
                                    <dd className="font-medium">2x USB 4.0 Type-C</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-neutral-900 border-t border-neutral-800 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                    <div className="flex items-center gap-2 mb-4 md:mb-0">
                        <div className="w-6 h-6 bg-amber-600 rounded-sm flex items-center justify-center">
                            <Eye className="text-black w-4 h-4" />
                        </div>
                        <span className="font-bold tracking-tighter text-neutral-300">SENTRY</span>
                    </div>
                    <div className="text-neutral-500 text-sm">
                        &copy; 2024 Sentry Industrial Intelligence. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default SentryWebsite;
