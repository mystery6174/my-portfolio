import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { IconCheck, IconCode, IconCopy } from './Icons';

const snippets = [
  {
    id: 'lexmanager',
    filename: 'lexmanager_rbac.py',
    language: 'Python / Flask API',
    description: 'LexManager — JWT Token Verification & Senior Partner RBAC Guard',
    code: `# LexManager - Role-Based Access & Partner Approval Guard
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        token = auth_header.split(" ")[1] if auth_header.startswith("Bearer ") else None
        if not token:
            return jsonify({"error": "Token is missing!"}), 401

        data = jwt.decode(token, app.config["SECRET_KEY"], algorithms=["HS256"])
        user = fetch_user_by_id(data["user_id"])
        if not user or user.get("approval_status") in ["Revoked", "Blocked"]:
            return jsonify({"error": "Access revoked by Senior Managing Partner."}), 403

        g.current_user = user
        return f(*args, **kwargs)
    return decorated`,
  },
  {
    id: 'sentinel',
    filename: 'sentinel_risk_model.py',
    language: 'Python / Scikit-Learn',
    description: 'Sentinel — Random Forest Regional Road Accident Risk Predictor',
    code: `# Sentinel AI - Regional Road Accident Risk Scoring
from sklearn.ensemble import RandomForestClassifier

def train_risk_predictor(features_df, labels):
    model = RandomForestClassifier(n_estimators=200, max_depth=12, random_state=42)
    model.fit(features_df, labels)
    return model

def score_zone(model, zone_features):
    risk_prob = model.predict_proba([zone_features])[0][1]
    return {"risk_score": round(float(risk_prob) * 100, 1), "high_risk": risk_prob >= 0.65}`,
  },
  {
    id: 'esp32',
    filename: 'ESP32_Glove_Sensors.cpp',
    language: 'C++ / ESP32',
    description: 'EduSign Guardian Glove — Flex Sensor Mapping & Bluetooth Broadcast',
    code: `// EduSign Guardian Glove - Sensor Read & BT Transmission
#include "BluetoothSerial.h"

BluetoothSerial SerialBT;
const int FLEX_PINS[5] = {32, 33, 34, 35, 36};
int flexValues[5];

void setup() {
  Serial.begin(115200);
  SerialBT.begin("EduSign_Glove_BT");
  for (int i = 0; i < 5; i++) {
    pinMode(FLEX_PINS[i], INPUT);
  }
}

void loop() {
  String gesturePacket = "";
  for (int i = 0; i < 5; i++) {
    flexValues[i] = analogRead(FLEX_PINS[i]);
    gesturePacket += String(flexValues[i]) + (i < 4 ? "," : "");
  }
  SerialBT.println(gesturePacket);
  delay(50); // 20Hz Sampling Rate
}`,
  },
  {
    id: 'geofence',
    filename: 'GeofenceManager.java',
    language: 'Java / Android',
    description: 'Location-Based Quiz System — 2km Haversine Proximity Check',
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
        return (6371.0 * c) <= MAX_DISTANCE_KM;
    }
}`,
  },
  {
    id: '3dweb',
    filename: 'ScrollytellingEngine.js',
    language: 'JavaScript (ES6+)',
    description: 'Lajoie Food Truck — Scroll-Driven Claymation Frame Engine',
    code: `// Lajoie Food Truck - Scroll Frame Synchronization Engine
export class ScrollytellingEngine {
  constructor(canvasId, totalFrames) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.totalFrames = totalFrames;
    this.initScrollListener();
  }

  initScrollListener() {
    window.addEventListener('scroll', () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = window.scrollY / maxScroll;
      const frame = Math.min(this.totalFrames - 1, Math.floor(fraction * this.totalFrames));
      this.renderFrame(frame);
    });
  }
}`,
  },
];

function highlightLine(line) {
  const tokenRegex =
    /(\/\/.*$|#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:def|return|if|not|in|for|import|from|export|class|constructor|public|private|static|final|void|int|double|boolean|const|this|else|elif)\b|\b\d+(?:\.\d+)?\b|@\w+)/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls;
    if (token.startsWith('//') || token.startsWith('#')) {
      cls = 'text-[#A6787B] dark:text-[#64748B] italic';
    } else if (token.startsWith('"') || token.startsWith("'")) {
      cls = 'text-[#F6EBAA] dark:text-[#6EE7B7]';
    } else if (token.startsWith('@')) {
      cls = 'text-[#FDE047] dark:text-[#FBBF24]';
    } else if (/^\d/.test(token)) {
      cls = 'text-[#F9A8D4] dark:text-[#38BDF8]';
    } else {
      cls = 'text-[#F3E69A] dark:text-[#34D399] font-semibold';
    }
    parts.push(
      <span key={match.index} className={cls}>
        {token}
      </span>
    );
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts.length ? parts : ' ';
}

export default function CodeInspector() {
  const [activeTab, setActiveTab] = useState(snippets[0]);
  const [copied, setCopied] = useState(false);
  const [ref, isVisible] = useReveal();

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const lines = activeTab.code.split('\n');

  return (
    <section id="code-inspector" className="relative max-w-6xl mx-auto px-6 py-20">
      <div className="neu-divider mb-16 opacity-70" />
      <div ref={ref} className={`max-w-5xl mx-auto reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="neu-pill inline-flex items-center space-x-2 px-4 py-1.5 rounded-full text-xs font-mono theme-accent mb-4">
          <span>CODE UNDER THE HOOD</span>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold theme-text-main tracking-tight mb-4 uppercase">
          System <span className="opacity-80">Architecture &amp; Code</span>
        </h2>
        <p className="theme-text-muted text-base max-w-xl mb-10">
          Inspect production snippets powering LexManager RBAC, ESP32 sensor telemetry, geofencing math, and 3D scroll engines.
        </p>

        <div className="glass-panel rounded-3xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="neu-inset-sm flex flex-wrap gap-1.5 p-1.5 rounded-2xl">
              {snippets.map((snip) => (
                <button
                  key={snip.id}
                  onClick={() => setActiveTab(snip)}
                  className={`px-3.5 py-2 text-xs font-mono rounded-xl transition flex items-center gap-2 ${
                    activeTab.id === snip.id
                      ? 'neu-pill theme-text-main font-bold'
                      : 'theme-text-muted hover:opacity-100 opacity-80'
                  }`}
                >
                  <IconCode className="w-3.5 h-3.5 theme-accent" />
                  <span>{snip.filename}</span>
                </button>
              ))}
            </div>

            <button
              onClick={handleCopy}
              className="neu-btn px-3.5 py-2 rounded-xl theme-text-main text-xs font-mono inline-flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <IconCheck className="w-3.5 h-3.5 theme-accent" />
                  <span className="theme-accent font-bold">Copied</span>
                </>
              ) : (
                <>
                  <IconCopy className="w-3.5 h-3.5" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>

          <div className="neu-inset-sm px-4 py-2.5 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs font-mono theme-text-muted">
            <span>{activeTab.description}</span>
            <span className="neu-pill theme-accent px-2.5 py-0.5 rounded-md text-[11px] font-semibold">
              {activeTab.language}
            </span>
          </div>

          {/* Code Terminal Window */}
          <div className="rounded-2xl p-5 sm:p-6 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed bg-[#36090E] shadow-[inset_6px_6px_12px_#230408,inset_-6px_-6px_12px_#4B0F16] dark:bg-[#0A0E14] dark:shadow-[inset_6px_6px_12px_#000000,inset_-6px_-6px_12px_#2D3642]">
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, i) => (
                  <tr key={i} className="hover:bg-[#520F17]/40 dark:hover:bg-[#1C1F26]/70">
                    <td className="select-none pr-4 text-right text-[#A6787B] dark:text-[#475569] w-8 align-top">
                      {i + 1}
                    </td>
                    <td className="whitespace-pre text-[#F7ECE1] dark:text-[#E2E8F0]">{highlightLine(line)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
