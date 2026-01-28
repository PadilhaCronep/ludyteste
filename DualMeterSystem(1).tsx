
import React from 'react';
import { Justice } from '../types';
import InpixometerGauge from './InpixometerGauge';
import ShareButton from './ShareButton';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface DualMeterSystemProps {
  justice: Justice;
}

const DualMeterSystem: React.FC<DualMeterSystemProps> = ({ justice }) => {
  return (
    <div className="space-y-12">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Institutional Gauge */}
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4 flex justify-between items-start">
            <div>
              <h3 className="font-heading text-xl font-black uppercase italic tracking-tighter text-white">Pressão Institucional</h3>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Baseado na composição e votos do Senado Federal</p>
            </div>
          </div>
          <div className="bg-zinc-950 border border-zinc-900 p-8 flex flex-col items-center">
             <InpixometerGauge score={justice.pressureScore} />
          </div>
        </div>

        {/* Sentiment Variation Chart */}
        <div className="space-y-6">
          <div className="border-l-4 border-white pl-4">
            <h3 className="font-heading text-xl font-black uppercase italic tracking-tighter text-white">Sentimento Público</h3>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Variação diária do índice de percepção popular</p>
          </div>
          <div className="bg-zinc-950 border border-zinc-900 p-6 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={justice.sentimentHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="date" 
                  stroke="#52525b" 
                  fontSize={10} 
                  tick={{ fontWeight: 800 }} 
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #F9CC18', borderRadius: 0 }}
                  itemStyle={{ color: '#F9CC18', fontWeight: 900, textTransform: 'uppercase', fontSize: '10px' }}
                  labelStyle={{ color: '#fff', fontWeight: 900, fontSize: '12px' }}
                />
                <Line 
                  type="stepAfter" 
                  dataKey="falls" 
                  stroke="#EF4444" 
                  strokeWidth={4} 
                  dot={false}
                  animationDuration={1500}
                />
                <Line 
                  type="stepAfter" 
                  dataKey="stays" 
                  stroke="#22C55E" 
                  strokeWidth={4} 
                  dot={false}
                  animationDuration={1500}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="flex justify-between mt-4 text-[9px] font-black uppercase tracking-[0.2em]">
              <span className="text-alertRed">Votos "Cai"</span>
              <span className="text-zinc-500">Histórico de 7 Dias</span>
              <span className="text-stableGreen">Votos "Fica"</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center border-t border-zinc-900 pt-8">
        <ShareButton justice={justice} />
      </div>
    </div>
  );
};

export default DualMeterSystem;
