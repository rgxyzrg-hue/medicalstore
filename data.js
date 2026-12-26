// हर हफ्ते सिर्फ़ यह फ़ाइल बदलनी है. स्थिति: 2 = उपलब्ध, 1 = कम बचा, 0 = अभी नहीं
const UPDATED = "26 दिसंबर 2026";
const STOCK = [
["Paracetamol 500 mg","टैबलेट","बुखार और दर्द",2],["Paracetamol 250 mg/5 ml","सिरप","बुखार और दर्द",2],["Ibuprofen 400 mg","टैबलेट","बुखार और दर्द",2],["Diclofenac Gel","जेल","बुखार और दर्द",1],["Aceclofenac 100 mg","टैबलेट","बुखार और दर्द",2],
["Cetirizine 10 mg","टैबलेट","सर्दी और एलर्जी",2],["Levocetirizine 5 mg","टैबलेट","सर्दी और एलर्जी",2],["Montelukast 10 mg","टैबलेट","सर्दी और एलर्जी",1],["Saline Nasal Drops","ड्रॉप","सर्दी और एलर्जी",2],["Ambroxol Syrup","सिरप","सर्दी और एलर्जी",0],
["Pantoprazole 40 mg","टैबलेट","पेट",2],["Omeprazole 20 mg","कैप्सूल","पेट",2],["ORS Powder","पाउच","पेट",2],["Zinc Sulphate 20 mg","टैबलेट","पेट",2],["Domperidone 10 mg","टैबलेट","पेट",1],["Antacid Suspension","सिरप","पेट",2],
["Metformin 500 mg","टैबलेट","शुगर",2],["Glimepiride 1 mg","टैबलेट","शुगर",2],["Sitagliptin 100 mg","टैबलेट","शुगर",1],["Insulin Glargine","इंजेक्शन","शुगर",2],["Glucometer Strips","किट","शुगर",2],
["Amlodipine 5 mg","टैबलेट","बीपी और हृदय",2],["Telmisartan 40 mg","टैबलेट","बीपी और हृदय",2],["Atorvastatin 10 mg","टैबलेट","बीपी और हृदय",2],["Metoprolol 25 mg","टैबलेट","बीपी और हृदय",1],["Aspirin 75 mg","टैबलेट","बीपी और हृदय",2],
["Amoxicillin 500 mg","कैप्सूल","एंटीबायोटिक",2],["Azithromycin 500 mg","टैबलेट","एंटीबायोटिक",2],["Cefixime 200 mg","टैबलेट","एंटीबायोटिक",1],["Doxycycline 100 mg","कैप्सूल","एंटीबायोटिक",0],
["Calcium + Vitamin D3","टैबलेट","विटामिन",2],["Vitamin B Complex","कैप्सूल","विटामिन",2],["Iron + Folic Acid","टैबलेट","विटामिन",2],["Vitamin C 500 mg","टैबलेट","विटामिन",2]
];
