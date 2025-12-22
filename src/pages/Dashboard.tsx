
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';

export default function Dashboard() {
    const navigate = useNavigate();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col overflow-x-hidden selection:bg-primary selection:text-background-dark">
            {/* Header */}
            <Header />

            <main className="flex-1 flex justify-center py-8 px-4 sm:px-6 lg:px-8">
                <div className="w-full max-w-[1100px] flex flex-col gap-8">
                    {/* Page Title */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">Dashboard</h1>
                        <p className="text-slate-500 dark:text-[#9eb7a8] text-base font-normal">Manage your identity, keys, and assets securely.</p>
                    </div>

                    {/* Top Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Master Account Card */}
                        <div className="lg:col-span-2 bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#29382f] rounded-xl p-6 sm:p-8 flex flex-col relative overflow-hidden group shadow-soft dark:shadow-none">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                                <span className="material-symbols-outlined text-9xl text-slate-900 dark:text-white">encrypted</span>
                            </div>
                            <div className="flex flex-col md:flex-row gap-8 items-start relative z-10 w-full h-full">
                                {/* Profile Left */}
                                <div className="flex flex-col items-center md:items-start gap-4 min-w-max">
                                    <div className="relative">
                                        <div
                                            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-24 w-24 border-4 border-white dark:border-[#29382f] shadow-lg"
                                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8jTTvnxc_ODRhi-5ylsWT4rEY2LYVjD_aJ0ZoTGye_Ug7IiWG2WhzkHANXDEK6EDtt30tvy5B775K1PP6oYX3CgdUsZdspU-5PBSnB55R8fvjYkCzp7mQ0f2xedOFgaJKaRTdCRz-HCrw96aiXp2nNtQ3FT56nsRRJRD5eFK9WpYl1k5YoGNR2so7iWI1vy3FIO3JVCFCfqI0mzkhaBZOtGZrFn7IOHcM0CNn3JFnbTRi5Qd0nxgo-GWABnAy6ZHph9IyVQS2VPU')" }}
                                        ></div>
                                        <div className="absolute -bottom-1 -right-1 bg-white dark:bg-[#29382f] rounded-full p-1 shadow-sm border border-slate-200 dark:border-[#3a4d41]">
                                            <span className="material-symbols-outlined text-primary text-xl">verified_user</span>
                                        </div>
                                    </div>
                                    <div className="text-center md:text-left space-y-1">
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Master Account</h3>
                                        <p className="text-sm text-slate-500 dark:text-[#9eb7a8] font-medium">v2.1 • <span className="text-primary">Active</span></p>
                                    </div>
                                    <div className="bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-base">fingerprint</span>
                                        <span className="text-xs font-bold text-primary uppercase tracking-wide">Passkey Linked</span>
                                    </div>
                                </div>

                                {/* Keys Right */}
                                <div className="flex-1 w-full flex flex-col justify-center h-full pt-4 md:pt-0">
                                    <div className="flex items-center justify-between mb-4 px-1">
                                        <h4 className="text-xs font-bold text-slate-500 dark:text-[#9eb7a8] uppercase tracking-wider">Multi-Chain Keys</h4>
                                        <button className="text-primary hover:text-primary/80 text-xs font-bold flex items-center gap-1 transition-colors">
                                            <span className="material-symbols-outlined text-sm">add_circle</span>
                                            Add Chain
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                                        {/* ETH */}
                                        <div className="group flex items-center justify-between p-3 bg-white dark:bg-[#1c2620] border border-slate-200 dark:border-[#3a4d41] rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-primary/30 transition-all cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-[#29382f] flex items-center justify-center border border-slate-200 dark:border-[#3a4d41] text-slate-600 dark:text-white font-bold text-[10px] tracking-tight">ETH</div>
                                                <div>
                                                    <div className="text-[10px] font-bold text-slate-500 dark:text-[#9eb7a8] uppercase">Ethereum</div>
                                                    <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white">0x71C...9A23</div>
                                                </div>
                                            </div>
                                            <button className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-white p-1.5 hover:bg-slate-100 dark:hover:bg-[#29382f] rounded-lg transition-colors">
                                                <span className="material-symbols-outlined text-lg">content_copy</span>
                                            </button>
                                        </div>
                                        {/* SOL */}
                                        <div className="group flex items-center justify-between p-3 bg-white dark:bg-[#1c2620] border border-slate-200 dark:border-[#3a4d41] rounded-xl shadow-sm hover:shadow-md hover:border-purple-300 dark:hover:border-purple-500/50 transition-all cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center border border-purple-100 dark:border-purple-800 text-purple-600 dark:text-purple-400 font-bold text-[10px] tracking-tight">SOL</div>
                                                <div>
                                                    <div className="text-[10px] font-bold text-purple-500 dark:text-purple-400 uppercase">Solana</div>
                                                    <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white">BnW...jK8</div>
                                                </div>
                                            </div>
                                            <button className="text-slate-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 p-1.5 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors">
                                                <span className="material-symbols-outlined text-lg">content_copy</span>
                                            </button>
                                        </div>
                                        {/* BTC */}
                                        <div className="group flex items-center justify-between p-3 bg-white dark:bg-[#1c2620] border border-slate-200 dark:border-[#3a4d41] rounded-xl shadow-sm hover:shadow-md hover:border-orange-300 dark:hover:border-orange-500/50 transition-all cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center border border-orange-100 dark:border-orange-800 text-orange-600 dark:text-orange-400">
                                                    <span className="material-symbols-outlined text-xl">currency_bitcoin</span>
                                                </div>
                                                <div>
                                                    <div className="text-[10px] font-bold text-orange-500 dark:text-orange-400 uppercase">Bitcoin</div>
                                                    <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white">bc1q...39k</div>
                                                </div>
                                            </div>
                                            <button className="text-slate-400 group-hover:text-orange-600 dark:group-hover:text-orange-400 p-1.5 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg transition-colors">
                                                <span className="material-symbols-outlined text-lg">content_copy</span>
                                            </button>
                                        </div>
                                        {/* XLM */}
                                        <div className="group flex items-center justify-between p-3 bg-white dark:bg-[#1c2620] border border-slate-200 dark:border-[#3a4d41] rounded-xl shadow-sm hover:shadow-md hover:border-gray-300 dark:hover:border-white/30 transition-all cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-[#29382f] flex items-center justify-center border border-gray-200 dark:border-[#3a4d41] text-gray-700 dark:text-white font-bold text-[10px] tracking-tight">XLM</div>
                                                <div>
                                                    <div className="text-[10px] font-bold text-gray-500 dark:text-[#9eb7a8] uppercase">Stellar</div>
                                                    <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-white">GBS...2J9</div>
                                                </div>
                                            </div>
                                            <button className="text-slate-400 group-hover:text-gray-700 dark:group-hover:text-white p-1.5 hover:bg-gray-100 dark:hover:bg-[#29382f] rounded-lg transition-colors">
                                                <span className="material-symbols-outlined text-lg">content_copy</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Portfolio Card */}
                        <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#29382f] rounded-xl p-6 flex flex-col justify-center gap-4 relative overflow-hidden shadow-soft dark:shadow-none">
                            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
                            <div>
                                <p className="text-slate-500 dark:text-[#9eb7a8] text-sm font-medium uppercase tracking-wider mb-1">Total Portfolio Value</p>
                                <div className="flex items-baseline gap-2">
                                    <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">$12,450.00</h2>
                                </div>
                                <div className="flex items-center gap-1 text-primary mt-2 bg-primary/10 w-fit px-2 py-1 rounded-lg border border-primary/10">
                                    <span className="material-symbols-outlined text-lg">trending_up</span>
                                    <span className="text-sm font-bold">+2.4%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Actions */}
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white px-2">Actions</h3>
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => navigate('/transaction')}
                                    className="group flex w-full cursor-pointer items-center justify-between overflow-hidden rounded-xl h-20 px-6 bg-primary text-[#122017] hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20"
                                >
                                    <div className="flex flex-col items-start">
                                        <span className="text-lg font-bold leading-none">Create Transaction</span>
                                        <span className="text-sm font-medium opacity-90 mt-1">Send, Swap, or Bridge</span>
                                    </div>
                                    <div className="bg-white/20 rounded-full p-2 group-hover:bg-white/30 transition-colors">
                                        <span className="material-symbols-outlined text-3xl">swap_horiz</span>
                                    </div>
                                </button>
                                <div className="grid grid-cols-2 gap-3">
                                    <button className="flex flex-col items-center justify-center gap-2 rounded-xl h-32 bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#29382f] hover:border-primary/50 hover:bg-slate-50 dark:hover:bg-[#1c2620] transition-all group shadow-sm">
                                        <span className="material-symbols-outlined text-3xl text-slate-900 dark:text-white group-hover:text-primary transition-colors">key</span>
                                        <span className="text-sm font-bold text-slate-900 dark:text-white">View Keys</span>
                                    </button>
                                    <button className="relative flex flex-col items-center justify-center gap-2 rounded-xl h-32 bg-slate-50 dark:bg-[#1c2620]/50 border border-slate-200 dark:border-[#29382f] opacity-75 cursor-not-allowed overflow-hidden">
                                        <div className="absolute inset-0 bg-white/60 dark:bg-[#122017]/60 z-10 flex items-center justify-center backdrop-blur-[1px]">
                                            <span className="material-symbols-outlined text-2xl text-slate-500 dark:text-[#9eb7a8]">lock</span>
                                        </div>
                                        <span className="material-symbols-outlined text-3xl text-slate-500 dark:text-[#9eb7a8]">file_upload</span>
                                        <span className="text-sm font-bold text-slate-500 dark:text-[#9eb7a8]">Export Mnemonic</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Recent Events */}
                        <div className="lg:col-span-2 flex flex-col gap-4">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Events</h3>
                                <button className="text-primary text-sm font-bold hover:underline">View All</button>
                            </div>
                            <div className="bg-white dark:bg-surface-dark border border-slate-200 dark:border-[#29382f] rounded-xl overflow-hidden flex flex-col shadow-soft dark:shadow-none">
                                {/* Event 1 */}
                                <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-[#29382f] hover:bg-slate-50 dark:hover:bg-[#1c2620] transition-colors group cursor-default">
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <span className="material-symbols-outlined">fingerprint</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <p className="text-slate-900 dark:text-white font-medium">Passkey Verified</p>
                                            <p className="text-slate-500 dark:text-[#9eb7a8] text-sm">Authentication successful via macOS TouchID</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-500 dark:text-[#9eb7a8] text-sm font-medium">Just now</p>
                                    </div>
                                </div>
                                {/* Event 2 */}
                                <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-[#29382f] hover:bg-slate-50 dark:hover:bg-[#1c2620] transition-colors group cursor-default">
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                            <span className="material-symbols-outlined">contract_edit</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <p className="text-slate-900 dark:text-white font-medium">Contract Interaction</p>
                                            <p className="text-slate-500 dark:text-[#9eb7a8] text-sm">Approved USDT Spend on Uniswap</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-500 dark:text-[#9eb7a8] text-sm font-medium">2 hrs ago</p>
                                    </div>
                                </div>
                                {/* Event 3 */}
                                <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-[#29382f] hover:bg-slate-50 dark:hover:bg-[#1c2620] transition-colors group cursor-default">
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-orange-600 dark:text-orange-400">
                                            <span className="material-symbols-outlined">vpn_key</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <p className="text-slate-900 dark:text-white font-medium">Key Rotation</p>
                                            <p className="text-slate-500 dark:text-[#9eb7a8] text-sm">PRF Key derivation updated</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-500 dark:text-[#9eb7a8] text-sm font-medium">1 day ago</p>
                                    </div>
                                </div>
                                {/* Event 4 */}
                                <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-[#1c2620] transition-colors group cursor-default">
                                    <div className="flex items-center gap-4">
                                        <div className="size-10 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center text-green-600 dark:text-green-400">
                                            <span className="material-symbols-outlined">deployed_code</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <p className="text-slate-900 dark:text-white font-medium">Smart Account Deployed</p>
                                            <p className="text-slate-500 dark:text-[#9eb7a8] text-sm">Initial setup complete</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-slate-500 dark:text-[#9eb7a8] text-sm font-medium">2 days ago</p>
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
