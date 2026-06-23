import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell } from
'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
const dataLeadGen = {
  Day: [
  {
    name: '9am',
    value: 40
  },
  {
    name: '12pm',
    value: 70
  },
  {
    name: '3pm',
    value: 50
  },
  {
    name: '6pm',
    value: 90
  },
  {
    name: '9pm',
    value: 30
  }],

  Week: [
  {
    name: 'Mon',
    value: 60,
    color: '#a855f7'
  },
  {
    name: 'Tue',
    value: 45,
    color: '#3b82f6'
  },
  {
    name: 'Wed',
    value: 55,
    color: '#06b6d4'
  },
  {
    name: 'Thur',
    value: 40,
    color: '#c084fc'
  },
  {
    name: 'Fri',
    value: 50,
    color: '#6366f1'
  }],

  Month: [
  {
    name: 'W1',
    value: 200
  },
  {
    name: 'W2',
    value: 350
  },
  {
    name: 'W3',
    value: 280
  },
  {
    name: 'W4',
    value: 400
  }]

};
const dataEmail = {
  Day: [
  {
    name: '9am',
    value: 20
  },
  {
    name: '12pm',
    value: 50
  },
  {
    name: '3pm',
    value: 80
  },
  {
    name: '6pm',
    value: 40
  }],

  Week: [
  {
    name: 'Mon',
    value: 100
  },
  {
    name: 'Tue',
    value: 60
  },
  {
    name: 'Wed',
    value: 30
  },
  {
    name: 'Thur',
    value: 80
  }],

  Month: [
  {
    name: 'W1',
    value: 150
  },
  {
    name: 'W2',
    value: 200
  },
  {
    name: 'W3',
    value: 100
  },
  {
    name: 'W4',
    value: 300
  }]

};
const dataTasks = {
  Day: [
  {
    name: '9am',
    value: 30
  },
  {
    name: '12pm',
    value: 40
  },
  {
    name: '3pm',
    value: 60
  },
  {
    name: '6pm',
    value: 20
  }],

  Week: [
  {
    name: 'Mon',
    value: 65
  },
  {
    name: 'Tue',
    value: 75
  },
  {
    name: 'Wed',
    value: 85
  },
  {
    name: 'Thur',
    value: 40
  }],

  Month: [
  {
    name: 'W1',
    value: 180
  },
  {
    name: 'W2',
    value: 220
  },
  {
    name: 'W3',
    value: 250
  },
  {
    name: 'W4',
    value: 120
  }]

};
const Toggle = ({ active, onChange }: { active: 'Day' | 'Week' | 'Month'; onChange: (p: 'Day' | 'Week' | 'Month') => void }) => {
  const periods = ['Day', 'Week', 'Month'] as const;
  return (
    <div className="flex justify-center mb-6">
      <div className="bg-white rounded-full shadow-sm border border-gray-100 p-1 flex gap-2">
        {periods.map((period) =>
          <button
            key={period}
            onClick={() => onChange(period)}
            className={`px-4 py-1 rounded-full text-sm font-semibold transition-colors ${active === period ? 'text-red-500' : 'text-indigo-900 hover:bg-gray-50'}`}>
            {period}
          </button>
        )}
      </div>
    </div>
  );
};

const ChartCard = ({
  title,
  subtitle,
  data,
  dataKey,
  showYAxis = false,
  customColors = false
}: {
  title: string;
  subtitle: { main: string; sub: string };
  data: Record<'Day' | 'Week' | 'Month', Array<any>>;
  dataKey?: string;
  showYAxis?: boolean;
  customColors?: boolean;
}) => {
  const [period, setPeriod] = useState<'Day' | 'Week' | 'Month'>('Week');
  const currentData = data[period];
  return (
    <div className="flex flex-col items-center w-full">
      <div className="bg-white rounded-3xl shadow-lg p-6 w-full max-w-sm h-[320px] flex flex-col">
        {title !== 'Weekly Completion' &&
        <Toggle active={period} onChange={setPeriod} />
        }
        {title === 'Weekly Completion' &&
        <h3 className="text-center font-semibold text-indigo-900 mb-6">
            {title}
          </h3>
        }

        <div className="flex-1 w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={currentData}
              margin={{
                top: 10,
                right: 10,
                left: showYAxis ? -20 : 10,
                bottom: 0
              }}
              barSize={12}>
              
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#312e81',
                  fontSize: 12,
                  fontWeight: 600
                }}
                dy={10} />
              
              {showYAxis &&
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#312e81',
                  fontSize: 12,
                  fontWeight: 600
                }}
                ticks={[20, 60, 100]}
                tickFormatter={(val) => `${val}%`} />

              }
              <Tooltip
                cursor={{
                  fill: 'transparent'
                }}
                contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                }} />
              
              <Bar
                dataKey="value"
                radius={[10, 10, 10, 10]}
                background={title === 'Weekly Completion' ? { fill: '#f1f5f9', radius: 10 } : false}
                animationDuration={1000}>
                
                {currentData.map((entry, index) =>
                <Cell
                  key={`cell-${index}`}
                  fill={
                  customColors && entry.color ?
                  entry.color :
                  'url(#colorUv)'
                  } />

                )}
              </Bar>
              <defs>
                <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity={1} />
                  <stop offset="100%" stopColor="#4f46e5" stopOpacity={1} />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="font-bold text-indigo-900">{subtitle.main}</p>
        <p className="font-bold text-indigo-900">{subtitle.sub}</p>
      </div>
    </div>);

};
export function PerformanceCharts() {
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-indigo-900 mb-8">
        Motun's Weekly Performance
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <ChartCard
          title="Weekly Completion"
          subtitle={{
            main: "Motun's Weekly Performance",
            sub: '(Lead generation)'
          }}
          data={dataLeadGen}
          customColors={true} />
        
        <ChartCard
          title="Email"
          subtitle={{
            main: "Motun's Weekly Performance",
            sub: '(Email)'
          }}
          data={dataEmail}
          showYAxis={true} />
        
        <ChartCard
          title="Tasks"
          subtitle={{
            main: "Motun's Weekly Performance",
            sub: '(Tasks)'
          }}
          data={dataTasks}
          showYAxis={true} />
        
      </div>
    </div>);

}