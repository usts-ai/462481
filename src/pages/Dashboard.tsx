import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import DeliveryChart from '../components/DeliveryChart';
import TransactionsTable from '../components/TransactionsTable';
import AlertsPanel from '../components/AlertsPanel';
import WarehousePerformance from '../components/WarehousePerformance';
import ForecastChart from '../components/ForecastChart';
import DeliveryRoutes from '../components/DeliveryRoutes';
import ResourceUtilization from '../components/ResourceUtilization';
import { 
  deliveryData,
  warehouseStats,
  alertsData,
  recentTransactions,
  kpiData,
  resourceUtilization,
  forecastData,
  deliveryRoutes
} from '../data/mockData';

const Dashboard: React.FC = () => {
  useEffect(() => {
    // Animation d'entrée pour les éléments du dashboard
    const loadSequence = async () => {
      // Simule un chargement progressif des données
      console.log('Dashboard chargé avec succès');
    };
    
    loadSequence();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Hero section */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-r from-blue-800 to-blue-600 rounded-lg shadow-lg mb-6 overflow-hidden"
          >
            <div className="px-6 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between">
              <div className="lg:w-0 lg:flex-1">
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                >
                  <span className="block">LogiFlux</span>
                  <span className="block text-xl mt-1 font-medium">Pilotage en temps réel des flux logistiques</span>
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-6 text-lg text-blue-100 max-w-3xl"
                >
                  Bienvenue sur le tableau de bord de gestion logistique. Visualisez vos données en temps réel, optimisez vos ressources et anticipez les tendances.
                </motion.p>
              </div>
              <div className="mt-8 lg:mt-0 lg:ml-8">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7, duration: 0.5 }}
                  className="rounded-md shadow"
                >
                  <a href="#" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 md:py-4 md:text-lg md:px-10">
                    Rapport complet
                  </a>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                  className="mt-3 rounded-md shadow"
                >
                  <a href="#" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-800 hover:bg-blue-900 md:py-4 md:text-lg md:px-10">
                    Optimiser maintenant
                  </a>
                </motion.div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-blue-900 mix-blend-multiply"></div>
              <div className="relative px-6 py-6 sm:px-12 lg:px-16">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1, duration: 0.5 }}
                  className="flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="flex items-center">
                    <div className="flex-shrink-0 bg-white rounded-full p-1">
                      <svg className="h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <span className="text-sm text-blue-200">Mise à jour</span>
                      <span className="ml-2 text-sm font-medium text-white">14/08/2025 à 15:51</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="text-white font-medium flex items-center">
                      <span className="h-2 w-2 bg-green-400 rounded-full mr-2"></span>
                      Tous les systèmes opérationnels
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
          
          {/* KPI Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            <StatCard
              title="Performance de livraison"
              value={`${kpiData.deliveryPerformance}%`}
              change="+2.5% vs mois dernier"
              trend="up"
              color="blue"
              icon={
                <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              title="Utilisation des entrepôts"
              value={`${kpiData.warehouseUtilization}%`}
              change="+1.2% vs mois dernier"
              trend="up"
              color="green"
              icon={
                <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              }
            />
            <StatCard
              title="Livraisons à temps"
              value={`${kpiData.onTimeDelivery}%`}
              change="-0.8% vs mois dernier"
              trend="down"
              color="orange"
              icon={
                <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              title="Coût par livraison"
              value={`${kpiData.costPerDelivery}€`}
              change="-0.3€ vs mois dernier"
              trend="up"
              color="purple"
              icon={
                <svg className="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
          </motion.div>
          
          {/* Charts and Tables Sections */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <DeliveryChart data={deliveryData} />
            <ForecastChart data={forecastData} />
          </div>
          
          <div className="mt-8 grid grid-cols-1 gap-8">
            <ResourceUtilization data={resourceUtilization} />
          </div>
          
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <DeliveryRoutes routes={deliveryRoutes} />
            </div>
            <div>
              <AlertsPanel alerts={alertsData} />
            </div>
          </div>
          
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <TransactionsTable transactions={recentTransactions} />
            </div>
            <div>
              <WarehousePerformance warehouses={warehouseStats} />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
