'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  PaperAirplaneIcon,
  MicrophoneIcon,
  StopIcon,
  LanguageIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import { toast } from 'react-hot-toast'
import { sampleSensorData } from '@/lib/sampleData'

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
  language?: 'en' | 'ta' | 'hi'
}

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
  { code: 'hi', name: 'Hindi', flag: '🇮🇳' }
]

const quickQuestions = [
  "What's the best time to water my crops?",
  "How do I prevent pest attacks?",
  "What fertilizer should I use?",
  "How to improve soil quality?",
  "Weather forecast for my area",
  "Crop disease identification help"
]

const tamilQuestions = [
  "என் பயிர்களுக்கு எப்போது தண்ணீர் ஊற்ற வேண்டும்?",
  "பூச்சி தாக்குதல்களை எவ்வாறு தடுக்கலாம்?",
  "எந்த உரம் பயன்படுத்த வேண்டும்?",
  "மண்ணின் தரத்தை எவ்வாறு மேம்படுத்தலாம்?"
]

const hindiQuestions = [
  "मेरी फसलों को कब पानी देना चाहिए?",
  "कीट हमलों को कैसे रोकें?",
  "कौन सा उर्वरक उपयोग करना चाहिए?",
  "मिट्टी की गुणवत्ता कैसे सुधारें?"
]

export default function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI farming assistant. I can help you with crop advice, pest control, weather information, and more. How can I assist you today?',
      isUser: false,
      timestamp: new Date(),
      language: 'en'
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'ta' | 'hi'>('en')
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getQuickQuestions = () => {
    switch (selectedLanguage) {
      case 'ta':
        return tamilQuestions
      case 'hi':
        return hindiQuestions
      default:
        return quickQuestions
    }
  }

  const getAIResponse = async (userMessage: string, lang: 'en' | 'ta' | 'hi'): Promise<string> => {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage, language: lang }),
      })
      if (!res.ok) throw new Error('Chat API error')
      const data = await res.json()
      return data.reply || 'Sorry, I could not generate a response.'
    } catch {
      // Fallback to local, heuristic response using recent sensor data, crop/topic detection,
      // and message hashing to vary outputs deterministically.
      const avg = (key: 'soilMoisture' | 'temperature' | 'humidity' | 'ph') => {
        const values = sampleSensorData.map(d => d[key])
        return Math.round(values.reduce((a, b) => a + b, 0) / values.length)
      }
      const ctx = {
        soil: avg('soilMoisture'),
        temp: avg('temperature'),
        hum: avg('humidity'),
        ph: avg('ph'),
      }
      const lower = userMessage.toLowerCase()
      const crops = ['rice','paddy','wheat','maize','corn','millet','tomato','chilli','cotton','sugarcane','banana']
      const crop = crops.find(c => lower.includes(c)) || 'crops'
      const topic = lower.includes('irrigation') || lower.includes('water') ? 'water'
                  : lower.includes('pest') || lower.includes('aphid') || lower.includes('borer') ? 'pest'
                  : lower.includes('disease') || lower.includes('blight') || lower.includes('rust') ? 'disease'
                  : lower.includes('fertil') || lower.includes('npk') || lower.includes('urea') ? 'fertilizer'
                  : lower.includes('soil') || lower.includes('ph') || lower.includes('manure') ? 'soil'
                  : lower.includes('weather') || lower.includes('rain') || lower.includes('monsoon') ? 'weather'
                  : 'general'
      const hashString = (s: string) => s.split('').reduce((h, ch) => ((h << 5) - h + ch.charCodeAt(0)) | 0, 0)
      const variant = Math.abs(hashString(userMessage)) % 3

      const en = {
        water: [
          `For ${crop}: moisture ≈${ctx.soil}%. Irrigate early morning (6–8 AM). Two rounds this week: ~${Math.max(10, Math.min(18, Math.round(ctx.soil/5+12)))} mm each. Use mulch to reduce evaporation; avoid standing water >3 cm.`,
          `Schedule: keep soil at 60–75% for ${crop}. With current ${ctx.soil}%, apply a light irrigation today and reassess in 48 h. Prefer drip/sprinkler; check a 10 cm probe—if it forms a weak ball, irrigate within 24 h.`,
          `If leaves droop mid‑day, confirm at dawn before irrigating. Target ${Math.max(20, Math.min(30, ctx.soil + 5))} mm total this week split in 2–3 cycles. Prioritize wind‑calm hours to limit drift/evaporation.`,
        ],
        pest: [
          `Scout twice weekly. Use yellow/blue sticky traps (8–10/acre). Spray neem oil 3–5 ml/L + 2 g/L soap at dusk; repeat in 5–7 days. Remove heavily infested shoots. If severe, spot‑spray imidacloprid 0.3 ml/L (observe PHI).`,
          `IPM for ${crop}: sanitation, balanced NPK, avoid lush nitrogen. For soft‐bodied pests, neem 3 ml/L; for caterpillars, Bacillus thuringiensis per label. Encourage beneficials—avoid broad‑spectrum sprays.`,
          `Threshold check: treat only if >10–15% leaves infested. Rotate actives to avoid resistance. Keep borders weed‑free to limit pest bridges.`,
        ],
        disease: [
          `Isolate affected plants. Prune diseased parts and destroy away from field. Improve airflow; avoid overhead irrigation late evening. Copper oxychloride 2–3 g/L or bio‑fungicide (Trichoderma) as preventive—follow label.`,
          `For ${crop}: ensure drainage (humidity now ${ctx.hum}%), avoid leaf wetness >8 h. Use certified seed, sanitize tools, and rotate with non‑host crops next season.`,
          `Spot symptoms? Share clear photos. Interim care: remove debris, apply compost tea/Trichoderma drench near crown, and monitor 3–5 days.`,
        ],
        fertilizer: [
          `Split‑dose NPK for ${crop}: 10‑10‑10 in small rounds. With pH ≈${ctx.ph}, target 6.5–7.0. Add 2–3 t/acre compost; avoid large single urea doses—prefer weekly smaller feeds.`,
          `Top‑dress: urea 20–25 kg/acre + MOP 15–20 kg/acre if K‑deficient; irrigate lightly after. Foliar 19:19:19 at 2–3 g/L during active growth.`,
          `Micronutrients: add ZnSO₄ 5–10 kg/acre once per season if stunting/yellowing; chelated sprays 1–2 g/L. Always jar‑test before tank mixes.`,
        ],
        soil: [
          `Soil pH ≈${ctx.ph}. Add compost, reduce over‑tillage, and rotate crops. If pH <6.5, add ag‑lime gradually; if >7.5, add organic matter/sulfur‑based amendments over weeks.`,
          `Raise organic matter with 2–3 t/acre compost + cover crops. Test pH every 4–6 weeks and adjust in small steps; avoid drastic corrections.`,
          `Include bio‑inputs (PSB/Azotobacter) at planting. Maintain residues/mulch to protect soil biology and reduce evaporation.`,
        ],
        weather: [
          `Readings: ${ctx.temp}°C, ${ctx.hum}% RH. Plan irrigation pre‑rain, ensure drainage for heavy showers. Mulch exposed soil; stake/support plants to prevent lodging.`,
          `High humidity (${ctx.hum}%)—prefer morning sprays; add sticker if rain forecast. Avoid spraying in midday heat to reduce scorch.`,
          `During heat, irrigate smaller, frequent doses; provide shade nets for nurseries; avoid transplanting at noon.`,
        ],
        general: [
          `Snapshot → Moisture ${ctx.soil}%, Temp ${ctx.temp}°C, RH ${ctx.hum}%, pH ${ctx.ph}. Keep steady irrigation, add compost, scout twice weekly, and adjust fertilization based on visual cues.`,
          `For ${crop}: maintain moisture 60–75%, split nutrients weekly, and keep fields clean. Use traps and bio‑controls first; escalate to chemicals only if thresholds are crossed.`,
          `Focus on water use efficiency: mulch, drip if possible, and shallow morning irrigations. Rotate crops and add organic matter to stabilize yields.`,
        ],
      }
      const ta = {
        water: [
          `${crop}க்கு: ஈரப்பதம் ≈${ctx.soil}%. காலை 6–8 மணிக்கு 2 முறை பாசனம் (~12–15 mm). மழை/காற்று அதிகமாகும் நேரத்தை தவிர்க்கவும்; மல்ச் பயன்படுத்தவும்.`,
          `மண் 60–75% ஈரப்பதத்தில் இருக்கச் செய்யவும். 10 செ.மீ ஆழத்தில் மண் சோதனை—மெலிந்த உருண்டை ஆனால் 24 மணிநேரத்தில் பாசனம்.`,
          `இலைகள் குனிகையில் விடியற்காலில் மீண்டும் பார்த்து பாசனம் செய்யவும். வாரத்திற்கு ${Math.max(20, Math.min(30, ctx.soil + 5))} mm இலக்காகக் கொள்ளவும்.`,
        ],
        pest: [
          `வாரத்தில் 2 முறை கண்காணிப்பு. ஸ்டிக்கி டிராப்ஸ் 8–10/ஏக்கர். நீம் எண்ணெய் 3–5 ml/L + சோப்பு 2 g/L மாலை தெளிக்கவும்; 5–7 நாட்களில் மீண்டும்.`,
          `${crop}க்கு IPM: சுத்தம், சமநிலை NPK, மிகுந்த நைட்ரஜனை தவிர்க்கவும். தேவையானால் BT உயிர்க்கொல்லி வழிமுறைப்படி.`,
          `தொல்லை >10–15% என்றால் மட்டும் இரசாயனங்களை மாறி மாறி பயன்படுத்தவும்; எல்லை杂சைகளைக் கட்டுப்படுத்தவும்.`,
        ],
        disease: [
          `பாதிக்கப்பட்ட தாவரங்களைப் பிரிக்கவும். காற்றோட்டம் மேம்படுத்தவும்; மாலையிலான நீர்த்தூவலை தவிர்க்கவும். Trichoderma/செம்புச் சேர்மங்கள் லேபிள் படி.`,
          `செரிவுக் காலத்தில் வடிகால் உறுதி; கருவிகளை சுத்தமாக வைத்துக் கொள்ளவும்; அடுத்த சீசனில் மாற்றுப் பயிர்.`,
          `புகைப்படம் பகிரவும். இடைஞ்சலாக கம்போஸ்ட் டீ/Trichoderma துளைபாசனம் செய்யலாம்.`,
        ],
        fertilizer: [
          `${crop}: 10‑10‑10 NPK சின்ன தவணைகளில். pH ≈${ctx.ph}. 2–3 டன்/ஏக்கர் கம்போஸ்ட்; ஒரே நேரத்தில் அதிக யூரியாவை தவிர்க்கவும்.`,
          `மேல்சேர்க்கை: யூரியா 20–25 கி/ஏ + MOP 15–20 கி/ஏ (K குறைபாடு). பின்னர் மெலிதாக பாசனம்.`,
          `சிறு சத்துகள்: ZnSO₄ 5–10 கி/ஏ சீசனுக்கு ஒருமுறை; இலைத் தெளிப்பு 1–2 g/L.`,
        ],
        soil: [
          `pH ≈${ctx.ph}. கம்போஸ்ட் சேர்த்து, மண் உழுதலை குறைக்கவும். pH <6.5 என்றால் சுண்ணாம்பு மெதுவாக; >7.5 என்றால் இயற்கை பொருட்கள்/சல்பர்.`,
          `2–3 டன்/ஏ கம்போஸ்ட் + கவர் கிராப்ஸ். 4–6 வாரங்களுக்கு ஒருமுறை pH சோதனை செய்து சிறிய மாற்றங்கள்.`,
          `PSB/Azotobacter போன்ற பயோ-இன்புட்ஸ் சேர்த்து மண்ணின் உயிரியல் மேம்பாடு.`,
        ],
        weather: [
          `வெப்பநிலை ${ctx.temp}°C, RH ${ctx.hum}%. மழைக்கு முன் பாசனம், கனமழைக்குத் வடிகால். மல்ச் பயன்படுத்தவும்.`,
          `உயர் RH—காலை தெளிப்பு; மழை இருந்தால் ஸ்டிக்கர் சேர்க்கவும்.`,
          `வெயிலில் சிறு அளவு/அடிக்கடி பாசனம்; நடவு நேரத்தை காலை/மாலை மாற்றவும்.`,
        ],
        general: [
          `நிலை: ஈரப்பதம் ${ctx.soil}% • வெப்பநிலை ${ctx.temp}°C • RH ${ctx.hum}% • pH ${ctx.ph}. ஒழுங்கான பாசனம், கம்போஸ்ட், வாராந்திர கண்காணிப்பு.`,
          `${crop}க்கு: 60–75% ஈரப்பதம், வாராந்திர பிரிக்கப்பட்ட ஊட்டச்சத்து, IPM முன்னுரிமை.`,
          `நீர் மேலாண்மை: மல்ச், ட்ரிப் சாத்தியமானால், காலை பாசனம். மண் ஆரோக்கியத்தை உயர்த்த சுவடுகளை விடவும்.`,
        ],
      }
      const hi = {
        water: [
          `${crop} के लिए नमी ≈${ctx.soil}%. सुबह 6–8 बजे सिंचाई; इस हफ्ते 2 चक्र, ~${Math.max(10, Math.min(18, Math.round(ctx.soil/5+12)))} mm प्रत्येक. मल्च लगाएँ; 3 सेमी से ज़्यादा पानी न ठहरे।`,
          `मिट्टी 60–75% नमी पर रखें। 10 सेमी पर जाँच—कमज़ोर बॉल बने तो 24 घंटे में सिंचाई करें।`,
          `यदि पत्ते दोपहर में झुकते हैं, भोर में कन्फर्म करें। कुल ${Math.max(20, Math.min(30, ctx.soil + 5))} mm/सप्ताह को 2–3 भागों में दें।`,
        ],
        pest: [
          `सप्ताह में 2 बार स्काउटिंग। स्टिकी ट्रैप 8–10/एकड़। नीम तेल 3–5 ml/L + साबुन 2 g/L शाम को; 5–7 दिन में दोहराएँ।`,
          `${crop} के लिए IPM: स्वच्छता, संतुलित NPK, अति नाइट्रोजन से बचें। आवश्यक हो तो BT जैव‑कीटनाशी लेबल अनुसार।`,
          `जब >10–15% पत्तियाँ प्रभावित हों तभी रासायनिक दवा; सक्रिय तत्वों को घुमाएँ। बॉर्डर की घास हटाएँ।`,
        ],
        disease: [
          `संक्रमित पौधों को अलग करें। हवा का प्रवाह बढ़ाएँ; देर शाम ओवरहेड सिंचाई न करें। Trichoderma/कॉपर यौगिक लेबल अनुसार।`,
          `ऊँची आर्द्रता (${ctx.hum}%) में पत्तों की नमी 8 घंटे से ज़्यादा न रहे। स्वच्छ उपकरण और गैर‑होस्ट फसल चक्र अपनाएँ।`,
          `स्पष्ट फोटो साझा करें। कॉम्पोस्ट टी/Trichoderma ड्रेंच अस्थायी उपाय के तौर पर करें।`,
        ],
        fertilizer: [
          `${crop}: 10‑10‑10 NPK छोटे डोज़ में। pH ≈${ctx.ph}. 2–3 टन/एकड़ कम्पोस्ट; बड़े उrea डोज़ से बचें।`,
          `टॉप‑ड्रेस: यूरिया 20–25 किग्रा/एकड़ + MOP 15–20 किग्रा/एकड़ (यदि K कमी हो); बाद में हल्की सिंचाई।`,
          `माइक्रो: ZnSO₄ 5–10 किग्रा/एकड़/सीज़न; पत्ती स्प्रे 1–2 g/L.`,
        ],
        soil: [
          `pH ≈${ctx.ph}. कम्पोस्ट जोड़ें, अत्यधिक जुताई से बचें, फसल चक्र अपनाएँ। pH <6.5 पर चुना, >7.5 पर कार्बनिक/सल्फर स्रोत धीरे‑धीरे।`,
          `2–3 टन/एकड़ कम्पोस्ट + कवर क्रॉप्स; pH हर 4–6 हफ्ते जाँचें और छोटे कदमों में सुधार करें।`,
          `PSB/Azotobacter जैसे जैव‑इनपुट मिलाएँ। मल्च से मिट्टी जीवंत रहेगी।`,
        ],
        weather: [
          `रीडिंग्स: ${ctx.temp}°C, RH ${ctx.hum}%. बारिश से पहले सिंचाई; भारी बारिश के लिए निकास सुनिश्चित करें।`,
          `उच्च RH में सुबह स्प्रे करें; वर्षा पूर्व स्टिकर जोड़ें।`,
          `गर्मी में छोटे‑छोटे और बार‑बार सिंचाई; नर्सरी पर शेड नेट।`,
        ],
        general: [
          `स्नैपशॉट: नमी ${ctx.soil}% • तापमान ${ctx.temp}°C • RH ${ctx.hum}% • pH ${ctx.ph}. नियमित सिंचाई/कम्पोस्ट/स्काउटिंग रखें।`,
          `${crop} के लिए: 60–75% नमी, साप्ताहिक विभाजित पोषण, और IPM प्राथमिकता।`,
          `जल उपयोग दक्षता बढ़ाएँ: मल्च, ड्रिप (यदि संभव), और सुबह सिंचाई।`,
        ],
      }
      const bank = lang === 'ta' ? ta : lang === 'hi' ? hi : en
      const arr = bank[topic as keyof typeof bank] as string[]
      return arr[(variant % arr.length + arr.length) % arr.length]
    }
  }

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
      language: selectedLanguage
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setIsLoading(true)

    try {
      const aiResponse = await getAIResponse(inputText, selectedLanguage)
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        isUser: false,
        timestamp: new Date(),
        language: selectedLanguage
      }
      setMessages(prev => [...prev, aiMessage])
    } catch {
      toast.error('Failed to get response. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickQuestion = (question: string) => {
    setInputText(question)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
            <SparklesIcon className="h-6 w-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">AI Farming Assistant</h3>
            <p className="text-sm text-gray-500">Powered by OpenAI</p>
          </div>
        </div>
        
        {/* Language Selector */}
        <div className="flex items-center space-x-2">
          <LanguageIcon className="h-5 w-5 text-gray-400" />
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value as 'en' | 'ta' | 'hi')}
            className="text-sm border border-gray-300 rounded-md px-2 py-1 focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4" aria-live="polite" aria-atomic="false" role="log">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isUser
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${
                  message.isUser ? 'text-green-100' : 'text-gray-500'
                }`}>
                  {message.timestamp.toLocaleTimeString()}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="bg-gray-100 rounded-lg px-4 py-2">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Questions */}
      <div className="p-4 border-t border-gray-200">
        <p className="text-sm text-gray-600 mb-3">Quick questions:</p>
        <div className="flex flex-wrap gap-2">
          {getQuickQuestions().slice(0, 3).map((question, index) => (
            <button
              key={index}
              onClick={() => handleQuickQuestion(question)}
              className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition-colors duration-200"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <label htmlFor="chat-input" className="sr-only">Chat input</label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={`Ask me anything about farming in ${languages.find(l => l.code === selectedLanguage)?.name}...`}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              rows={1}
              disabled={isLoading}
              id="chat-input"
            />
          </div>
          
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`p-2 rounded-lg transition-colors duration-200 ${
              isRecording 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
            title={isRecording ? 'Stop recording' : 'Start recording'}
            aria-pressed={isRecording}
            aria-label={isRecording ? 'Stop voice recording' : 'Start voice recording'}
          >
            {isRecording ? (
              <StopIcon className="h-5 w-5" />
            ) : (
              <MicrophoneIcon className="h-5 w-5" />
            )}
          </button>
          
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isLoading}
            className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            aria-label="Send message"
          >
            <PaperAirplaneIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

