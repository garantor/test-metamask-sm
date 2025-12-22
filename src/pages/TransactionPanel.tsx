
import Header from '../components/Header';

export default function TransactionPanel() {

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased overflow-x-hidden min-h-screen flex flex-col font-display selection:bg-primary selection:text-background-dark">
            {/* Nav */}
            <Header />

            <main className="flex-1 w-full p-4 md:p-8 lg:p-12">
                <div className="max-w-[1600px] mx-auto w-full flex flex-col items-center">
                    {/* Hero Text */}
                    <div className="w-full max-w-2xl flex flex-col items-center text-center mb-10 gap-4 animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#29382f] border border-slate-200 dark:border-[#3a4d41] mb-2">
                            <span className="material-symbols-outlined text-primary text-sm">bolt</span>
                            <span className="text-xs font-semibold text-slate-700 dark:text-white uppercase tracking-wide">CCTP Enabled</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">Cross-Chain Transfer</h1>
                        <p className="text-slate-500 dark:text-[#9eb7a8] text-lg max-w-lg">Securely burn and mint assets between networks using Circle's protocol.</p>
                    </div>

                    <div className="flex flex-col xl:flex-row items-start justify-center gap-8 w-full">
                        {/* Left: Transfer Form */}
                        <div className="w-full max-w-[520px] flex-shrink-0 mx-auto xl:mx-0">
                            <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-xl border border-slate-200 dark:border-[#29382f] p-2 relative overflow-visible z-0">
                                <div className="absolute top-4 right-4 z-10 flex gap-2">
                                    <button className="p-2 text-slate-400 dark:text-[#9eb7a8] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#29382f] rounded-full transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">refresh</span>
                                    </button>
                                    <button className="p-2 text-slate-400 dark:text-[#9eb7a8] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#29382f] rounded-full transition-colors">
                                        <span className="material-symbols-outlined text-[20px]">tune</span>
                                    </button>
                                </div>
                                <div className="flex flex-col gap-1 p-4 md:p-6">
                                    {/* From Network */}
                                    <div className="flex flex-col gap-3">
                                        <div className="flex justify-between items-end px-1">
                                            <label className="text-sm font-semibold text-slate-500 dark:text-[#9eb7a8]">From Network</label>
                                            <span className="text-xs text-slate-500 dark:text-[#9eb7a8]">Balance: <span className="text-slate-900 dark:text-white font-mono">14,203.50 USDC</span></span>
                                        </div>
                                        <div className="bg-slate-50 dark:bg-input-bg rounded-xl p-4 flex items-center justify-between border border-transparent hover:border-[#38e07b]/30 transition-colors cursor-pointer group">
                                            <div className="flex items-center gap-3">
                                                <div className="size-10 rounded-full bg-[#627eea] flex items-center justify-center text-white font-bold text-lg">
                                                    <svg fill="none" height="20" viewBox="0 0 32 32" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M15.925 23.96L15.935 23.948L11.896 18.026L15.925 23.96ZM16.072 23.969L20.104 18.026L16.072 23.969ZM16.002 16.852L11.895 18.025L16.002 23.962L20.106 18.025L16.002 16.852ZM11.895 18.025L15.999 11.234L20.105 18.025L11.895 18.025Z" fill="white" stroke="white" strokeWidth="2"></path></svg>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-lg font-bold text-slate-900 dark:text-white leading-none">Ethereum</span>
                                                    <span className="text-xs text-slate-500 dark:text-[#9eb7a8]">Mainnet</span>
                                                </div>
                                            </div>
                                            <span className="material-symbols-outlined text-slate-400 dark:text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white transition-colors">expand_more</span>
                                        </div>
                                    </div>

                                    {/* Swap Icon */}
                                    <div className="relative h-6 w-full flex items-center justify-center my-1">
                                        <div className="absolute inset-0 flex items-center">
                                            <div className="w-full border-t border-slate-200 dark:border-[#29382f]"></div>
                                        </div>
                                        <button className="relative z-10 bg-slate-100 dark:bg-[#122017] border-4 border-white dark:border-surface-dark rounded-full p-2 text-slate-500 dark:text-[#9eb7a8] hover:text-primary hover:scale-110 transition-all shadow-sm">
                                            <span className="material-symbols-outlined text-[20px]">swap_vert</span>
                                        </button>
                                    </div>

                                    {/* To Network */}
                                    <div className="flex flex-col gap-3">
                                        <div className="flex justify-between items-end px-1">
                                            <label className="text-sm font-semibold text-slate-500 dark:text-[#9eb7a8]">To Network</label>
                                        </div>
                                        <div className="bg-slate-50 dark:bg-input-bg rounded-xl p-4 flex items-center justify-between border border-transparent hover:border-[#38e07b]/30 transition-colors cursor-pointer group">
                                            <div className="flex items-center gap-3">
                                                <div className="size-10 rounded-full bg-[#e84142] flex items-center justify-center text-white font-bold text-lg">
                                                    <svg fill="none" height="20" viewBox="0 0 32 32" width="20" xmlns="http://www.w3.org/2000/svg"><path d="M28 16L16 28L4 16L16 4L28 16Z" fill="white"></path></svg>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-lg font-bold text-slate-900 dark:text-white leading-none">Avalanche</span>
                                                    <span className="text-xs text-slate-500 dark:text-[#9eb7a8]">C-Chain</span>
                                                </div>
                                            </div>
                                            <span className="material-symbols-outlined text-slate-400 dark:text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white transition-colors">expand_more</span>
                                        </div>
                                    </div>

                                    {/* Amount Input */}
                                    <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-input-bg border border-slate-200 dark:border-[#3a4d41] focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                                        <div className="flex justify-between mb-2">
                                            <label className="text-sm text-slate-500 dark:text-[#9eb7a8]">You Send</label>
                                            <button className="text-xs font-bold text-primary hover:text-primary/80 uppercase tracking-wide">Max</button>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <input className="w-full bg-transparent border-none p-0 text-3xl font-bold text-slate-900 dark:text-white focus:ring-0 placeholder:text-slate-300 dark:placeholder:text-[#4b5e54] font-mono appearance-none focus:outline-none" placeholder="0.00" type="number" />
                                            <div className="flex items-center gap-2 bg-white dark:bg-[#1c2620] py-1.5 px-3 rounded-full shadow-sm">
                                                <div className="size-6 rounded-full bg-[#2775ca]"></div>
                                                <span className="font-bold text-slate-900 dark:text-white">USDC</span>
                                                <span className="material-symbols-outlined text-sm text-slate-400">expand_more</span>
                                            </div>
                                        </div>
                                        <div className="mt-2 text-xs text-slate-400 dark:text-[#6c8577] font-mono">≈ $0.00 USD</div>
                                    </div>

                                    {/* Quote Summary */}
                                    <div className="mt-4 flex flex-col gap-2 p-3 rounded-lg border border-slate-100 dark:border-[#29382f]">
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-[#9eb7a8]">Estimated Time</span>
                                            <span className="font-medium text-slate-900 dark:text-white">~15 mins</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-[#9eb7a8]">Network Fee</span>
                                            <span className="font-medium text-slate-900 dark:text-white font-mono">0.004 ETH</span>
                                        </div>
                                        <div className="flex justify-between items-center text-sm">
                                            <span className="text-slate-500 dark:text-[#9eb7a8]">Bridge Fee</span>
                                            <span className="font-medium text-primary font-mono">0.00 USDC</span>
                                        </div>
                                    </div>

                                    {/* Action Button */}
                                    <button
                                        className="mt-6 w-full py-4 rounded-xl bg-primary hover:bg-[#2dc86a] text-[#111714] font-bold text-lg transition-all transform active:scale-[0.98] shadow-[0_0_20px_rgba(56,224,123,0.3)] flex items-center justify-center gap-3 group"
                                    >
                                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">fingerprint</span>
                                        <span>Simulate CCTP Transfer</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right: Active Simulation (Always Visible) */}
                        <div className="w-full max-w-[520px] xl:max-w-[440px] flex-shrink-0 mx-auto xl:mx-0 animate-fade-in-up">
                            <div className="sticky top-28">
                                <h3 className="text-slate-900 dark:text-white font-bold mb-4 px-2 flex items-center justify-between">
                                    Active Simulations
                                    <span className="text-xs bg-slate-100 dark:bg-[#29382f] px-2 py-1 rounded text-slate-500">1 Processing</span>
                                </h3>
                                <div className="bg-white dark:bg-[#1c2620] border border-slate-200 dark:border-[#29382f] rounded-2xl p-5 shadow-lg">
                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-6 pb-4 border-b border-slate-100 dark:border-[#29382f]">
                                        <div className="flex flex-col">
                                            <span className="text-xs text-slate-500 dark:text-[#9eb7a8] font-mono mb-1">Tx ID: #8291...32a</span>
                                            <span className="text-slate-900 dark:text-white font-bold text-lg">Bridging 500.00 USDC</span>
                                            <span className="text-xs text-slate-400 mt-1">Started 1 min ago</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-yellow-500/10 px-3 py-1.5 rounded-full border border-yellow-500/20">
                                            <span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></span>
                                            <span className="text-xs font-bold text-yellow-500 uppercase tracking-wide">Processing</span>
                                        </div>
                                    </div>

                                    {/* Timeline */}
                                    <div className="relative flex flex-col gap-8 pl-3 pb-2">
                                        <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-100 dark:bg-[#29382f] -z-0"></div>

                                        {/* Step 1 */}
                                        <div className="flex gap-4 z-10 relative">
                                            <div className="size-8 rounded-full bg-primary flex items-center justify-center text-[#111714] shadow-[0_0_10px_rgba(56,224,123,0.4)] shrink-0">
                                                <span className="material-symbols-outlined text-lg font-bold">check</span>
                                            </div>
                                            <div className="flex flex-col pt-0.5">
                                                <span className="text-sm font-bold text-slate-900 dark:text-white">Lock Assets on Ethereum</span>
                                                <span className="text-xs text-primary mt-0.5 font-medium">Confirmed • Block 18293021</span>
                                            </div>
                                        </div>

                                        {/* Step 2 */}
                                        <div className="flex gap-4 z-10 relative">
                                            <div className="size-8 rounded-full bg-white dark:bg-[#1c2620] border-2 border-primary flex items-center justify-center text-primary relative shrink-0">
                                                <span className="absolute inset-0 rounded-full animate-ping bg-primary/20"></span>
                                                <span className="material-symbols-outlined text-lg animate-spin">sync</span>
                                            </div>
                                            <div className="flex flex-col pt-0.5">
                                                <span className="text-sm font-bold text-slate-900 dark:text-white">Burn & Mint via CCTP</span>
                                                <span className="text-xs text-slate-500 dark:text-[#9eb7a8] mt-0.5">Waiting for Circle attestation...</span>
                                            </div>
                                        </div>

                                        {/* Step 3 */}
                                        <div className="flex gap-4 z-10 relative opacity-40">
                                            <div className="size-8 rounded-full bg-slate-100 dark:bg-[#29382f] flex items-center justify-center text-slate-500 dark:text-[#9eb7a8] border border-slate-200 dark:border-[#3a4d41] shrink-0">
                                                <span className="text-xs font-bold">3</span>
                                            </div>
                                            <div className="flex flex-col pt-0.5">
                                                <span className="text-sm font-medium text-slate-500 dark:text-[#9eb7a8]">Deposit to Avalanche</span>
                                                <span className="text-xs text-slate-600 dark:text-[#6c8577] mt-0.5">Est. 2 mins remaining</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
