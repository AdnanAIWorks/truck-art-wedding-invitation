import React, { useState, useEffect } from 'react';
import { weddingConfig } from '../../config/weddingConfig';
import { SceneVideoBackground } from '../common/SceneVideoBackground';
import { Clock } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface TruckNumberPlateProps {
  targetDate?: string;
  videoSrc?: string;
  isActive?: boolean;
}

export const TruckNumberPlate: React.FC<TruckNumberPlateProps> = ({
  targetDate = weddingConfig.weddingDay.countdownTarget,
  videoSrc = weddingConfig.media.videoScenes.scene08Countdown,
  isActive = true,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-6 overflow-hidden select-none">
      {/* 100% Full-Screen Prominent Google Flow Video (Truck Travels Under Moonlight) */}
      <SceneVideoBackground videoSrc={videoSrc} isActive={isActive} />

      {/* TOP: Header Badge */}
      <div className="relative z-20 w-full max-w-sm mx-auto flex items-center justify-between pt-2">
        <span className="font-plate text-[10px] tracking-widest text-amber-300 font-bold bg-black/60 px-3 py-1 rounded-full border border-amber-400/50 backdrop-blur-md">
          SCENE 08 • LIVE COUNTDOWN
        </span>
        <span className="text-[11px] text-amber-200/90 font-medium tracking-wide flex items-center gap-1.5 bg-black/60 px-3 py-1 rounded-full border border-amber-400/30 backdrop-blur-md">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          The Celebration Is Near
        </span>
      </div>

      {/* BOTTOM: Authentic Pakistani Truck Number Plate Countdown */}
      <div className="relative z-20 w-full max-w-sm sm:max-w-md mx-auto pb-4">
        <div className="p-1 chamak-patti-border rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)]">
          <div className="relative bg-black/85 backdrop-blur-lg border-2 border-[#F4B41A] rounded-xl p-4 text-center">
            
            {/* Provincial Header */}
            <div className="flex items-center justify-between border-b border-amber-400/30 pb-1.5 mb-2">
              <span className="font-plate text-[10px] tracking-widest text-amber-400 font-bold">
                {weddingConfig.weddingDay.numberPlateCity} • PAKISTAN
              </span>
              <span className="text-xs">🇵🇰</span>
              <span className="font-urdu text-xs text-amber-300 font-bold">
                {weddingConfig.weddingDay.cityUrdu}
              </span>
            </div>

            {/* Registration Mark */}
            <div className="font-plate text-3xl sm:text-4xl font-black tracking-widest text-[#F4B41A] my-0.5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              {weddingConfig.weddingDay.numberPlateText}
            </div>

            {/* 4 Flip Countdown Units */}
            <div className="grid grid-cols-4 gap-2 mt-2 pt-2 border-t border-amber-400/30">
              {[
                { label: 'DAYS', urdu: 'دن', value: timeLeft.days },
                { label: 'HOURS', urdu: 'گھنٹے', value: timeLeft.hours },
                { label: 'MINUTES', urdu: 'منٹ', value: timeLeft.minutes },
                { label: 'SECONDS', urdu: 'سیکنڈ', value: timeLeft.seconds },
              ].map((unit, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="relative w-full aspect-square bg-[#051E17] border border-amber-400/60 rounded-lg flex items-center justify-center shadow-md overflow-hidden">
                    <div className="absolute inset-x-0 top-1/2 h-0.5 bg-black/50 z-10" />
                    <span className="font-plate text-lg sm:text-xl font-black text-white">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="font-plate text-[8px] text-amber-400 font-bold mt-1">
                    {unit.label}
                  </span>
                  <span className="font-urdu text-[9px] text-amber-200/80 -mt-1">
                    {unit.urdu}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
