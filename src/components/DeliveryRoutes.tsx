import React from 'react';
import { motion } from 'framer-motion';

interface Route {
  id: string;
  origin: string;
  destination: string;
  status: string;
  progress: number;
  vehicleId: string;
}

interface DeliveryRoutesProps {
  routes: Route[];
}

const DeliveryRoutes: React.FC<DeliveryRoutesProps> = ({ routes }) => {
  const getStatusColorClass = (status: string, isBackground = false) => {
    const type = isBackground ? 'bg' : 'text';
    switch (status.toLowerCase()) {
      case 'en cours':
        return `${type}-blue-500`;
      case 'en préparation':
        return `${type}-yellow-500`;
      case 'terminé':
        return `${type}-green-500`;
      case 'annulé':
        return `${type}-red-500`;
      default:
        return `${type}-gray-500`;
    }
  };

  const getProgressColorClass = (progress: number) => {
    if (progress === 100) return 'bg-green-500';
    if (progress > 70) return 'bg-blue-500';
    if (progress > 30) return 'bg-yellow-500';
    return 'bg-red-500';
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
          <h3 className="text-lg font-medium leading-6 text-gray-900">Itinéraires de livraison</h3>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex space-x-1"
          >
            <button className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-white bg-blue-600 hover:bg-blue-700">
              <svg className="mr-1 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Nouvel itinéraire
            </button>
          </motion.div>
        </div>
      </div>
      <div className="overflow-hidden">
        <ul className="divide-y divide-gray-200">
          {routes.map((route, index) => (
            <motion.li 
              key={route.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="px-6 py-5 hover:bg-gray-50"
            >
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="flex flex-col md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center mb-2 md:mb-0">
                  <div className="flex-shrink-0 h-10 w-10 rounded-md bg-blue-100 flex items-center justify-center text-blue-700">
                    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      <span className="font-bold">{route.origin}</span> → <span className="font-bold">{route.destination}</span>
                    </div>
                    <div className="text-xs text-gray-500">
                      ID: {route.id} • Véhicule: {route.vehicleId}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="mr-4 w-32">
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${route.progress}%` }}
                          transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                          className={`h-2 rounded-full ${getProgressColorClass(route.progress)}`}
                        ></motion.div>
                      </div>
                      <span className="ml-2 text-xs font-medium text-gray-700">{route.progress}%</span>
                    </div>
                  </div>
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColorClass(route.status, true)} text-white`}>
                    {route.status}
                  </span>
                </div>
              </motion.div>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
        <div className="text-sm text-gray-700">
          Affichage de <span className="font-medium">{routes.length}</span> sur <span className="font-medium">16</span> itinéraires
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          className="flex items-center text-sm text-blue-600 hover:text-blue-900"
        >
          Voir tous
          <svg className="ml-1 -mr-1 h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default DeliveryRoutes;
