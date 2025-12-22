
import { useNavigate, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => {
        return location.pathname === path;
    };

    const getLinkClass = (path: string) => {
        if (isActive(path)) {
            return "flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-xl transition-colors font-bold";
        }
        return "flex items-center gap-2 px-4 py-2 text-slate-500 dark:text-[#9eb7a8] hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-all group font-medium";
    };

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-[#29382f] bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between">
                    <div className="flex items-center gap-10">
                        {/* Logo / Brand */}
                        <div className="flex flex-col gap-0.5 cursor-pointer" onClick={() => navigate('/')}>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold font-display tracking-tight text-slate-900 dark:text-white">CryptoDash</h1>
                                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/20">Beta</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px] text-[#38e07b]">lock</span>
                                <p className="text-slate-500 dark:text-[#9eb7a8] text-[10px] font-medium uppercase tracking-wider">WebAuthn Secured</p>
                            </div>
                        </div>

                        {/* Navigation Links */}
                        <div className="hidden lg:flex items-center gap-1">
                            <button onClick={() => navigate('/dashboard')} className={getLinkClass('/dashboard')}>
                                <span className={`material-symbols-outlined text-[20px] ${isActive('/dashboard') ? 'fill-1' : 'group-hover:scale-110 transition-transform'}`}>dashboard</span>
                                <span className="text-sm">Dashboard</span>
                            </button>
                            {/* <button className={getLinkClass('/bridge')}>
                                <span className={`material-symbols-outlined text-[20px] ${isActive('/bridge') ? 'fill-1' : 'group-hover:scale-110 transition-transform'}`}>swap_calls</span>
                                <span className="text-sm">Bridge</span>
                            </button> */}
                            {/* <button className="flex items-center gap-2 px-4 py-2 text-slate-500 dark:text-[#9eb7a8] hover:text-slate-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition-all group">
                                <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">currency_exchange</span>
                                <span className="text-sm font-medium">Swap</span>
                            </button> */}
                            <button onClick={() => navigate('/encryption')} className={getLinkClass('/encryption')}>
                                <span className={`material-symbols-outlined text-[20px] ${isActive('/encryption') ? 'fill-1' : 'group-hover:scale-110 transition-transform'}`}>account_balance_wallet</span>
                                <span className="text-sm">Smart Account</span>
                            </button>
                            <button onClick={() => navigate('/transaction')} className={getLinkClass('/transaction')}>
                                <span className={`material-symbols-outlined text-[20px] ${isActive('/transaction') ? 'fill-1' : 'group-hover:scale-110 transition-transform'}`}>history</span>
                                <span className="text-sm">Transactions</span>
                            </button>
                        </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-4">
                        {/* <div className="hidden xl:flex flex-col items-end mr-2">
                            <span className="text-xs font-bold text-slate-900 dark:text-white">Ethereum Mainnet</span>
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                                <span className="text-[10px] text-slate-500 dark:text-[#9eb7a8] font-medium uppercase tracking-wide">Connected</span>
                            </div>
                        </div> */}

                        <ThemeToggle />

                        {/* <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-[#29382f] rounded-full px-4 py-2 border border-slate-200 dark:border-[#3a4d41] hover:border-primary/50 transition-colors cursor-pointer">
                            <span className="material-symbols-outlined text-primary text-[20px]">account_balance_wallet</span>
                            <span className="text-sm text-slate-900 dark:text-white font-medium font-mono">0x4a...92f</span>
                        </div> */}
                        <div
                            className="size-10 rounded-full bg-cover bg-center border-2 border-slate-200 dark:border-[#29382f] cursor-pointer hover:ring-2 ring-primary ring-offset-2 dark:ring-offset-background-dark transition-all"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMqa_QVEH1H8f0b-G-Xii7x0DIOzZVJdr2MXyPJXqF0OHVaVvgN11dZA_Qi08HUJgMDqBXMaLLRhddqbiIMy_y2Ds2qTyLp8R870yCDjwFV_sKE2sTMZ6Bp00DFRv4jZ1AStJ10Sd6Z0rRoXwIX7OElaTgdJ43Y8i9IdDSBL3Nxzhft_6eRO7zpIgFln7NufSO7clbRutfrU2Y1amVzjPS4--PdGflQYgI0Q54o6WJWbdVue3iSGdMvpIEEqVQb4k6ENAy76_GCOo')" }}
                        ></div>
                        <button className="lg:hidden text-slate-900 dark:text-white p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg">
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
