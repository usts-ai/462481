import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface DeliveryChartProps {
  data: Array<{
    date: string;
    completed: number;
    pending: number;
    delayed: number;
  }>;
}

const DeliveryChart: React.FC<DeliveryChartProps> = ({ data }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-lg shadow p-6"
    >
      <div className="mb-4 flex justify-between items-center">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg font-semibold text-gray-800"
        >
          Performance des livraisons
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex space-x-2"
        >
          <button className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-800 hover:bg-blue-200">
            Semaine
          </button>
          <button className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200">
            Mois
          </button>
          <button className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-800 hover:bg-gray-200">
            Année
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scaleY: 0.9 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        style={{ height: '300px' }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#fff',
                border: 'none',
                borderRadius: '4px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            />
            <Legend 
              verticalAlign="top" 
              height={36}
              iconType="circle"
              wrapperStyle={{ paddingTop: '10px' }}
            />
            <Area
              type="monotone"
              dataKey="completed"
              name="Livraisons complétées"
              stackId="1"
              stroke="#4CAF50"
              fill="#4CAF50"
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="pending"
              name="En attente"
              stackId="1"
              stroke="#2196F3"
              fill="#2196F3"
              fillOpacity={0.6}
            />
            <Area
              type="monotone"
              dataKey="delayed"
              name="Retards"
              stackId="1"
              stroke="#F44336"
              fill="#F44336"
              fillOpacity={0.6}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-4 grid grid-cols-3 gap-2"
      >
        <div className="flex items-center justify-center space-x-2 py-2 rounded-lg bg-green-50">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm font-medium text-green-800">Complétées</span>
        </div>
        <div className="flex items-center justify-center space-x-2 py-2 rounded-lg bg-blue-50">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="text-sm font-medium text-blue-800">En attente</span>
        </div>
        <div className="flex items-center justify-center space-x-2 py-2 rounded-lg bg-red-50">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm font-medium text-red-800">Retards</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DeliveryChart;
