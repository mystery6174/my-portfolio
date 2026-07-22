import React, { useState } from 'react';

const snippets = [
  {
    id: "esp32",
    filename: "ESP32_Glove_Sensors.cpp",
    language: "C++ / ESP32",
    description: "ESP32 Flex Sensor Gesture Mapping & Bluetooth Serial Broadcast",
    code: `// EduSign Guardian Glove - Sensor Read & BT Transmission
#include "BluetoothSerial.h"

BluetoothSerial SerialBT;
const int FLEX_PINS[5] = {32, 33, 34, 35, 36};
int flexValues[5];

void setup() {
  Serial.begin(115200);
  SerialBT.begin("EduSign_Glove_BT");
  for(int i = 0; i < 5; i++) {
    pinMode(FLEX_PINS[i], INPUT);
  }
}

void loop() {
  String gesturePacket = "";
  for(int i = 0; i < 5; i++) {
    flexValues[i] = analogRead(FLEX_PINS[i]);
    gesturePacket += String(flexValues[i]) + (i < 4 ? "," : "");
  }
  
  // Broadcast packet to Flutter Mobile Companion App
  SerialBT.println(gesturePacket);
  delay(50); // 20Hz Sampling Rate
}`
  },
  {
    id: "geofence",
    filename: "GeofenceManager.java",
    language: "Java / Android",
    description: "2km Proximity Haversine Formula for Quiz Unlock Authorization",
    code: `// Location-Based Quiz System - Geofence Distance Check
public class GeofenceManager {
    private static final double CAMPUS_LAT = 19.188608;
    private static final double CAMPUS_LNG = 72.980425;
    private static final double MAX_DISTANCE_KM = 2.0;

    public static boolean isWithinQuizZone(double userLat, double userLng) {
        double dLat = Math.toRadians(userLat - CAMPUS_LAT);
        double dLng = Math.toRadians(userLng - CAMPUS_LNG);

        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(CAMPUS_LAT)) * Math.cos(Math.toRadians(userLat)) *
                   Math.sin(dLng / 2) * Math.sin(dLng / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        double distanceKm = 6371.0 * c; // Earth radius in km

        return distanceKm <= MAX_DISTANCE_KM;
    }
}`
  },
  {
    id: "3dweb",
    filename: "ScrollytellingEngine.js",
    language: "JavaScript (ES6+)",
    description: "Scroll-Driven Claymation Frame Renderer & Web Audio Controller",
    code: `// Lajoie Food Truck - Scroll Frame Synchronization Engine
export class ScrollytellingEngine {
  constructor(canvasId, totalFrames) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.totalFrames = totalFrames;
    this.currentFrame = 0;
    this.initScrollListener();
  }

  initScrollListener() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const scrollFraction = scrollTop / maxScroll;
      
      this.currentFrame = Math.min(
        this.totalFrames - 1,
        Math.floor(scrollFraction * this.totalFrames)
      );
      this.renderFrame(this.currentFrame);
    });
  }

  renderFrame(frameIndex) {
    const img = this.images[frameIndex];
    if (img && img.complete) {
      this.ctx.drawImage(img, 0, 0, this.canvas.width, this.canvas.height);
    }
  }
}`
  }
];

export default function CodeInspector() {
  const [activeTab, setActiveTab] = useState(snippets[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="code-inspector" className="relative max-w-6xl mx-auto px-6 py-20 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800/60 dark:text-emerald-400 mb-3">
          <span>CODE UNDER THE HOOD</span>
        </div>
        
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
          System <span className="text-emerald-600 dark:text-emerald-400">Architecture & Code</span>
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-base max-w-xl mb-10">
          Inspect production code snippets powering my hardware sensors, geofencing algorithms, and 3D web engines.
        </p>

        {/* Code Inspector Box */}
        <div className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-slate-900 text-slate-100 shadow-xl overflow-hidden">
          
          {/* File Tabs Header */}
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 bg-slate-950 px-4 pt-3">
            <div className="flex flex-wrap gap-2">
              {snippets.map((snip) => (
                <button
                  key={snip.id}
                  onClick={() => setActiveTab(snip)}
                  className={`px-4 py-2 text-xs font-mono rounded-t-lg transition flex items-center space-x-2 ${
                    activeTab.id === snip.id
                      ? 'bg-slate-900 text-emerald-400 border-t-2 border-emerald-500 font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
                  }`}
                >
                  <span>📄</span>
                  <span>{snip.filename}</span>
                </button>
              ))}
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="mb-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-mono transition flex items-center space-x-1.5"
            >
              <span>{copied ? '✓ Copied' : '📋 Copy Code'}</span>
            </button>
          </div>

          {/* Code Subtitle Banner */}
          <div className="bg-slate-900/90 px-6 py-3 border-b border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
            <span>{activeTab.description}</span>
            <span className="bg-emerald-950 text-emerald-400 border border-emerald-800/60 px-2 py-0.5 rounded text-[11px]">
              {activeTab.language}
            </span>
          </div>

          {/* Code Body Block */}
          <div className="p-6 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed bg-slate-950 text-slate-200">
            <pre>
              <code>{activeTab.code}</code>
            </pre>
          </div>

        </div>

      </div>
    </section>
  );
}
