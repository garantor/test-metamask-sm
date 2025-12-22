
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { usePasskeyRegistration } from '../hooks/usePasskeyRegistration';

export default function LandingPage() {
    const navigate = useNavigate();
    const { register } = usePasskeyRegistration();
    const [isCreating, setIsCreating] = useState(false);

    const handleCreatePasskey = async () => {
        setIsCreating(true);
        // Simulate a username for the demo
        const result = await register("user_" + Math.random().toString(36).slice(2, 8));

        if (result) {
            // Navigate to encryption screen with the result
            navigate('/encryption', { state: { credential: result, isNew: true } });
        }
        setIsCreating(false);
    };

    return (
        <div className="min-h-screen flex flex-col bg-background dark:bg-background-dark font-display text-text-main dark:text-white antialiased overflow-x-hidden selection:bg-primary selection:text-white">
            {/* Header */}
            <Header />

            <main className="flex-grow flex flex-col items-center justify-center px-4 py-12 relative">
                {/* Background Gradients */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-primary/5 to-transparent pointer-events-none -z-10"></div>
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

                <div className="max-w-5xl w-full flex flex-col gap-12 sm:gap-20">
                    {/* Hero Section */}
                    <div className="flex flex-col items-center text-center gap-6 relative">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                            <span className="material-symbols-outlined text-sm">security</span>
                            ERC-4337 Compliant
                        </div>
                        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-[1.1] tracking-tight max-w-4xl mx-auto text-transparent bg-clip-text bg-gradient-to-b from-slate-900 to-slate-600 dark:from-white dark:to-white/60">
                            Secure Your <br className="hidden sm:block" /> Smart Account
                        </h1>
                        <p className="text-lg sm:text-xl text-text-secondary dark:text-[#9eb7a8] max-w-2xl mx-auto leading-relaxed">
                            Create a WebAuthn passkey to generate your encrypted vault. <br className="hidden sm:block" />
                            No seed phrases required. Biometric security built-in.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 w-full justify-center">
                            <button
                                onClick={handleCreatePasskey}
                                disabled={isCreating}
                                className="relative flex h-14 min-w-[200px] items-center justify-center gap-2 overflow-hidden rounded-full bg-primary px-8 text-white dark:text-background-dark text-base font-bold shadow-neon hover:scale-105 transition-transform disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                {isCreating ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white dark:text-background-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Creating...</span>
                                    </>
                                ) : (
                                    <>
                                        <span className="material-symbols-outlined">add_moderator</span>
                                        <span>Create Passkey</span>
                                    </>
                                )}
                            </button>
                            <button className="flex h-14 min-w-[200px] items-center justify-center gap-2 rounded-full bg-white dark:bg-surface-dark border border-border dark:border-border-dark px-8 text-text-main dark:text-white text-base font-medium hover:bg-surface-accent dark:hover:bg-white/5 transition-colors shadow-sm">
                                <span>Learn More</span>
                            </button>
                        </div>

                        {/* Floating Biometric Mockup (Visual Interest) */}
                        <div className="hidden lg:block absolute right-[-80px] top-[50%] -translate-y-[50%] w-[280px] bg-[#2C2E] rounded-[24px] shadow-modal border border-white/10 p-6 rotate-6 opacity-80 hover:opacity-100 hover:rotate-0 transition-all duration-500 cursor-default">
                            <div className="flex flex-col items-center gap-6 text-center">
                                <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 animate-pulse">
                                    <span className="material-symbols-outlined text-[40px]">face</span>
                                </div>
                                <div className="space-y-1">
                                    <h3 className="text-white font-medium text-lg">Verify Identity</h3>
                                    <p className="text-gray-400 text-sm">Use FaceID to create passkey</p>
                                </div>
                                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                                    <div className="w-2/3 h-full bg-blue-500 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Status Dashboard & Info Grid */}
                    <div className="grid lg:grid-cols-2 gap-6 w-full">
                        {/* Status Timeline Card */}
                        <div className="flex flex-col bg-white dark:bg-surface-dark border border-border dark:border-border-dark rounded-xl p-8 shadow-sm">
                            <div className="flex items-center justify-between mb-8">
                                <h3 className="text-xl font-bold text-text-main dark:text-white flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">dns</span>
                                    Account Status
                                </h3>
                                <span className="px-2 py-1 rounded bg-green-500/20 text-green-600 dark:text-green-400 text-xs font-bold">LIVE NETWORK</span>
                            </div>
                            <div className="flex gap-4 relative">
                                <div className="absolute left-[13px] top-[10px] bottom-0 w-0.5 bg-border dark:bg-border-dark"></div>
                                <div className="flex flex-col gap-8">
                                    <div className="flex gap-4 relative z-10">
                                        <div className="w-7 h-7 rounded-full bg-primary border-4 border-white dark:border-surface-dark shadow-sm"></div>
                                        <div>
                                            <p className="text-sm font-bold text-text-main dark:text-white">Smart Account Deployed</p>
                                            <p className="text-xs text-text-secondary dark:text-[#9eb7a8]">0x2A9...8f31 • Base Sepolia</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 relative z-10">
                                        <div className="w-7 h-7 rounded-full bg-blue-500 border-4 border-white dark:border-surface-dark shadow-sm"></div>
                                        <div>
                                            <p className="text-sm font-bold text-text-main dark:text-white">WebAuthn Signer Active</p>
                                            <p className="text-xs text-text-secondary dark:text-[#9eb7a8]">Secured by TouchID</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 relative z-10">
                                        <div className="w-7 h-7 rounded-full bg-white dark:bg-surface-dark border-4 border-gray-200 dark:border-border-dark shadow-sm animate-pulse"></div>
                                        <div>
                                            <p className="text-sm font-bold text-text-secondary dark:text-white/50">Listening for Bundler...</p>
                                            <p className="text-xs text-text-secondary dark:text-[#9eb7a8]/50">Waiting for UserOp</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-border dark:border-border-dark hover:border-primary/50 transition-colors group cursor-pointer shadow-sm">
                                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 mb-4 group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined text-2xl">key</span>
                                </div>
                                <h4 className="font-bold text-text-main dark:text-white text-lg">Key Management</h4>
                                <p className="text-sm text-text-secondary dark:text-[#9eb7a8] mt-1">Rotate keys and manage guardians</p>
                            </div>
                            <div className="bg-white dark:bg-surface-dark p-6 rounded-xl border border-border dark:border-border-dark hover:border-primary/50 transition-colors group cursor-pointer shadow-sm">
                                <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500 mb-4 group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined text-2xl">account_balance_wallet</span>
                                </div>
                                <h4 className="font-bold text-text-main dark:text-white text-lg">Assets</h4>
                                <p className="text-sm text-text-secondary dark:text-[#9eb7a8] mt-1">View token balances and NFTs</p>
                            </div>
                            <div className="col-span-2 bg-gradient-to-r from-primary to-emerald-600 p-6 rounded-xl text-white relative overflow-hidden group cursor-pointer shadow-lg shadow-primary/20">
                                <div className="absolute right-0 top-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <span className="material-symbols-outlined text-8xl">rocket_launch</span>
                                </div>
                                <h4 className="font-bold text-xl relative z-10">Launch App</h4>
                                <p className="text-white/90 mt-1 relative z-10 max-w-[80%]">Access functionality directly via dashboard</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
