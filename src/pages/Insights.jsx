// import Header from "../components/header";

// export default function Insights() {
//   return (
//     <div className="flex-1 p-6 overflow-auto">

//       {/* HEADER */}
//       <Header title="AI Insights & Predictions" />

//       {/* MAIN GRID */}
//       <div className="grid grid-cols-2 gap-6 mt-6">

//         {/* LEFT - AI SUMMARY */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">AI Summary</h2>

//           <ul className="text-sm text-gray-600 space-y-3">
//             <li>✔ 32% reduction in water leakage</li>
//             <li>✔ 45% faster anomaly detection</li>
//             <li>✔ 60% quicker response time</li>
//             <li>✔ Predictive alerts before failures</li>
//           </ul>
//         </div>

//         {/* RIGHT - RISK ZONES */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">High Risk Zones</h2>

//           <div className="space-y-4">

//             <RiskItem zone="Z2 - Central Hub" risk="HIGH" percent={92} />
//             <RiskItem zone="Z3 - East Sector" risk="MEDIUM" percent={74} />
//             <RiskItem zone="Z1 - North District" risk="LOW" percent={35} />

//           </div>
//         </div>

//       </div>

//       {/* PREDICTIONS */}
//       <div className="bg-white p-6 rounded-2xl border shadow-sm mt-6">
//         <h2 className="font-semibold mb-4">Predicted Events (Next 24 hrs)</h2>

//         <div className="space-y-3 text-sm text-gray-600">
//           <p>⚠ Possible pressure drop in Zone 2 (85% confidence)</p>
//           <p>⚠ Leakage probability in Zone 3 (72% confidence)</p>
//           <p>✔ Stable flow expected in Zone 1</p>
//         </div>
//       </div>

//     </div>
//   );
// }

// /* COMPONENT */
// function RiskItem({ zone, risk, percent }) {
//   const color =
//     risk === "HIGH"
//       ? "text-red-500"
//       : risk === "MEDIUM"
//       ? "text-yellow-500"
//       : "text-green-500";

//   return (
//     <div>
//       <div className="flex justify-between text-sm mb-1">
//         <span>{zone}</span>
//         <span className={color}>{risk}</span>
//       </div>

//       <div className="w-full h-2 bg-gray-200 rounded-full">
//         <div
//           className="h-2 bg-black rounded-full"
//           style={{ width: `${percent}%` }}
//         ></div>
//       </div>
//     </div>
//   );
// }

// import Header from "../components/header";

// export default function Insights() {
//   return (
//     <div className="flex-1 p-6 overflow-auto">

//       <Header title="AI Insights & Predictions" />

//       {/* TOP GRID */}
//       <div className="grid grid-cols-2 gap-6 mt-6">

//         {/* LEFT - RISK ANALYSIS */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">⚡ Predictive Risk Analysis</h2>

//           <RiskCard
//             title="Potential Leakage Risk in Zone Z3"
//             zone="Z3 - SEG_445"
//             probability={78}
//             analysis="Gradual pressure decline pattern detected"
//             action="Increase monitoring frequency and prepare maintenance crew"
//             time="Next 2 hours"
//           />

//           <RiskCard
//             title="Pressure Anomaly Likely in Zone Z1"
//             zone="Z1 - SEG_123"
//             probability={65}
//             analysis="Historical pattern suggests peak-hour stress"
//             action="Consider preemptive valve adjustment"
//             time="Within 4 hours"
//           />
//         </div>

//         {/* RIGHT - RECOMMENDATIONS */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">💡 Smart Recommendations</h2>

//           <ActionCard
//             title="Immediate Valve Shutdown"
//             zone="Z2"
//             impact="Prevent 45,000L additional loss"
//             level="HIGH"
//           />

//           <ActionCard
//             title="Schedule Preventive Maintenance"
//             zone="Z3"
//             impact="Reduce incident probability by 40%"
//             level="MEDIUM"
//           />
//         </div>

//       </div>

//       {/* SECOND GRID */}
//       <div className="grid grid-cols-2 gap-6 mt-6">

//         {/* LEFT - AI CONFIDENCE */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm text-center">
//           <h2 className="font-semibold mb-4">AI Confidence Meter</h2>

//           <div className="text-5xl font-bold text-green-600">94%</div>
//           <p className="text-gray-500 mt-2">Certainty</p>

//           <div className="mt-6 text-sm text-gray-600 space-y-1">
//             <p>Model Accuracy: 98.7%</p>
//             <p>Data Quality: 96.2%</p>
//             <p>Sensor Coverage: 99.1%</p>
//           </div>
//         </div>

//         {/* RIGHT - CHAT */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">⚡ Ask AquaMind</h2>

//           <div className="space-y-2 text-sm text-gray-600">
//             <p className="border p-2 rounded">
//               "Where is the biggest leak today?"
//             </p>
//             <p className="border p-2 rounded">
//               "What caused the pressure drop in Z2?"
//             </p>
//             <p className="border p-2 rounded">
//               "Show me high-risk zones"
//             </p>
//           </div>

//           <button className="mt-4 w-full bg-purple-500 text-white py-2 rounded-lg">
//             Start Voice Query
//           </button>
//         </div>

//       </div>

//     </div>
//   );
// }







// /* ---------------- COMPONENTS ---------------- */

// function RiskCard({ title, zone, probability, analysis, action, time }) {
//   return (
//     <div className="border-l-4 border-yellow-400 p-4 mb-4 bg-gray-50 rounded-xl">
//       <div className="flex justify-between">
//         <h3 className="font-medium">{title}</h3>
//         <span className="text-xs bg-yellow-100 px-2 py-1 rounded">{time}</span>
//       </div>

//       <p className="text-sm text-gray-500">{zone}</p>

//       <div className="mt-2">
//         <p className="text-sm">Probability: {probability}%</p>
//         <div className="w-full h-2 bg-gray-200 rounded mt-1">
//           <div
//             className="h-2 bg-black rounded"
//             style={{ width: `${probability}%` }}
//           ></div>
//         </div>
//       </div>

//       <p className="text-sm mt-2 text-gray-600">{analysis}</p>

//       <div className="mt-3 bg-blue-50 p-2 rounded text-sm">
//         ⚡ {action}
//       </div>
//     </div>
//   );
// }


// function ActionCard({ title, zone, impact, level }) {
//   const color = level === "HIGH" ? "text-red-500" : "text-yellow-500";

//   return (
//     <div className="border rounded-xl p-4 mb-4">
//       <div className="flex justify-between">
//         <h3 className="font-medium">{title}</h3>
//         <span className={`${color} text-xs`}>{level}</span>
//       </div>

//       <p className="text-sm text-gray-500 mt-1">Zone: {zone}</p>

//       <div className="bg-green-100 p-2 rounded mt-3 text-sm">
//         {impact}
//       </div>

//       <button className="mt-3 w-full bg-black text-white py-2 rounded-lg">
//         Execute Action
//       </button>
//     </div>
//   );
// }

// import Header from "../components/header";

// export default function Insights() {
//   return (
//     <div className="flex-1 p-6 overflow-auto">

//       <Header title="AI Insights & Predictions" />

//       {/* 🔥 QUICK ALERT STRIP (NEW - HIGH IMPACT) */}
//       <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-xl mt-4">
//         <h2 className="font-semibold">
//           ⚠ Live Prediction: Leakage Risk in Z3
//         </h2>
//         <p className="text-sm mt-1">
//           AI detected gradual pressure decline pattern (78% probability)
//         </p>
//       </div>

//       {/* TOP GRID */}
//       <div className="grid grid-cols-2 gap-6 mt-6">

//         {/* LEFT - RISK ANALYSIS */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">⚡ Predictive Risk Analysis</h2>

//           <RiskCard
//             title="Potential Leakage Risk in Zone Z3"
//             zone="Z3 - SEG_445"
//             probability={78}
//             analysis="Gradual pressure decline pattern detected"
//             action="Increase monitoring frequency and prepare maintenance crew"
//             time="Next 2 hours"
//           />

//           <RiskCard
//             title="Pressure Anomaly Likely in Zone Z1"
//             zone="Z1 - SEG_123"
//             probability={65}
//             analysis="Historical pattern suggests peak-hour stress"
//             action="Consider preemptive valve adjustment"
//             time="Within 4 hours"
//           />
//         </div>

//         {/* RIGHT - RECOMMENDATIONS */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">💡 Smart Recommendations</h2>

//           <ActionCard
//             title="Immediate Valve Shutdown"
//             zone="Z2"
//             impact="Prevent 45,000L additional loss"
//             level="HIGH"
//           />

//           <ActionCard
//             title="Schedule Preventive Maintenance"
//             zone="Z3"
//             impact="Reduce incident probability by 40%"
//             level="MEDIUM"
//           />
//         </div>

//       </div>

//       {/* SECOND GRID */}
//       <div className="grid grid-cols-2 gap-6 mt-6">

//         {/* LEFT - AI CONFIDENCE */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm text-center">
//           <h2 className="font-semibold mb-4">AI Confidence Meter</h2>

//           {/* IMPROVED VISUAL */}
//           <div className="text-5xl font-bold text-green-600">94%</div>
//           <p className="text-gray-500 mt-2">Certainty</p>

//           <div className="mt-6 text-sm text-gray-600 space-y-1">
//             <p>Model Accuracy: 98.7%</p>
//             <p>Data Quality: 96.2%</p>
//             <p>Sensor Coverage: 99.1%</p>
//           </div>
//         </div>

//         {/* RIGHT - AI CHAT */}
//         <div className="bg-white p-6 rounded-2xl border shadow-sm">
//           <h2 className="font-semibold mb-4">⚡ Ask AquaMind</h2>

//           <div className="space-y-2 text-sm text-gray-600">
//             <p className="border p-2 rounded">
//               "Where is the biggest leak today?"
//             </p>
//             <p className="border p-2 rounded">
//               "What caused the pressure drop in Z2?"
//             </p>
//             <p className="border p-2 rounded">
//               "Show me high-risk zones"
//             </p>
//           </div>

//           <button className="mt-4 w-full bg-purple-500 text-white py-2 rounded-lg">
//             Start Voice Query
//           </button>
//         </div>

//       </div>

//     </div>
//   );
// }


// /* ---------------- COMPONENTS ---------------- */

// function RiskCard({ title, zone, probability, analysis, action, time }) {
//   return (
//     <div className="border-l-4 border-yellow-400 p-4 mb-4 bg-gray-50 rounded-xl">

//       <div className="flex justify-between">
//         <h3 className="font-medium">{title}</h3>
//         <span className="text-xs bg-yellow-100 px-2 py-1 rounded">{time}</span>
//       </div>

//       <p className="text-sm text-gray-500">{zone}</p>

//       {/* PROBABILITY BAR */}
//       <div className="mt-2">
//         <p className="text-sm">Probability: {probability}%</p>
//         <div className="w-full h-2 bg-gray-200 rounded mt-1">
//           <div
//             className="h-2 bg-black rounded"
//             style={{ width: `${probability}%` }}
//           ></div>
//         </div>
//       </div>

//       <p className="text-sm mt-2 text-gray-600">{analysis}</p>

//       {/* ACTION */}
//       <div className="mt-3 bg-blue-50 p-2 rounded text-sm">
//         ⚡ {action}
//       </div>
//     </div>
//   );
// }


// function ActionCard({ title, zone, impact, level }) {
//   const color = level === "HIGH" ? "text-red-500" : "text-yellow-500";

//   return (
//     <div className="border rounded-xl p-4 mb-4">

//       <div className="flex justify-between">
//         <h3 className="font-medium">{title}</h3>
//         <span className={`${color} text-xs`}>{level}</span>
//       </div>

//       <p className="text-sm text-gray-500 mt-1">Zone: {zone}</p>

//       <div className="bg-green-100 p-2 rounded mt-3 text-sm">
//         {impact}
//       </div>

//       <button className="mt-3 w-full bg-black text-white py-2 rounded-lg">
//         Execute Action
//       </button>
//     </div>
//   );
// }

// export default function Insights() {
//   return <h1>INSIGHTS WORKING</h1>;
// }

import Header from "../components/header";

export default function Insights() {
  return (
    <div className="flex-1 p-6 overflow-auto bg-gray-50">

      <Header title="Explainable AI & Prediction Engine" />

      {/* 🔥 AI SYSTEM LOOP */}
      <div className="bg-white p-4 rounded-xl border mt-4">
        <h2 className="font-semibold mb-3">AI Decision Loop</h2>

        <div className="flex justify-between text-sm text-gray-600">
          <Step label="Detect" active />
          <Step label="Predict" active />
          <Step label="Explain" active />
          <Step label="Recommend" active />
          <Step label="Dispatch" />
        </div>
      </div>

      {/* 🔥 FALSE POSITIVE FILTER */}
      <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl mt-4 text-sm text-blue-700">
        🧠 Peak Demand Filter Active: Morning usage (6–9 AM) excluded from anomaly detection
      </div>

      {/* 🔥 LIVE PREDICTION */}
      <div className="bg-yellow-50 border border-yellow-300 p-4 rounded-xl mt-4">
        <h2 className="font-semibold">
          ⚠ Predicted Leakage Risk (Z3)
        </h2>
        <p className="text-sm mt-1">
          Probability: 78% — gradual pressure decline detected
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-3 gap-6 mt-6">

        {/* 🔮 PREDICTION TIMELINE */}
        <div className="bg-white p-4 rounded-xl border">
          <h2 className="font-semibold mb-3">Prediction Timeline</h2>

          <div className="space-y-2 text-sm text-gray-600">
            <p>Now → Stable</p>
            <p>+1 hr → Pressure drop</p>
            <p>+2 hr → Leakage likely</p>
            <p>+3 hr → High loss risk</p>
          </div>
        </div>

        {/* 🧠 EXPLAINABLE AI */}
        <div className="bg-white p-4 rounded-xl border col-span-2">
          <h2 className="font-semibold mb-3">Explainable AI Reasoning</h2>

          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Pressure decreased 18% from baseline</li>
            <li>• Flow inconsistency detected in isolated segment</li>
            <li>• Pattern matches historical leakage cases</li>
            <li>• No peak-hour demand detected</li>
          </ul>

          <div className="mt-3 bg-blue-50 p-2 rounded text-sm">
            ✅ Classified as: Slow Leakage (Confidence: 78%)
          </div>
        </div>

      </div>

      {/* SECOND GRID */}
      <div className="grid grid-cols-2 gap-6 mt-6">

        {/* 💡 RECOMMENDATION */}
        <div className="bg-white p-6 rounded-2xl border">
          <h2 className="font-semibold mb-4">Recommended Action</h2>

          <p className="text-sm text-gray-600">
            Increase monitoring frequency and prepare maintenance crew
          </p>

          <div className="mt-3 bg-green-100 p-2 rounded text-sm">
            💧 Potential Saving: 45,000 Litres
          </div>

          <button className="mt-4 w-full bg-black text-white py-2 rounded">
            Dispatch Crew
          </button>
        </div>

        {/* 📊 CONFIDENCE */}
        <div className="bg-white p-6 rounded-2xl border text-center">
          <h2 className="font-semibold mb-4">AI Confidence</h2>

          <div className="text-4xl text-green-600 font-bold">94%</div>

          <div className="mt-4 text-sm text-gray-600 space-y-1">
            <p>Model Accuracy: 98.7%</p>
            <p>Data Quality: 96.2%</p>
            <p>Coverage: 99.1%</p>
          </div>
        </div>

      </div>

      {/* 🔥 AI CHAT */}
      <div className="bg-white p-6 rounded-2xl border mt-6">
        <h2 className="font-semibold mb-4">Ask AquaMind</h2>

        <div className="space-y-2 text-sm text-gray-600">
          <p className="border p-2 rounded">
            "Where is the highest loss predicted?"
          </p>
          <p className="border p-2 rounded">
            "Which zone has maximum risk?"
          </p>
        </div>

        <button className="mt-4 w-full bg-purple-500 text-white py-2 rounded-lg">
          Start Voice Query
        </button>
      </div>

    </div>
  );
}


/* STEP */
function Step({ label, active }) {
  return (
    <div className="flex flex-col items-center">
      <div className={`w-6 h-6 rounded-full ${active ? "bg-green-500" : "bg-gray-300"}`} />
      <p className="text-xs mt-1">{label}</p>
    </div>
  );
}