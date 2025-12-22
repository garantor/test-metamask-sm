
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import { useLocation } from 'react-router-dom';
import { generateMnemonic, english } from 'viem/accounts';
import { usePasskeyRetrieval } from '../hooks/usePasskeyRetrieval';

export default function EncryptionScreen() {
    const location = useLocation();
    const { retrieve } = usePasskeyRetrieval();

    // State
    const [isDecrypted, setIsDecrypted] = useState(false);
    const [encryptionKey, setEncryptionKey] = useState("");
    const [mnemonic, setMnemonic] = useState("");
    const [hasGenerated, setHasGenerated] = useState(false);

    // 0: Initial, 1: Mnemonic Ready, 2: PRF/Auth, 3: Key Derived, 4: Encrypted (Complete)
    const [activeStep, setActiveStep] = useState(0);
    const [isEncrypting, setIsEncrypting] = useState(false);

    useEffect(() => {
        if (location.state?.credential) {
            // New registration flow
            setIsDecrypted(true);
            const prf = location.state.credential.prfValue;
            if (prf) {
                setEncryptionKey(prf);
                setActiveStep(4); // Assume complete if coming from immediate registration in this demo
            }
        }
    }, [location.state]);

    const handleGenerateMnemonic = () => {
        const newMnemonic = generateMnemonic(english);
        setMnemonic(newMnemonic);
        setIsDecrypted(true); // Show it initially so they can see it generated
        setHasGenerated(true);
        setActiveStep(1);
    };

    const handleEncryptAndSave = async () => {
        setIsEncrypting(true);

        // Step 1: Trigger WebAuthn (Simulated by hook)
        setActiveStep(2); // Highlight "WebAuthn PRF"
        const result = await retrieve("localhost"); // Mock RPID

        if (result && result.prfValue) {
            // Step 2: Key Derivation
            setTimeout(() => {
                setEncryptionKey(result.prfValue);
                setActiveStep(3); // Highlight "Key Derivation"

                // Step 3: Encryption
                setTimeout(() => {
                    setIsDecrypted(false); // Lock the vault
                    setActiveStep(4); // Highlight "AES-GCM" -> Done
                    setIsEncrypting(false);
                }, 800);
            }, 800);
        } else {
            setIsEncrypting(false);
        }
    };

    // Helper to determine step opacity/active state
    const getStepClass = (stepIndex: number) => {
        // Steps in sidebar correspond to logic states 2, 3, 4
        // Sidebar Step 1 (PRF) -> Logic State 2
        // Sidebar Step 2 (Key) -> Logic State 3
        // Sidebar Step 3 (AES) -> Logic State 4
        const targetState = stepIndex + 1;
        if (activeStep >= targetState) return "opacity-100 scale-105 transition-all duration-300";
        return "opacity-40 grayscale transition-all duration-300";
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex flex-col overflow-x-hidden text-slate-900 dark:text-white selection:bg-primary selection:text-background-dark">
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
                                <h1 className="text-4xl font-black tracking-tight mb-2 text-slate-900 dark:text-white">Security & Encryption</h1>
                                <p className="text-slate-500 dark:text-[#9eb7a8] text-base">Manage your mnemonic encryption using WebAuthn PRF key derivation.</p>
                            </div>
                            {/* Chips */}
                            <div className="flex gap-2 flex-wrap">
                                <div className="flex h-8 items-center gap-x-2 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-primary/20 pl-2 pr-4 shadow-sm dark:shadow-[0_0_15px_-5px_rgba(56,224,123,0.3)]">
                                    <span className="material-symbols-outlined text-primary text-[18px]">check_circle</span>
                                    <p className="text-slate-700 dark:text-white text-xs font-bold uppercase tracking-wider">Wallet Connected</p>
                                </div>
                                <div className={`flex h-8 items-center gap-x-2 rounded-full border pl-2 pr-4 transition-colors ${activeStep === 4 ? 'bg-white dark:bg-surface-dark border-slate-200 dark:border-primary/20 shadow-sm' : 'bg-transparent border-slate-300 dark:border-slate-700 opacity-50'}`}>
                                    <span className={`material-symbols-outlined text-[18px] ${activeStep === 4 ? 'text-primary' : 'text-slate-400'}`}>lock</span>
                                    <p className={`text-xs font-bold uppercase tracking-wider ${activeStep === 4 ? 'text-slate-700 dark:text-white' : 'text-slate-400'}`}>Encryption Active</p>
                                </div>
                            </div>
                        </div>

                        {/* Main Card */}
                        <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-6 md:p-8 border border-slate-200 dark:border-[#29382f] shadow-xl relative overflow-hidden group">
                            {/* Decorational background glow */}
                            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

                            <div className="flex flex-col gap-8 relative z-10">
                                {/* PRF Hash Field */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-900 dark:text-white text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary text-lg">key</span>
                                        PRF Key Derivation (WebAuthn)
                                    </label>
                                    <div className="flex w-full items-center rounded-xl overflow-hidden border border-slate-200 dark:border-[#29382f] bg-slate-50 dark:bg-[#111714] focus-within:border-primary/50 transition-colors shadow-inner">
                                        <input
                                            className="flex-1 bg-transparent text-slate-500 dark:text-[#9eb7a8] font-mono text-base p-4 border-none focus:ring-0 w-full outline-none placeholder:text-slate-300 dark:placeholder:text-white/20"
                                            readOnly
                                            value={encryptionKey}
                                            placeholder="Not generated yet..."
                                        />
                                        <button className="p-4 text-slate-400 dark:text-[#9eb7a8] hover:text-slate-900 dark:hover:text-white transition-colors border-l border-slate-200 dark:border-[#29382f] flex items-center justify-center bg-white/50 dark:bg-surface-dark/50">
                                            <span className="material-symbols-outlined">content_copy</span>
                                        </button>
                                    </div>
                                    <p className="text-xs text-slate-500 dark:text-[#9eb7a8]/60 pl-1">This key is derived from your biometric authenticator and never leaves the hardware.</p>
                                </div>

                                {/* Mnemonic Vault Field */}
                                <div className="flex flex-col gap-2">
                                    <div className="flex justify-between items-end mb-1">
                                        <label className="text-slate-900 dark:text-white text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary text-lg">enhanced_encryption</span>
                                            Encrypted Mnemonic
                                        </label>
                                        {/* Decrypt Toggle */}
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-medium text-slate-500 dark:text-[#9eb7a8] uppercase tracking-wider">{isDecrypted ? 'Unlocked' : 'Locked'}</span>
                                            <button
                                                onClick={() => setIsDecrypted(!isDecrypted)}
                                                disabled={!mnemonic || activeStep < 4}
                                                aria-label="Toggle decryption"
                                                className={`relative w-12 h-7 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 ${isDecrypted ? 'bg-primary/20 border-primary' : 'bg-slate-200 dark:bg-surface-dark border border-slate-300 dark:border-[#29382f]'} ${(!mnemonic || activeStep < 4) ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            >
                                                <div className={`absolute top-1 w-4 h-4 rounded-full transition-all duration-300 ${isDecrypted ? 'left-6 bg-primary' : 'left-1 bg-slate-400 dark:bg-[#9eb7a8]'}`}></div>
                                            </button>
                                        </div>
                                    </div>

                                    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-[#29382f] bg-slate-50 dark:bg-[#111714] min-h-[180px]">
                                        {!mnemonic ? (
                                            <div className="absolute inset-0 flex items-center justify-center text-slate-400 dark:text-white/20 select-none">
                                                <span>Generate a mnemonic to begin...</span>
                                            </div>
                                        ) : isDecrypted ? (
                                            /* Decrypted Content */
                                            <div className="absolute inset-0 p-6 font-mono text-lg leading-relaxed text-slate-900 dark:text-white select-all z-10 break-words">
                                                {mnemonic}
                                            </div>
                                        ) : (
                                            <>
                                                {/* Blurred Content Layer (Mocking encrypted visual) */}
                                                <div className="absolute inset-0 p-6 font-mono text-lg leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-200 dark:from-white dark:to-gray-400 select-none filter blur-md opacity-50 z-0">
                                                    witch collapse practice feed shame open despair creek road again ice least
                                                    witch collapse practice feed shame open despair creek road again ice least
                                                </div>
                                                {/* Overlay Layer */}
                                                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-50/60 dark:bg-[#111714]/60 backdrop-blur-sm gap-3">
                                                    <div className="bg-white dark:bg-surface-dark p-3 rounded-full border border-slate-200 dark:border-[#29382f] shadow-lg">
                                                        <span className="material-symbols-outlined text-slate-400 dark:text-[#9eb7a8] text-2xl">visibility_off</span>
                                                    </div>
                                                    <p className="text-slate-900 dark:text-white font-medium">Content is Encrypted</p>
                                                    <button
                                                        onClick={() => setIsDecrypted(true)}
                                                        className="text-primary text-sm font-bold hover:underline flex items-center gap-1"
                                                    >
                                                        Authenticate to Decrypt
                                                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Action Bar */}
                                <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200 dark:border-[#29382f]">
                                    <button
                                        className={`flex-1 min-w-[160px] h-12 rounded-full border border-primary text-primary font-bold text-sm transition-colors flex items-center justify-center gap-2 ${hasGenerated ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/10'}`}
                                        onClick={handleGenerateMnemonic}
                                        disabled={hasGenerated}
                                    >
                                        <span className="material-symbols-outlined">autorenew</span>
                                        {hasGenerated ? 'Generated' : 'Generate Mnemonic'}
                                    </button>
                                    <button
                                        onClick={handleEncryptAndSave}
                                        disabled={!mnemonic || activeStep >= 4 || isEncrypting}
                                        className={`flex-[2] min-w-[200px] h-12 rounded-full bg-primary text-[#122017] dark:text-background-dark font-bold text-sm transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2 ${(!mnemonic || activeStep >= 4 || isEncrypting) ? 'opacity-70 cursor-not-allowed' : 'hover:bg-primary/90'}`}
                                    >
                                        {isEncrypting ? (
                                            <>
                                                <span className="animate-spin material-symbols-outlined text-xl">progress_activity</span>
                                                Encrypting...
                                            </>

                                        ) : activeStep >= 4 ? (
                                            <>
                                                <span className="material-symbols-outlined">check</span>
                                                Saved to Vault
                                            </>
                                        ) : (
                                            <>
                                                <span className="material-symbols-outlined">lock</span>
                                                Encrypt & Save to Vault
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Panel: Info Sidebar */}
                    <div className="w-full lg:w-[360px] flex flex-col gap-6">
                        <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-6 border border-slate-200 dark:border-[#29382f] h-full flex flex-col shadow-sm">
                            <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-6 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">info</span>
                                How it works
                            </h3>
                            <div className="flex flex-col gap-0 flex-1 relative">
                                {/* Connecting Line */}
                                <div className="absolute left-[19px] top-4 bottom-12 w-0.5 bg-slate-200 dark:bg-[#29382f] z-0"></div>

                                {/* Step 1: WebAuthn PRF */}
                                <div className={`flex gap-4 relative z-10 pb-8 ${getStepClass(1)}`}>
                                    <div className="flex-shrink-0 size-10 rounded-full bg-slate-50 dark:bg-[#111714] border border-slate-200 dark:border-[#29382f] flex items-center justify-center text-primary font-bold shadow-md transition-all duration-500" style={{ borderColor: activeStep >= 2 ? '#38e07b' : '' }}>
                                        <span className="material-symbols-outlined text-lg">fingerprint</span>
                                    </div>
                                    <div className="pt-1">
                                        <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-1">WebAuthn PRF</h4>
                                        <p className="text-slate-500 dark:text-[#9eb7a8] text-xs leading-relaxed">
                                            Biometric authentication retrieves a unique salt from your hardware authenticator (FaceID, TouchID).
                                        </p>
                                    </div>
                                </div>

                                {/* Step 2: Key Derivation */}
                                <div className={`flex gap-4 relative z-10 pb-8 ${getStepClass(2)}`}>
                                    <div className="flex-shrink-0 size-10 rounded-full bg-slate-50 dark:bg-[#111714] border border-slate-200 dark:border-[#29382f] flex items-center justify-center text-primary font-bold shadow-md transition-all duration-500" style={{ borderColor: activeStep >= 3 ? '#38e07b' : '' }}>
                                        <span className="material-symbols-outlined text-lg">hub</span>
                                    </div>
                                    <div className="pt-1">
                                        <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-1">Key Derivation</h4>
                                        <p className="text-slate-500 dark:text-[#9eb7a8] text-xs leading-relaxed">
                                            A symmetric encryption key is derived deterministically from the PRF salt. The raw key never touches the server.
                                        </p>
                                    </div>
                                </div>

                                {/* Step 3: Encryption */}
                                <div className={`flex gap-4 relative z-10 pb-8 ${getStepClass(3)}`}>
                                    <div className="flex-shrink-0 size-10 rounded-full bg-slate-50 dark:bg-[#111714] border border-slate-200 dark:border-[#29382f] flex items-center justify-center text-primary font-bold shadow-md transition-all duration-500" style={{ borderColor: activeStep >= 4 ? '#38e07b' : '' }}>
                                        <span className="material-symbols-outlined text-lg">lock_clock</span>
                                    </div>
                                    <div className="pt-1">
                                        <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-1">AES-GCM Encryption</h4>
                                        <p className="text-slate-500 dark:text-[#9eb7a8] text-xs leading-relaxed">
                                            Your mnemonic is encrypted using AES-GCM 256-bit standard before being stored in the vault.
                                        </p>
                                    </div>
                                </div>

                                {/* CTA Card in Sidebar */}
                                <div className="mt-auto bg-primary/10 rounded-2xl p-4 border border-primary/20">
                                    <div className="flex items-start gap-3">
                                        <span className="material-symbols-outlined text-primary text-xl mt-0.5">shield</span>
                                        <div>
                                            <h5 className="text-slate-900 dark:text-white font-bold text-xs mb-1">Zero-Knowledge Architecture</h5>
                                            <p className="text-slate-500 dark:text-[#9eb7a8] text-[10px]">We cannot recover your mnemonic without your physical passkey device.</p>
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
