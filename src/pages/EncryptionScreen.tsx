import { useState } from 'react';
import Header from '../components/Header';

export default function EncryptionScreen() {
    const [isDecrypted, setIsDecrypted] = useState(false);

    return (
        <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col overflow-x-hidden text-text-main dark:text-white selection:bg-primary selection:text-background-dark">
            {/* Top Navigation */}
            <Header />

            {/* Main Content */}
            <main className="flex-grow flex justify-center py-8 px-4 md:px-10">
                <div className="w-full max-w-[1200px] flex flex-col lg:flex-row gap-8">
                    {/* Left Panel: Interactive Encryption Zone */}
                    <div className="flex-1 flex flex-col gap-8">
                        {/* Heading & Status */}
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <div>
                                <h1 className="text-text-main dark:text-white text-4xl font-black tracking-tight mb-2">Security & Encryption</h1>
                                <p className="text-text-secondary dark:text-text-muted text-base">Manage your mnemonic encryption using WebAuthn PRF key derivation.</p>
                            </div>
                            {/* Chips */}
                            <div className="flex gap-2 flex-wrap">
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 text-xs font-bold uppercase">
                                    <span className="material-symbols-outlined text-sm">enhanced_encryption</span>
                                    AES-GCM-256
                                </span>
                                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase">
                                    <span className="material-symbols-outlined text-sm">fingerprint</span>
                                    Passkey Auth
                                </span>
                            </div>
                        </div>

                        {/* Interactive Card */}
                        <div className="flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark shadow-card dark:shadow-none">
                            {/* Card Header UI */}
                            <div className="h-[280px] bg-white dark:bg-surface-dark relative flex items-center justify-center border-b border-dashed border-border-light dark:border-border-dark">
                                {/* Grid Pattern & Glow */}
                                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
                                <div className="absolute w-[200px] h-[200px] bg-primary/5 rounded-full blur-[60px] pointer-events-none"></div>

                                {/* Central Visual */}
                                <div className="relative group cursor-pointer" onClick={() => setIsDecrypted(!isDecrypted)}>
                                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                                    <div className={`relative z-10 size-24 rounded-2xl bg-gradient-to-br from-white to-gray-50 dark:from-surface-dark dark:to-black border border-border-light dark:border-border-dark flex items-center justify-center shadow-soft transform transition-transform duration-500 ${isDecrypted ? 'rotate-0' : 'rotate-12 group-hover:rotate-0'}`}>
                                        <span className={`material-symbols-outlined text-[40px] transition-colors duration-300 ${isDecrypted ? 'text-primary' : 'text-text-secondary dark:text-text-muted'}`}>
                                            {isDecrypted ? 'lock_open' : 'lock'}
                                        </span>
                                    </div>
                                    {/* Rotating Ring */}
                                    {!isDecrypted && (
                                        <div className="absolute -inset-4 border border-dashed border-primary/30 rounded-full animate-[spin_8s_linear_infinite]"></div>
                                    )}
                                </div>
                            </div>

                            {/* Card Body & Input Area */}
                            <div className="p-8 md:p-10 flex flex-col gap-8 bg-white dark:bg-surface-dark relative">
                                <div className="space-y-6">
                                    <div className="flex flex-col gap-2">
                                        <label className="text-xs font-bold text-text-secondary dark:text-text-muted uppercase tracking-wider pl-1">Encryption Key (Salt)</label>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-14 bg-gray-50 dark:bg-input-bg rounded-xl border border-border-light dark:border-border-dark flex items-center px-4 font-mono text-sm text-text-secondary dark:text-text-muted overflow-hidden relative group hover:border-border-hover dark:hover:border-gray-600 transition-colors">
                                                <span className="truncate">0x76a91c78...2f19</span>
                                                <div className="absolute right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-white/10 rounded-lg text-text-main dark:text-white">
                                                        <span className="material-symbols-outlined text-lg">content_copy</span>
                                                    </button>
                                                </div>
                                            </div>
                                            <button className="h-14 w-14 rounded-xl bg-gray-50 dark:bg-input-bg border border-border-light dark:border-border-dark flex items-center justify-center text-text-main dark:text-white hover:border-primary/50 hover:text-primary transition-colors">
                                                <span className="material-symbols-outlined">refresh</span>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <div className="flex justify-between items-center px-1">
                                            <label className="text-xs font-bold text-text-secondary dark:text-text-muted uppercase tracking-wider">Mnemonic Phrase</label>
                                            <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded border ${isDecrypted ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-primary/10 text-primary border-primary/20'}`}>
                                                {isDecrypted ? 'Decrypted (Unsafe)' : 'AES-GCM Encrypted'}
                                            </span>
                                        </div>
                                        <div className={`w-full min-h-[120px] rounded-2xl p-6 font-mono text-sm leading-relaxed transition-all duration-300 relative overflow-hidden group border ${isDecrypted ? 'bg-red-50/50 dark:bg-red-900/10 text-text-main dark:text-white border-red-200 dark:border-red-900/30' : 'bg-background-dark text-primary border-border-dark'}`}>
                                            {isDecrypted ? (
                                                <div className="grid grid-cols-4 gap-4">
                                                    <span>1. witch</span><span>2. collapse</span><span>3. practice</span><span>4. feed</span>
                                                    <span>5. shame</span><span>6. open</span><span>7. despair</span><span>8. creek</span>
                                                    <span>9. road</span><span>10. again</span><span>11. ice</span><span>12. least</span>
                                                </div>
                                            ) : (
                                                <div className="break-all opacity-60 group-hover:opacity-80 transition-opacity select-all">
                                                    U2FsdGVkX19Vv8pL/G+A3E5Z9...7xX/G+A3E5Z9q2X
                                                    <br />
                                                    9q2XU2FsdGVkX19Vv8pL/G+A3
                                                    <br />
                                                    E5Z9q2X...
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-dashed border-border-light dark:border-border-dark">
                                    <button
                                        className={`w-full h-14 rounded-xl font-bold text-base flex items-center justify-center gap-3 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-lg ${isDecrypted ? 'bg-surface-white dark:bg-surface-dark border-2 border-border-light dark:border-border-dark text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-white/5' : 'bg-primary text-background-dark hover:bg-[#2dc86a] shadow-primary/25'}`}
                                        onClick={() => setIsDecrypted(!isDecrypted)}
                                    >
                                        <span className="material-symbols-outlined text-xl">{isDecrypted ? 'lock' : 'vpn_key'}</span>
                                        {isDecrypted ? 'Lock Vault' : 'Decrypt with Passkey'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Info & Logs */}
                    <div className="w-full lg:w-[380px] flex flex-col gap-6">
                        {/* Device Card */}
                        <div className="p-6 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl shadow-sm">
                            <h3 className="text-text-main dark:text-white font-bold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-text-secondary dark:text-text-muted">devices</span>
                                Active Authenticator
                            </h3>
                            <div className="flex items-center gap-4">
                                <div className="size-12 bg-gray-50 dark:bg-background-dark rounded-full flex items-center justify-center text-text-main dark:text-white text-2xl border border-border-light dark:border-border-dark">
                                    💻
                                </div>
                                <div>
                                    <p className="text-text-main dark:text-white font-bold">MacBook Pro 16"</p>
                                    <p className="text-text-secondary dark:text-text-muted text-xs mt-0.5 flex items-center gap-1">
                                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                                        TouchID / FaceID
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="p-6 bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-2xl shadow-sm flex-grow">
                            <h3 className="text-text-main dark:text-white font-bold mb-6 flex items-center justify-between">
                                <span>Security Logs</span>
                                <span className="text-xs bg-gray-100 dark:bg-background-dark px-2 py-1 rounded text-text-secondary dark:text-text-muted">Live</span>
                            </h3>
                            <div className="space-y-6 relative">
                                <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gray-100 dark:bg-background-dark"></div>
                                {/* Log Item 1 */}
                                <div className="relative pl-6">
                                    <div className="absolute left-0 top-1 size-3.5 bg-green-500 rounded-full border-[3px] border-white dark:border-surface-dark"></div>
                                    <p className="text-sm font-bold text-text-main dark:text-white">Vault Accessed</p>
                                    <p className="text-xs text-text-secondary dark:text-text-muted mt-0.5">Decrypted mnemonics for view</p>
                                    <p className="text-[10px] text-text-secondary dark:text-text-muted mt-2 font-mono">Just now</p>
                                </div>
                                {/* Log Item 2 */}
                                <div className="relative pl-6 opacity-60">
                                    <div className="absolute left-0 top-1 size-3.5 bg-gray-300 dark:bg-gray-600 rounded-full border-[3px] border-white dark:border-surface-dark"></div>
                                    <p className="text-sm font-bold text-text-main dark:text-white">Key Derivation</p>
                                    <p className="text-xs text-text-secondary dark:text-text-muted mt-0.5">Generated new PRF salt</p>
                                    <p className="text-[10px] text-text-secondary dark:text-text-muted mt-2 font-mono">2 mins ago</p>
                                </div>
                                {/* Log Item 3 */}
                                <div className="relative pl-6 opacity-40">
                                    <div className="absolute left-0 top-1 size-3.5 bg-gray-300 dark:bg-gray-600 rounded-full border-[3px] border-white dark:border-surface-dark"></div>
                                    <p className="text-sm font-bold text-text-main dark:text-white">Session Started</p>
                                    <p className="text-xs text-text-secondary dark:text-text-muted mt-0.5">Login via WebAuthn</p>
                                    <p className="text-[10px] text-text-secondary dark:text-text-muted mt-2 font-mono">1 hour ago</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
