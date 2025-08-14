import React from 'react';
import { motion } from 'framer-motion';

interface Warehouse {
  id: number;
  name: string;
  utilization: number;
  performance: number;
  status: string;
}

interface WarehousePerformanceProps {
  warehouses: Warehouse[];
}

const WarehousePerformance: React.FC<WarehousePerformanceProps> = ({ warehouses }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'optimal':
        return 'bg-green-500';
      case 'bon':
        return 'bg-blue-500';
      case 'attention':
        return 'bg-yellow-500';
      case 'critique':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-lg shadow"
    >
      <div className="px-6 py-5 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium leading-6 text-gray-900">Performance des entrepôts</h3>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex space-x-1"
          >
            <button className="inline-flex items-center px-2.5 py-1.5 border border-gray-300 text-xs font-medium rounded text-gray-700 bg-white hover:bg-gray-50">
              Filtrer
            </button>
            <button className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700">
              Rapport
            </button>
          </motion.div>
        </div>
      </div>
      <div className="px-6 py-5">
        <ul className="divide-y divide-gray-200">
          {warehouses.map((warehouse, index) => (
            <motion.li 
              key={warehouse.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="py-4"
            >
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="flex items-center justify-between"
              >
                <div className="flex items-center">
                  <div className={`flex-shrink-0 h-10 w-10 rounded-md ${getStatusColor(warehouse.status)} flex items-center justify-center text-white font-medium`}>
                    {warehouse.name.substring(0, 2)}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900">Entrepôt {warehouse.name}</h4>
                    <div className="flex items-center mt-1">
                      <span className={`h-2 w-2 rounded-full ${getStatusColor(warehouse.status)}`}></span>
                      <span className="ml-2 text-xs text-gray-500">{warehouse.status}</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm text-gray-500">Utilisation</div>
                    <div className="mt-1 flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${warehouse.utilization}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                          className={`h-2.5 rounded-full ${warehouse.utilization > 90 ? 'bg-red-500' : warehouse.utilization > 75 ? 'bg-yellow-500' : 'bg-blue-500'}`}
                        ></motion.div>
                      </div>
                      <span className="ml-2 text-sm font-medium text-gray-700">{warehouse.utilization}%</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">Performance</div>
                    <div className="mt-1 flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${warehouse.performance}%` }}
                          transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                          className={`h-2.5 rounded-full ${warehouse.performance > 90 ? 'bg-green-500' : warehouse.performance > 75 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                        ></motion.div>
                      </div>
                      <span className="ml-2 text-sm font-medium text-gray-700">{warehouse.performance}%</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default WarehousePerformance;
