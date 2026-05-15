export default function Launchpad() {
  return (
    <main>
      <header className="flex justify-between items-center mb-16 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400 tracking-tight">
            Nova Launch
          </h1>
          <p className="text-slate-400 mt-1">Anti-Bot Fair Launch Protocol</p>
        </div>
        <button className="bg-slate-800 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-700 transition-colors border border-slate-700">
          Connect Wallet
        </button>
      </header>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Project Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl shadow-lg shadow-indigo-500/20"></div>
            <div>
              <h2 className="text-3xl font-bold">StellarFlow (FLOW)</h2>
              <p className="text-slate-400 text-sm mt-1">Next-gen liquidity routing protocol.</p>
            </div>
          </div>
          <p className="text-slate-300 leading-relaxed">
            StellarFlow is conducting a fair launch. To protect against MEV and sniper bots, the first 100 ledgers of this sale enforce a strict 1,000 USDC maximum contribution limit per wallet.
          </p>
          <div className="flex gap-4">
             <span className="bg-orange-500/10 text-orange-400 border border-orange-500/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">Live</span>
             <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase">Anti-Bot Active</span>
          </div>
        </div>

        {/* Contribution Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-400">Total Raised</span>
              <span className="font-bold">250,000 / 500,000 USDC</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3">
              <div className="bg-gradient-to-r from-orange-400 to-rose-500 h-3 rounded-full" style={{ width: "50%" }}></div>
            </div>
          </div>

          {/* Input Area */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl mb-6 focus-within:border-orange-500 transition-colors">
            <label className="block text-xs text-slate-500 mb-2 font-semibold uppercase tracking-wider">Contribute USDC</label>
            <div className="flex justify-between items-center">
              <input
                type="number"
                placeholder="0.0"
                className="bg-transparent text-3xl font-light outline-none w-2/3 text-white"
              />
              <button className="text-sm bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded-lg text-slate-300 transition-colors">Max</button>
            </div>
          </div>

          <div className="flex justify-between text-sm text-slate-400 mb-6 px-2">
            <span>Your Allocation:</span>
            <span className="font-bold text-white">0 FLOW</span>
          </div>

          <button className="w-full bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-400 hover:to-rose-400 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/25 transition-all transform hover:scale-[1.02]">
            Buy Tokens
          </button>

          <p className="text-center text-xs text-rose-400 mt-4 font-medium">
            ⚠️ Limit: 1,000 USDC per wallet (Anti-Bot Phase)
          </p>
        </div>
      </div>
    </main>
  );
}