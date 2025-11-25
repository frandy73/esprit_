import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { QuizResult } from '../types';
import { SPIRITS } from '../constants';

interface HistoryScreenProps {
  history: QuizResult[];
  onHome: () => void;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const spiritOrder = 11 - payload[0].value;
    const spirit = SPIRITS.find(s => s.order === spiritOrder);
    return (
      <div className="bg-white p-2 border border-gray-200 rounded shadow-md">
        <p className="label">{`${label} (${payload[0].payload.date})`}</p>
        <p className="intro" style={{color: payload[0].color}}>{`Ordre Esprit : ${spirit ? spirit.name : 'N/A'}`}</p>
        <p className="desc">{`Score : ${payload[0].payload.score}`}</p>
      </div>
    );
  }
  return null;
};

const HistoryScreen: React.FC<HistoryScreenProps> = ({ history, onHome }) => {
  const chartData = history.map((item, index) => ({
    name: `Test ${index + 1}`,
    date: new Date(item.date).toLocaleDateString('fr-FR'),
    score: item.score,
    // Y-axis for spirit order is inverted, 10 is lowest, 1 is highest
    ordre: item.spiritOrder ? (11 - item.spiritOrder) : (11 - SPIRITS[0].order)
  }));
  
  return (
    <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl p-6 sm:p-10 animate-fade-in w-full">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 text-center">Votre Progression Spirituelle</h1>
      
      {history.length > 1 ? (
        <div className="w-full h-80 mb-8">
           <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 5,
                right: 30,
                left: -10,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[1, 10]} ticks={[1,2,3,4,5,6,7,8,9,10]} tickFormatter={(tick) => `${11-tick}ᵉ` } reversed={true} />
              <Tooltip content={CustomTooltip} />
              <Legend formatter={(value) => "Évolution de l'Ordre"}/>
              <Line type="monotone" dataKey="ordre" name="Ordre Spirituel" stroke="#3b82f6" activeDot={{ r: 8 }} strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <p className="text-center text-slate-500 mb-8">Faites au moins deux tests pour voir votre progression.</p>
      )}

       <div className="space-y-2 max-h-60 overflow-y-auto">
        {history.slice().reverse().map((item, index) => {
          const spirit = SPIRITS.find(s => s.order === item.spiritOrder) || SPIRITS[0];
          return (
            <div key={index} className="bg-slate-50 p-3 rounded-lg flex justify-between items-center border border-slate-200">
                <div>
                    <p className="font-semibold text-slate-700">{spirit.name} ({spirit.order}ᵉ ordre)</p>
                    <p className="text-xs text-slate-500">{new Date(item.date).toLocaleString('fr-FR')}</p>
                </div>
                <div className="text-right">
                    <span className="font-bold text-blue-600">{item.score} pts</span>
                </div>
            </div>
          )
        })}
       </div>

      <div className="mt-8 text-center">
        <button
          onClick={onHome}
          className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300"
        >
          Retour à l'Accueil
        </button>
      </div>
    </div>
  );
};

export default HistoryScreen;