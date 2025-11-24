import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Confetti from "react-confetti";

export default function ApologyApp({ friendName = "Yusuf Ayaz" }) {
  const [step, setStep] = useState("start");
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 0 });
  const [showConfetti, setShowConfetti] = useState(false);

  const kacirButon = () => {
    const randX = Math.floor(Math.random() * 350) - 175;
    const randY = Math.floor(Math.random() * 350) - 175;
    setButtonPosition({ x: randX, y: randY });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-300 via-pink-300 to-yellow-300 p-4 relative overflow-hidden">
      {showConfetti && <Confetti numberOfPieces={200} gravity={0.15} />}

      <Card className="p-6 max-w-md w-full text-center shadow-2xl rounded-2xl border-4 border-white backdrop-blur-xl bg-white/60">
        <CardContent>

          {/* START */}
          {step === "start" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h1 className="text-2xl font-bold mb-4 animate-pulse">
                🎮 Renkli Mini Oyun: Arkadaşınla Barış
                <span className='text-blue-600 font-extrabold'> {friendName}</span>
              </h1>
              <p className="mb-6 text-gray-600">Barışmak için bu oyunu tamamla. Kaçan butona dikkat et 😄</p>

              <div className="flex justify-center gap-4 relative h-24">
                <Button
                  className="rounded-2xl px-6 py-2"
                  onClick={() => setStep("confirm")}
                >
                  🎉 Evet!
                </Button>

                <motion.button
                  className="bg-red-400 text-white rounded-2xl px-6 py-2 absolute"
                  style={{ transform: `translate(${buttonPosition.x}px, ${buttonPosition.y}px) rotate(${buttonPosition.x}deg) scale(1.1)` }}  ${buttonPosition.y}px) rotate(${buttonPosition.x}deg) scale(1.1)` }}px, ${buttonPosition.y}px)` }}
                  onMouseEnter={() => {
                  kacirButon();
                }}
                  onClick={() => { kacirButon(); alert('💀 Bu oyunda HAYIR yok! Level asla geçilemez.'); setStep("start"); }}
                >
                  ❌ Hayır (yakala bakalım 😏)
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* CONFIRM */}
          {step === "confirm" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-xl font-semibold mb-4">Emin misin 🤨</h2>
              <p className="text-gray-700 mb-6">İyi düşün… barışmak bazen en iyi level atlama yoludur 💫</p>
              <Button className="rounded-2xl px-6 py-2" onClick={() => setStep("level2")}>Evet eminim</Button>
            </motion.div>
          )}

          {/* LEVEL 2 */}
          {step === "level2" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-xl font-bold mb-4">✨ Level 2: Son Bir Adım</h2>
              <p className="text-gray-700 mb-6">Barışmanın kilidini açmak için butona bas 👉</p>
              <Button className="rounded-2xl px-6 py-2" onClick={() => { setStep("message"); setShowConfetti(true); }}>Kilidi Aç</Button>
            </motion.div>
          )}

          {/* MESSAGE */}
          {step === "message" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-xl font-semibold mb-4">🎁 Gönderebileceğin Özel Mesaj</h2>
              <p className="text-gray-700 mb-6">
                "Son zamanlarda aramız biraz gergindi biliyorum ama seni gerçekten önemsiyorum. Konuşup aramızdaki şeyi düzeltmek isterim. Çünkü arkadaşlığımız benim için değerli. ❤️"
              </p>
              <Button
                className="rounded-2xl px-6 py-2"
                onClick={() => navigator.clipboard.writeText("Son zamanlarda aramız biraz gergindi biliyorum ama seni gerçekten önemsiyorum. Konuşup aramızdaki şeyi düzeltmek isterim. Çünkü arkadaşlığımız benim için değerli. ❤️")}
              >
                Mesajı Kopyala 📩
              </Button>
            </motion.div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
