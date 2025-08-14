export const deliveryData = [
  { date: '2025-01', completed: 120, pending: 30, delayed: 15 },
  { date: '2025-02', completed: 135, pending: 25, delayed: 10 },
  { date: '2025-03', completed: 150, pending: 20, delayed: 8 },
  { date: '2025-04', completed: 165, pending: 18, delayed: 5 },
  { date: '2025-05', completed: 180, pending: 15, delayed: 3 },
  { date: '2025-06', completed: 195, pending: 12, delayed: 2 },
  { date: '2025-07', completed: 210, pending: 10, delayed: 1 },
];

export const warehouseStats = [
  {
    id: 1,
    name: 'Paris',
    utilization: 85,
    performance: 92,
    status: 'optimal',
  },
  {
    id: 2,
    name: 'Lyon',
    utilization: 72,
    performance: 88,
    status: 'bon',
  },
  {
    id: 3,
    name: 'Marseille',
    utilization: 65,
    performance: 79,
    status: 'attention',
  },
  {
    id: 4,
    name: 'Bordeaux',
    utilization: 78,
    performance: 85,
    status: 'bon',
  },
];

export const alertsData = [
  {
    id: 1,
    message: 'Retard de livraison - Colis #FR89753',
    type: 'warning',
    time: '10:24',
  },
  {
    id: 2,
    message: 'Capacité d\'entrepôt Marseille > 90%',
    type: 'danger',
    time: '09:15',
  },
  {
    id: 3,
    message: 'Maintenance prévue - Système de tri',
    type: 'info',
    time: '08:30',
  },
  {
    id: 4,
    message: 'Nouveaux fournisseurs ajoutés au réseau',
    type: 'success',
    time: '07:45',
  },
];

export const recentTransactions = [
  {
    id: 'TR-78945',
    client: 'Électronique Pro',
    status: 'Livré',
    amount: '15 250 €',
    date: '14/08/2025',
  },
  {
    id: 'TR-78944',
    client: 'Boutique Mode',
    status: 'En transit',
    amount: '8 750 €',
    date: '14/08/2025',
  },
  {
    id: 'TR-78943',
    client: 'Quincaillerie Martin',
    status: 'En attente',
    amount: '5 280 €',
    date: '13/08/2025',
  },
  {
    id: 'TR-78942',
    client: 'Épicerie Locale',
    status: 'Livré',
    amount: '3 600 €',
    date: '13/08/2025',
  },
  {
    id: 'TR-78941',
    client: 'Meubles Design',
    status: 'Livré',
    amount: '12 800 €',
    date: '12/08/2025',
  },
];

export const kpiData = {
  deliveryPerformance: 94.2,
  warehouseUtilization: 78.5,
  onTimeDelivery: 92.7,
  costPerDelivery: 12.4,
};

export const resourceUtilization = [
  { name: 'Camions', utilisé: 85, disponible: 15 },
  { name: 'Personnel', utilisé: 75, disponible: 25 },
  { name: 'Entrepôts', utilisé: 90, disponible: 10 },
  { name: 'Systèmes', utilisé: 60, disponible: 40 },
];

export const forecastData = [
  { period: 'Sem 1', predicted: 325, actual: 310 },
  { period: 'Sem 2', predicted: 340, actual: 350 },
  { period: 'Sem 3', predicted: 360, actual: 355 },
  { period: 'Sem 4', predicted: 375, actual: null },
  { period: 'Sem 5', predicted: 390, actual: null },
];

export const deliveryRoutes = [
  {
    id: 'R001',
    origin: 'Paris',
    destination: 'Lyon',
    status: 'En cours',
    progress: 65,
    vehicleId: 'V-287',
  },
  {
    id: 'R002',
    origin: 'Marseille',
    destination: 'Nice',
    status: 'En préparation',
    progress: 10,
    vehicleId: 'V-134',
  },
  {
    id: 'R003',
    origin: 'Lyon',
    destination: 'Strasbourg',
    status: 'En cours',
    progress: 45,
    vehicleId: 'V-562',
  },
  {
    id: 'R004',
    origin: 'Bordeaux',
    destination: 'Toulouse',
    status: 'Terminé',
    progress: 100,
    vehicleId: 'V-098',
  },
];
