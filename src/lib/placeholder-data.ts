import { type Alert } from './types';

export const stats = [
  {
    title: "Total Tourists",
    value: "10,323",
    change: "+12.5% from last month",
    icon: "Users2",
  },
  {
    title: "Active Alerts",
    value: "12",
    change: "+4 since last hour",
    icon: "ShieldAlert",
  },
  {
    title: "Resolved Incidents",
    value: "573",
    change: "+15 today",
    icon: "Activity",
  },
  {
    title: "Monitored Zones",
    value: "28",
    change: "All systems operational",
    icon: "MapPin",
  },
];

export const alerts: Alert[] = [
  {
    id: 'INC001',
    touristName: 'John Doe',
    type: 'Panic',
    location: 'Taj Mahal, Agra',
    status: 'Active',
    details: 'User pressed the panic button near the main entrance of the Taj Mahal. No further communication. Last known coordinates: 27.1751° N, 78.0421° E.',
    timestamp: '2024-07-29 14:30:15',
  },
  {
    id: 'INC002',
    touristName: 'Jane Smith',
    type: 'Anomaly',
    location: 'Old Manali, HP',
    status: 'Active',
    details: 'User has been stationary for over 2 hours in a remote area off the main trail, which is a significant deviation from their submitted itinerary. The area is known for difficult terrain. Last activity was at 11:00 AM. Location: 32.2489° N, 77.1895° E.',
    timestamp: '2024-07-29 13:15:45',
  },
  {
    id: 'INC003',
    touristName: 'Amit Patel',
    type: 'Geo-fence',
    location: 'Sariska Tiger Reserve',
    status: 'Resolved',
    details: 'User briefly entered a restricted core zone of the Sariska Tiger Reserve. An automated warning was sent to the user\'s device. User exited the zone 5 minutes later. Authorities were notified and confirmed user is safe.',
    timestamp: '2024-07-29 10:05:22',
  },
  {
    id: 'INC004',
    touristName: 'Priya Singh',
    type: 'Anomaly',
    location: 'Goa',
    status: 'Resolved',
    details: 'Fall detected via accelerometer data near Anjuna Beach. User responded to the automated "Are you okay?" check and confirmed it was an accidental drop. No further action required.',
    timestamp: '2024-07-28 18:45:10',
  },
  {
    id: 'INC005',
    touristName: 'Chen Wei',
    type: 'Geo-fence',
    location: 'Jaisalmer Fort',
    status: 'Active',
    details: 'User entered a geo-fenced area marked as "High-Risk for Scams" near the fort entrance. An informational alert has been sent to the user.',
    timestamp: '2024-07-29 14:40:00',
  },
  {
    id: 'INC006',
    touristName: 'Maria Garcia',
    type: 'Panic',
    location: 'Kolkata',
    status: 'Resolved',
    details: 'Panic button activated in New Market area. Live audio stream indicated a verbal altercation. Local police dispatched and resolved the situation peacefully. Tourist confirmed safe.',
    timestamp: '2024-07-27 20:10:05',
  },
];
