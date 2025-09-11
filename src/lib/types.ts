export type Alert = {
  id: string;
  touristName: string;
  type: 'Anomaly' | 'Panic' | 'Geo-fence';
  location: string;
  status: 'Active' | 'Resolved' | 'Pending';
  details: string;
  timestamp: string;
};
