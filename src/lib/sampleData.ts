// Sample data for AgriVerse demo
export const sampleFarms = [
  {
    id: '1',
    name: 'North Field',
    location: 'Salem, Tamil Nadu, India',
    coordinates: [11.1271, 78.6569],
    size: 12.5,
    cropType: 'Rice',
    plantingDate: '2024-01-15',
    healthScore: 87,
    status: 'healthy',
    lastUpdate: '2 hours ago',
    weather: {
      temperature: 28,
      humidity: 65,
      rainfall: 15
    }
  },
  {
    id: '2',
    name: 'South Field',
    location: 'Trichy, Tamil Nadu, India',
    coordinates: [10.7905, 78.7047],
    size: 8.3,
    cropType: 'Wheat',
    plantingDate: '2024-02-01',
    healthScore: 92,
    status: 'healthy',
    lastUpdate: '1 hour ago',
    weather: {
      temperature: 26,
      humidity: 70,
      rainfall: 8
    }
  },
  {
    id: '3',
    name: 'East Field',
    location: 'Chennai, Tamil Nadu, India',
    coordinates: [12.9716, 79.1580],
    size: 15.2,
    cropType: 'Corn',
    plantingDate: '2024-01-20',
    healthScore: 78,
    status: 'warning',
    lastUpdate: '30 minutes ago',
    weather: {
      temperature: 30,
      humidity: 60,
      rainfall: 22
    }
  }
]

export const sampleSensorData = [
  { time: '00:00', soilMoisture: 65, temperature: 22, humidity: 70, ph: 6.8 },
  { time: '04:00', soilMoisture: 63, temperature: 20, humidity: 75, ph: 6.7 },
  { time: '08:00', soilMoisture: 68, temperature: 25, humidity: 65, ph: 6.9 },
  { time: '12:00', soilMoisture: 72, temperature: 30, humidity: 55, ph: 7.0 },
  { time: '16:00', soilMoisture: 70, temperature: 28, humidity: 60, ph: 6.9 },
  { time: '20:00', soilMoisture: 67, temperature: 24, humidity: 68, ph: 6.8 },
]

export const sampleAlerts = [
  {
    id: '1',
    type: 'warning',
    title: 'Low Soil Moisture',
    message: 'Soil moisture levels are below optimal in North Field. Consider irrigation.',
    timestamp: '2 hours ago',
    farm: 'North Field',
    isRead: false
  },
  {
    id: '2',
    type: 'error',
    title: 'Pest Detection',
    message: 'Potential pest activity detected in South Field. Immediate action required.',
    timestamp: '4 hours ago',
    farm: 'South Field',
    isRead: false
  },
  {
    id: '3',
    type: 'info',
    title: 'Weather Alert',
    message: 'Heavy rainfall expected in the next 24 hours. Prepare drainage systems.',
    timestamp: '6 hours ago',
    farm: 'All Farms',
    isRead: true
  },
  {
    id: '4',
    type: 'success',
    title: 'Irrigation Complete',
    message: 'Automated irrigation system has completed watering cycle in East Field.',
    timestamp: '8 hours ago',
    farm: 'East Field',
    isRead: true
  }
]

export const sampleClaims = [
  {
    id: '1',
    farmName: 'North Field',
    claimType: 'Weather Damage',
    status: 'approved',
    damageDate: '2024-01-15',
    estimatedLoss: 45000,
    submittedDate: '2024-01-16',
    claimNumber: 'CLM-2024-001'
  },
  {
    id: '2',
    farmName: 'South Field',
    claimType: 'Pest Damage',
    status: 'under_review',
    damageDate: '2024-01-20',
    estimatedLoss: 32000,
    submittedDate: '2024-01-21',
    claimNumber: 'CLM-2024-002'
  },
  {
    id: '3',
    farmName: 'East Field',
    claimType: 'Crop Damage',
    status: 'pending',
    damageDate: '2024-01-25',
    estimatedLoss: 28000,
    submittedDate: '2024-01-26',
    claimNumber: 'CLM-2024-003'
  }
]

export const sampleNotifications = [
  {
    id: '1',
    type: 'sms',
    category: 'alert',
    title: 'Low Soil Moisture Alert',
    message: 'Soil moisture levels in North Field are below 40%. Consider irrigation immediately.',
    timestamp: '2024-01-27T10:30:00Z',
    isRead: false,
    farmName: 'North Field'
  },
  {
    id: '2',
    type: 'email',
    category: 'success',
    title: 'Claim Approved',
    message: 'Your insurance claim CLM-2024-001 has been approved. Settlement amount: ₹45,000',
    timestamp: '2024-01-27T09:15:00Z',
    isRead: false
  },
  {
    id: '3',
    type: 'push',
    category: 'warning',
    title: 'Pest Detection',
    message: 'Potential pest activity detected in South Field. Please check your crops.',
    timestamp: '2024-01-27T08:45:00Z',
    isRead: true,
    farmName: 'South Field'
  }
]

export const quickQuestions = {
  en: [
    "What's the best time to water my crops?",
    "How do I prevent pest attacks?",
    "What fertilizer should I use?",
    "How to improve soil quality?",
    "Weather forecast for my area",
    "Crop disease identification help"
  ],
  ta: [
    "என் பயிர்களுக்கு எப்போது தண்ணீர் ஊற்ற வேண்டும்?",
    "பூச்சி தாக்குதல்களை எவ்வாறு தடுக்கலாம்?",
    "எந்த உரம் பயன்படுத்த வேண்டும்?",
    "மண்ணின் தரத்தை எவ்வாறு மேம்படுத்தலாம்?"
  ],
  hi: [
    "मेरी फसलों को कब पानी देना चाहिए?",
    "कीट हमलों को कैसे रोकें?",
    "कौन सा उर्वरक उपयोग करना चाहिए?",
    "मिट्टी की गुणवत्ता कैसे सुधारें?"
  ]
}





