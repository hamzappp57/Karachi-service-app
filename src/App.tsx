/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Activity, 
  Map as MapIcon, 
  ChevronRight, 
  Zap, 
  Calendar, 
  ShieldCheck, 
  User,
  Navigation
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [isLive, setIsLive] = useState(true);

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-7xl mx-auto flex items-center justify-center">
      <div className="grid grid-cols-12 grid-rows-6 gap-4 w-full h-full max-h-[900px]">
        
        {/* Main Route Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="col-span-12 lg:col-span-8 row-span-4 bento-card relative overflow-hidden p-0 group"
        >
          <div className="absolute inset-0 map-gradient opacity-50" />
          
          {/* Animated Route Path SVG */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg width="100%" height="100%" viewBox="0 0 600 400" fill="none" className="transform scale-110">
              <motion.path 
                d="M50 350C100 320 150 380 200 340C250 300 300 320 350 250C400 180 450 200 500 150C550 100 580 120 600 80" 
                stroke="var(--color-brand-accent)" 
                strokeWidth="4" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
              <motion.circle 
                cx="50" cy="350" r="8" fill="var(--color-brand-accent)"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 }}
              />
              <motion.circle 
                cx="500" cy="150" r="6" fill="white"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.5 }}
              />
            </svg>
          </div>

          <div className="absolute top-8 left-8 z-10">
            <span className="text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500 mb-1 block">Current Route</span>
            <h2 className="text-4xl font-black tracking-tight text-white group-hover:text-brand-accent transition-colors">Canyon Ridge Loop</h2>
          </div>

          <div className="absolute bottom-8 left-8 right-8 z-10 flex flex-wrap justify-between items-end gap-6">
            <div className="bg-black/40 backdrop-blur-xl border border-white/5 rounded-3xl p-6 flex gap-10">
              <MetricItem label="Distance" value="32.4" unit="km" />
              <MetricItem label="Elevation" value="840" unit="m" />
              <MetricItem label="Est. Time" value="1:45" unit="h" />
            </div>
            
            <button className="h-14 w-14 rounded-full bg-brand-accent flex items-center justify-center text-black shadow-2xl shadow-brand-accent/20 hover:scale-110 active:scale-95 transition-all cursor-pointer">
              <Navigation className="w-6 h-6" />
            </button>
          </div>
        </motion.div>

        {/* Live Metrics Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="col-span-12 md:col-span-6 lg:col-span-4 row-span-2 bento-card group flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div className="bg-brand-accent/10 p-3 rounded-2xl group-hover:bg-brand-accent/20 transition-colors">
              <Activity className="w-6 h-6 text-brand-accent" />
            </div>
            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Live Metrics</span>
          </div>
          <div className="mt-6">
            <div className="text-6xl font-black accent-text tabular-nums leading-none">142</div>
            <div className="text-zinc-500 text-[10px] uppercase font-bold tracking-[0.2em] mt-2 italic">BPM • Heart Rate Zone 4</div>
          </div>
          <div className="w-full h-1.5 bg-zinc-800 rounded-full mt-6 overflow-hidden">
            <motion.div 
              className="h-full bg-brand-accent"
              initial={{ width: 0 }}
              animate={{ width: "75%" }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Power Analysis Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="col-span-12 md:col-span-6 lg:col-span-4 row-span-2 bento-card bg-gradient-to-br from-[#1C1C1E] to-[#151517] group overflow-hidden"
        >
          <div className="flex flex-col gap-1 mb-4">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-[0.2em]">Performance</span>
            <h3 className="text-xl font-black text-white group-hover:text-brand-accent transition-colors">Power Zone 3</h3>
          </div>
          
          <div className="flex items-end gap-2 h-24 mb-4">
            {[30, 45, 100, 80, 70, 40, 25].map((height, i) => (
              <motion.div 
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: 0.4 + (i * 0.1) }}
                className={`w-full rounded-t-lg ${height > 75 ? 'bg-brand-accent' : 'bg-zinc-800'}`}
              />
            ))}
          </div>
          
          <div className="flex justify-between text-[10px] font-black text-zinc-500 uppercase tracking-widest">
            <span>215W AVG</span>
            <span>342W PEAK</span>
          </div>
        </motion.div>

        {/* Weekly Goals Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="col-span-12 lg:col-span-4 row-span-2 bento-card"
        >
          <div className="flex justify-between items-center mb-6">
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Weekly Progress</h4>
            <span className="accent-text text-xs font-black italic">84%</span>
          </div>
          
          <div className="space-y-4">
            <div className="text-3xl font-black">
              168.2 <span className="text-zinc-500 text-sm font-bold">/ 200km</span>
            </div>
            
            <div className="grid grid-cols-7 gap-1.5 h-12">
              {[true, true, true, false, true, false, 'dashed'].map((status, i) => (
                <div 
                  key={i} 
                  className={`rounded-xl ${
                    status === true ? 'bg-brand-accent' : 
                    status === false ? 'bg-zinc-800' : 
                    'border border-zinc-800 border-dashed'
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Profile / Stats Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="col-span-12 md:col-span-6 lg:col-span-4 row-span-2 bento-card p-0 overflow-hidden flex flex-col"
        >
          <div className="p-6 pb-2 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-accent to-zinc-700 flex items-center justify-center p-[2px]">
              <div className="w-full h-full rounded-full bg-brand-bg flex items-center justify-center overflow-hidden">
                <User className="text-zinc-500 w-6 h-6" />
              </div>
            </div>
            <div>
              <div className="text-lg font-black tracking-tight leading-none mb-1">Alex Honnold</div>
              <div className="text-[10px] text-brand-accent font-black uppercase tracking-widest">PRO Member</div>
            </div>
          </div>
          
          <div className="px-6 flex-grow flex flex-col justify-center gap-1">
            <StatRow label="Cadence" value="88" unit="rpm" />
            <StatRow label="Calories" value="1,240" unit="kcal" />
            <StatRow label="Weight Ratio" value="3.2" unit="w/kg" last />
          </div>
        </motion.div>

        {/* System Status Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className={`col-span-12 md:col-span-6 lg:col-span-4 row-span-2 bento-card border-none transition-colors duration-500 ${isLive ? 'bg-brand-accent text-black' : 'bg-zinc-900 text-zinc-500'}`}
        >
          <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-start">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60">System Status</div>
              <ShieldCheck className="w-6 h-6" />
            </div>
            
            <div className="py-4">
              <div className="text-4xl font-black tracking-tight leading-[0.9]">
                LIVETRACK<br/>{isLive ? 'ACTIVE' : 'OFFLINE'}
              </div>
              <p className="text-[10px] mt-2 font-bold uppercase tracking-wider opacity-60">
                {isLive ? '3 contacts are monitoring your ride' : 'Start sharing your location'}
              </p>
            </div>
            
            <button 
              onClick={() => setIsLive(!isLive)}
              className="bg-black text-white text-[10px] font-black py-3 px-6 rounded-2xl w-full uppercase tracking-[0.1em] hover:scale-[1.02] active:scale-95 transition-transform"
            >
              {isLive ? 'Stop Sharing' : 'Start Sharing'}
            </button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}

function MetricItem({ label, value, unit }: { label: string, value: string, unit: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">{label}</span>
      <span className="text-3xl font-black tracking-tight leading-none">
        {value} <span className="text-sm font-medium text-zinc-400">{unit}</span>
      </span>
    </div>
  );
}

function StatRow({ label, value, unit, last = false }: { label: string, value: string, unit: string, last?: boolean }) {
  return (
    <div className={`flex justify-between items-center py-3 ${!last ? 'border-b border-white/5' : ''}`}>
      <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">{label}</span>
      <span className="font-bold text-sm tracking-tight">{value} <span className="text-[10px] text-zinc-500 uppercase">{unit}</span></span>
    </div>
  );
}