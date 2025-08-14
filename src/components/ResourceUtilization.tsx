import React from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

interface ResourceData {
  name: string;
  utilisé: number;
  disponible: number;
}

interface ResourceUtilizationProps {
  data: ResourceData[];
}

const ResourceUtilization: React.FC<ResourceUtilizationProps> = ({ data }) => {
  const COLORS = ['#3B82F6', '#E5E7EB'];

  const prepareChartData = (resource: ResourceData) => [
    { name: 'Utilisé', value: resource.utilisé },
    { name: 'Disponible', value: resource.disponible }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow p-6"
    >
      <div className="mb-4">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg font-semibold text-gray-800"
        >
          Utilisation des ressources
        </motion.h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.map((resource, index) => (
          <motion.div 
            key={resource.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="text-sm font-medium text-gray-700 mb-2">{resource.name}</div>
            <div className="w-full h-24 md:h-28 lg:h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={prepareChartData(resource)}
                    cx="50%"
                    cy="50%"
                    innerRadius={30}
                    outerRadius={40}
                    paddingAngle={5}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  >
                    {prepareChartData(resource).map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: number) => [`${value}%`, '']}
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      boxShadow: '0 2px 5px rgba(0,0,0,0.15)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 text-center">
              <div className="text-lg font-bold text-blue-600">{resource.utilisé}%</div>
              <div className="text-xs text-gray-500">utilisé</div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 pt-4 border-t border-gray-100"
      >
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-xs text-gray-600">Alerte de capacité</div>
            <div className="mt-1 text-sm font-medium text-blue-800">85% - Entrepôts</div>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <div className="text-xs text-gray-600">Optimisation recommandée</div>
            <div className="mt-1 text-sm font-medium text-yellow-800">75% - Personnel</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ResourceUtilization;
