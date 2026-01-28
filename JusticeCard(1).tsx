
import React from 'react';
import { Justice, PressureStatus, SenateSupport } from '../types';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

interface JusticeCardProps {
  justice: Justice;
  onClick: () => void;
  isSelected: boolean;
}

const JusticeCard: React.FC<JusticeCardProps> = ({ justice, onClick, isSelected }) => {
  const chartData = justice.trend.map((val, i) => ({ val, i }));
  const isVacant = justice.id === '11';

  const statusColors = {
    [PressureStatus.STABLE]: 'bg-stableGreen',
    [PressureStatus.ATTENTION]: 'bg-warningYellow',
    [PressureStatus.CRITICAL]: 'bg-alertRed',
  };

  const supportLabels = {
    [SenateSupport.LOW]: 'Baixo',
    [SenateSupport.MEDIUM]: 'Médio',
    [SenateSupport.HIGH]: 'Alto',
  };

  return (
    <div 
      onClick={onClick}
      className={`relative group cursor-pointer transition-all duration-500 border-2 shrink-0 w-[280px] lg:w-[320px] h-[200px] lg:h-[220px] mobile-snap-center ${
        isSelected 
          ? 'border-primary bg-zinc-900 opacity-100 scale-100 z-10 shadow-[0_0_20px_rgba(249,204,24,0.1)] lg:shadow-[0_0_30px_rgba(249,204,24,0.15)] ring-1 ring-primary/50' 
          : 'border-zinc-800 bg-black opacity-40 lg:opacity-30 hover:opacity-60 grayscale'
      } p-4 lg:p-5 flex flex-col gap-3 lg:gap-4 overflow-hidden active:scale-95 transition-mobile`}
    >
      <div className="flex gap-3 lg:gap-4 items-start">
        <div className={`relative w-16 h-16 lg:w-20 lg:h-20 shrink-0 overflow-hidden rounded-full border border-zinc-700 bg-zinc-900 ${isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-zinc-900' : ''}`}>
          <img 
            src={justice.imageUrl} 
            alt={justice.name}
            className={`w-full h-full object-cover transition-all duration-500 ${isSelected ? 'grayscale-0' : 'grayscale'}`}
          />
          <div className={`absolute top-0 right-1 w-2.5 h-2.5 lg:w-3 lg:h-3 ${statusColors[justice.status]} border-2 border-black rounded-full`}></div>
        </div>
        
        <div className="flex-1">
          <h3 className="font-heading text-base lg:text-lg font-black leading-none uppercase tracking-tight text-white group-hover:text-primary transition-colors">
            {justice.name.split(' ').length > 2 ? (
               <>{justice.name.split(' ')[0]}<br/>{justice.name.split(' ').slice(1).join(' ')}</>
            ) : justice.name}
          </h3>
          <p className="text-[8px] lg:text-[9px] uppercase tracking-[0.2em] text-zinc-500 font-black mt-1.5 lg:mt-2">
            {isVacant ? "Cadeira Vaga" : "Senador / Antiquidade"}
          </p>
          
          <div className="mt-3 lg:mt-4 grid grid-cols-2 gap-2 border-t border-zinc-900 pt-2 lg:pt-3">
            <div>
              <p className="text-[7px] lg:text-[8px] uppercase font-black text-zinc-600 tracking-widest">Processos</p>
              <p className="text-lg lg:text-xl font-black text-white leading-none mt-1">{isVacant ? "-" : justice.openCases}</p>
            </div>
            <div>
              <p className="text-[7px] lg:text-[8px] uppercase font-black text-zinc-600 tracking-widest">Apoio</p>
              <p className={`text-[9px] lg:text-[10px] font-black uppercase mt-1 ${justice.senateSupport === SenateSupport.LOW ? 'text-alertRed' : 'text-primary'}`}>
                {isVacant ? "Pendente" : supportLabels[justice.senateSupport]}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="h-8 lg:h-10 w-full mt-auto opacity-30 lg:opacity-40 group-hover:opacity-100 transition-opacity">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <Area 
              type="monotone" 
              dataKey="val" 
              stroke={isSelected ? '#F9CC18' : '#444'} 
              fill={isSelected ? '#F9CC18' : '#222'} 
              fillOpacity={0.1}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {isSelected && (
        <div className="absolute top-2 right-2 p-1 lg:p-1.5 bg-primary text-black">
          <svg className="w-3 h-3 lg:w-3.5 lg:h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default JusticeCard;