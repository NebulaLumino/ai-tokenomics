'use client'; import { useState } from 'react';
const TOKEN_TYPES = ['Utility token', 'Governance token', 'Security token', 'Memecoin', 'Stablecoin', 'Hybrid (utility + governance)'];
const SUPPLIES = ['1M tokens', '10M tokens', '100M tokens', '1B tokens', '10B tokens', 'Unlimited supply'];
const DISTRIBUTIONS = ['Public 20%, Team 15%, Community 35%, Treasury 20%, Liquidity 10%', 'Airdrop-focused: Community 60%, Team 10%, Investors 20%, Liquidity 10%', 'Fair launch: No team/investor allocation', 'Investor-heavy: 40% private sale, 20% team, 25% community, 15% liquidity'];
const INFLATION_MODELS = ['Deflationary (burn mechanism)', 'Inflationary (fixed annual emission)', 'Hybrid (low inflation with burns)', 'Zero-inflation (fixed supply)'];
export default function TokenomicsPage() {
  const [tokenType, setTokenType] = useState(TOKEN_TYPES[0]); const [totalSupply, setTotalSupply] = useState(SUPPLIES[3]); const [distributionModel, setDistributionModel] = useState(DISTRIBUTIONS[0]);
  const [utilityFunctions, setUtilityFunctions] = useState('Governance voting, fee payment, staking rewards'); const [inflationModel, setInflationModel] = useState(INFLATION_MODELS[0]);
  const [result, setResult] = useState(''); const [loading, setLoading] = useState(false); const [error, setError] = useState('');
  const generate = async () => { setLoading(true); setError(''); setResult(''); try { const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ tokenType, totalSupply, distributionModel, utilityFunctions, inflationModel }) }); const data = await res.json(); if (!res.ok) throw new Error(data.error); setResult(data.result); } catch (e: any) { setError(e.message); } finally { setLoading(false); } };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white font-sans"><div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent">🪙 AI Tokenomics Designer</h1><p className="text-gray-400 mb-8">Design token economics models with AI</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {[{ label: 'Token Type', value: tokenType, setter: setTokenType, options: TOKEN_TYPES }, { label: 'Total Supply', value: totalSupply, setter: setTotalSupply, options: SUPPLIES }, { label: 'Distribution Model', value: distributionModel, setter: setDistributionModel, options: DISTRIBUTIONS }, { label: 'Inflation Model', value: inflationModel, setter: setInflationModel, options: INFLATION_MODELS }].map(({ label, value, setter, options }) => (<div key={label}><label className="block text-sm text-gray-300 mb-2 font-medium">{label}</label><select value={value} onChange={e => setter(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">{options.map(o => <option key={o}>{o}</option>)}</select></div>))}
        <div className="md:col-span-2"><label className="block text-sm text-gray-300 mb-2 font-medium">Utility Functions</label><input value={utilityFunctions} onChange={e => setUtilityFunctions(e.target.value)} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500" /></div>
      </div>
      <button onClick={generate} disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-4 rounded-xl transition-all mb-8">{loading ? '🪙 Designing Tokenomics...' : '✨ Design Tokenomics Model'}</button>
      {error && <div className="bg-red-900/40 border border-red-500/50 rounded-xl p-4 text-red-300 mb-6">{error}</div>}
      {result && <div className="bg-[#111827] border border-purple-500/30 rounded-2xl p-8"><pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300">{result}</pre></div>}
    </div></div>
  );
}
