import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

function getDeepSeekClient() {
  return new OpenAI({ baseURL: 'https://api.deepseek.com/v1', apiKey: process.env.DEEPSEEK_API_KEY || '' });
}

export async function POST(req: NextRequest) {
  try {
    const { tokenType, totalSupply, distributionModel, utilityFunctions, inflationModel } = await req.json();
    const prompt = `You are an expert tokenomics economist. Design a comprehensive tokenomics model for:

- Token Type: ${tokenType || 'Utility token'}
- Total Supply: ${totalSupply || '1,000,000,000 tokens'}
- Distribution Model: ${distributionModel || 'Public sale 20%, team 15%, community 35%, treasury 20%, liquidity 10%'}
- Utility Functions: ${utilityFunctions || 'Governance voting, fee payment, staking rewards, discount mechanism'}
- Inflation Model: ${inflationModel || 'Deflationary with periodic buyback and burn'}

Provide:
1. Executive Tokenomics Summary
2. Token Utility Map (all use cases with descriptions)
3. Supply Distribution Table (allocation, vesting schedule, cliff periods)
4. Emission Schedule (inflation/deflation model, minting schedule)
5. Fee Economy (all fees, how they're distributed, token sinks)
6. Staking Model (APY calculations, lock-up periods, penalty mechanisms)
7. Governance Token Economics (voting power, quorum, proposal thresholds)
8. Buyback & Burn Mechanism
9. Price Stability Mechanisms
10. Incentive Alignment Analysis
11. Risk Factors & Mitigation
12. Roadmap for Token Generation Event (TGE)

Format with tables and clear financial modeling.`;
    const completion = await getDeepSeekClient().chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], temperature: 0.6, max_tokens: 2500 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || 'No response.' });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
