export const revenueData = {
  monthly: [
    { month: 'Jan', revenue: 612000000, covers: 13200, avgSpend: 46363 },
    { month: 'Feb', revenue: 589000000, covers: 12800, avgSpend: 46015 },
    { month: 'Mar', revenue: 698000000, covers: 15100, avgSpend: 46225 },
    { month: 'Apr', revenue: 721000000, covers: 15600, avgSpend: 46217 },
    { month: 'May', revenue: 803000000, covers: 17400, avgSpend: 46149 },
    { month: 'Jun', revenue: 847000000, covers: 18430, avgSpend: 45957 },
  ],
  weekly: [
    { month: 'W1', revenue: 185000000, covers: 4010, avgSpend: 46135 },
    { month: 'W2', revenue: 198000000, covers: 4280, avgSpend: 46261 },
    { month: 'W3', revenue: 221000000, covers: 4810, avgSpend: 45946 },
    { month: 'W4', revenue: 243000000, covers: 5330, avgSpend: 45590 },
  ],
  daily: [
    { month: 'Mon', revenue: 28000000, covers: 610, avgSpend: 45901 },
    { month: 'Tue', revenue: 31000000, covers: 670, avgSpend: 46268 },
    { month: 'Wed', revenue: 35000000, covers: 760, avgSpend: 46052 },
    { month: 'Thu', revenue: 38000000, covers: 820, avgSpend: 46341 },
    { month: 'Fri', revenue: 52000000, covers: 1120, avgSpend: 46428 },
    { month: 'Sat', revenue: 68000000, covers: 1460, avgSpend: 46575 },
    { month: 'Sun', revenue: 61000000, covers: 1310, avgSpend: 46564 },
  ]
}

export const topDishes = [
  { rank: 1, name: 'Samgyeopsal Premium', category: 'Meat', orders: 4821, revenue: 361575000, trend: 12 },
  { rank: 2, name: 'Bulgogi Wagyu', category: 'Meat', orders: 3912, revenue: 489000000, trend: 8 },
  { rank: 3, name: 'Galbi Beef Short Rib', category: 'Meat', orders: 3640, revenue: 327600000, trend: 15 },
  { rank: 4, name: 'Bibimbap Stone Pot', category: 'Rice', orders: 2910, revenue: 145500000, trend: -3 },
  { rank: 5, name: 'Japchae Glass Noodle', category: 'Sides', orders: 2540, revenue: 101600000, trend: 5 },
  { rank: 6, name: 'Seafood Pajeon', category: 'Sides', orders: 2180, revenue: 109000000, trend: -1 },
  { rank: 7, name: 'Soju Premium Set', category: 'Drinks', orders: 1980, revenue: 118800000, trend: 22 },
  { rank: 8, name: 'Barley Tea Unlimited', category: 'Drinks', orders: 18430, revenue: 36860000, trend: 0 },
]

export interface Location {
  id: number
  name: string
  district: string
  covers: number
  revenue: number
  staff: number
  rating: number
  status: 'Open' | 'Closed'
  tableUtilization: number
}

export const locations: Location[] = [
  { id: 1, name: 'Gangnam', district: 'Jakarta Selatan', covers: 4210, revenue: 193662000, staff: 28, rating: 4.8, status: 'Open', tableUtilization: 87 },
  { id: 2, name: 'Itaewon', district: 'Jakarta Pusat', covers: 3890, revenue: 178863000, staff: 24, rating: 4.7, status: 'Open', tableUtilization: 82 },
  { id: 3, name: 'Hongdae', district: 'Jakarta Barat', covers: 3670, revenue: 168717000, staff: 22, rating: 4.6, status: 'Open', tableUtilization: 78 },
  { id: 4, name: 'Sinchon', district: 'Jakarta Utara', covers: 3520, revenue: 161824000, staff: 21, rating: 4.5, status: 'Open', tableUtilization: 74 },
  { id: 5, name: 'Mapo', district: 'Jakarta Timur', covers: 3140, revenue: 144337000, staff: 19, rating: 4.6, status: 'Open', tableUtilization: 69 },
]

export const heatmapData = (() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const hours = ['11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm', '6pm', '7pm', '8pm', '9pm', '10pm']
  const basePattern: number[] = [45, 78, 85, 60, 35, 28, 55, 72, 88, 82, 65, 40]
  return days.map(day => ({
    day,
    hours: hours.map((hour, hi) => {
      const weekend = day === 'Sat' || day === 'Sun' ? 20 : 0
      const friday = day === 'Fri' ? 10 : 0
      return { hour, value: Math.min(100, basePattern[hi] + weekend + friday + Math.floor(Math.random() * 10) - 5) }
    })
  }))
})()

export const recentOrders = [
  { id: '#HG-8841', table: 'T-12', outlet: 'Gangnam', items: 'Samgyeopsal x2, Bulgogi x1, Soju x2', total: 485000, status: 'Completed' },
  { id: '#HG-8840', table: 'T-05', outlet: 'Itaewon', items: 'Galbi x3, Bibimbap x1, Barley Tea', total: 372000, status: 'In Progress' },
  { id: '#HG-8839', table: 'T-08', outlet: 'Hongdae', items: 'Bulgogi Wagyu x2, Pajeon x1', total: 298000, status: 'Completed' },
  { id: '#HG-8838', table: 'T-03', outlet: 'Sinchon', items: 'Samgyeopsal x1, Japchae x2', total: 221000, status: 'Completed' },
  { id: '#HG-8837', table: 'T-11', outlet: 'Gangnam', items: 'Wagyu x4, Soju Premium x3', total: 827000, status: 'In Progress' },
  { id: '#HG-8836', table: 'T-07', outlet: 'Mapo', items: 'Samgyeopsal x2, Bibimbap x2', total: 318000, status: 'Cancelled' },
  { id: '#HG-8835', table: 'T-02', outlet: 'Itaewon', items: 'Galbi x2, Pajeon x1, Tea x4', total: 264000, status: 'Completed' },
  { id: '#HG-8834', table: 'T-09', outlet: 'Hongdae', items: 'Bulgogi x1, Japchae x1', total: 183000, status: 'Completed' },
  { id: '#HG-8833', table: 'T-14', outlet: 'Gangnam', items: 'Wagyu x2, Galbi x1, Soju x1', total: 561000, status: 'In Progress' },
  { id: '#HG-8832', table: 'T-06', outlet: 'Sinchon', items: 'Samgyeopsal x3, Bibimbap x1', total: 327000, status: 'Completed' },
]
