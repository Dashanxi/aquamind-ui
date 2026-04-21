// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// // FIX broken marker icons
// delete L.Icon.Default.prototype._getIconUrl;

// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
//   iconUrl:
//     "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
//   shadowUrl:
//     "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
// });

// import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
// import Header from "../components/header";

// export default function SmartMap() {
//   const zones = [
//     {
//       name: "Zone 1 - North",
//       position: [23.0225, 72.5714],
//       status: "normal",
//     },
//     {
//       name: "Zone 2 - Central (Leak)",
//       position: [23.0300, 72.5800],
//       status: "high",
//     },
//     {
//       name: "Zone 3 - East",
//       position: [23.0350, 72.5900],
//       status: "medium",
//     },
//   ];

//   const getColor = (status) => {
//     if (status === "high") return "red";
//     if (status === "medium") return "orange";
//     return "green";
//   };

//   return (
//     <div className="flex-1 p-6 overflow-auto">

//       <Header title="Smart Water Map" />

//       <div className="bg-white rounded-2xl border p-4 shadow-sm mt-4">

//         <MapContainer
//           center={[23.0225, 72.5714]}
//             zoom={13}
//             className="h-[500px] w-full rounded-xl"
//         >
//           <TileLayer
//             attribution="&copy; OpenStreetMap"
//             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           />

//           {zones.map((zone, index) => (
//             <Circle
//               key={index}
//               center={zone.position}
//               radius={300}
//               pathOptions={{
//                 color: getColor(zone.status),
//                 fillOpacity: 0.3,
//               }}
//             >
//               <Popup>
//                 <div>
//                   <h2 className="font-semibold">{zone.name}</h2>
//                   <p>Status: {zone.status.toUpperCase()}</p>
//                 </div>
//               </Popup>
//             </Circle>
//           ))}
//         </MapContainer>
//       </div>
//     </div>
//   );
// }

// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// export default function SmartMap() {
//   return (
//     <div className="p-6 w-full h-full">

//       <h1 className="text-xl font-semibold mb-4">Smart Map</h1>

//       {/* IMPORTANT: Fixed height wrapper */}
//       <div style={{ height: "500px", width: "100%" }}>
        
//         <MapContainer
//           center={[23.0225, 72.5714]} // Ahmedabad
//           zoom={13}
//           style={{ height: "100%", width: "100%" }}
//         >
          
//           <TileLayer
//             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           />

//           {/* SAMPLE MARKERS */}
//           <Marker position={[23.0225, 72.5714]}>
//             <Popup>Z1 - Normal Pressure</Popup>
//           </Marker>

//           <Marker position={[23.0325, 72.5814]}>
//             <Popup>Z2 - Possible Leak</Popup>
//           </Marker>

//           <Marker position={[23.0125, 72.5614]}>
//             <Popup>Z3 - Alert Zone</Popup>
//           </Marker>

//         </MapContainer>

//       </div>
//     </div>
//   );
// }

// import { MapContainer, TileLayer } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// export default function SmartMap() {
//   return (
//     <div className="flex-1 p-6 overflow-auto">
//       <h1 className="text-xl font-semibold mb-4">Smart Map</h1>

//       {/* FIXED HEIGHT CONTAINER */}
//       <div className="h-[500px] w-full rounded-xl overflow-hidden border">
//         <MapContainer
//           center={[23.0225, 72.5714]}
//           zoom={13}
//           style={{ height: "100%", width: "100%" }}
//         >
//           <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
//         </MapContainer>
//       </div>
//     </div>
//   );
// }

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Circle,
//   Polyline,
// } from "react-leaflet";
// import "leaflet/dist/leaflet.css";

// export default function SmartMap() {
//   const center = [23.0225, 72.5714];

//   const anomalies = [
//     {
//       type: "Pipe Burst",
//       position: [23.0225, 72.5714],
//       loss: "12,768 L",
//       confidence: 94,
//       color: "red",
//     },
//     {
//       type: "Leakage",
//       position: [23.025, 72.575],
//       loss: "3,420 L",
//       confidence: 78,
//       color: "orange",
//     },
//   ];

//   return (
//     <div className="flex-1 p-6 overflow-auto">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-xl font-semibold">Smart Map</h1>

//         <div className="flex gap-2">
//           <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
//             ● AI Active
//           </span>

//           <button className="bg-black text-white px-3 py-1 rounded text-sm">
//             Toggle AI Layer
//           </button>
//         </div>
//       </div>

//       {/* MAP */}
//       <div className="h-[500px] w-full rounded-xl overflow-hidden border shadow-sm relative">
//         <MapContainer
//           center={center}
//           zoom={13}
//           style={{ height: "100%", width: "100%" }}
//         >
//           <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//           {anomalies.map((a, i) => (
//             <>
//               {/* 🔴 ZONE */}
//               <Circle
//                 key={i}
//                 center={a.position}
//                 radius={50}
//                 pathOptions={{ color: a.color, fillOpacity: 0.3 }}
//               />

//               {/* 📍 MARKER */}
//               <Marker position={a.position}>
//                 <Popup>
//                   <div className="space-y-1">
//                     <h3 className="font-semibold">🚨 {a.type}</h3>
//                     <p>Loss: {a.loss}</p>
//                     <p>Confidence: {a.confidence}%</p>

//                     {/* ⚡ ACTION */}
//                     <button className="mt-2 bg-black text-white px-3 py-1 rounded text-sm">
//                       Dispatch Crew
//                     </button>
//                   </div>
//                 </Popup>
//               </Marker>
//             </>
//           ))}

//           {/* 🔴 PIPE */}
//           <Polyline
//             positions={[
//               [23.0225, 72.5714],
//               [23.0235, 72.573],
//             ]}
//             pathOptions={{ color: "red", weight: 5 }}
//           />
//         </MapContainer>

//         {/* 🔥 FLOATING LIVE CARD (GAME CHANGER) */}
//         <div className="absolute top-4 right-4 bg-white p-4 rounded-xl shadow-lg w-64 text-sm">
//           <h3 className="font-semibold mb-2">Live AI Detection</h3>

//           <p className="text-red-500 font-medium">Pipe Burst Detected</p>
//           <p>Zone: Z2</p>
//           <p>Confidence: 94%</p>

//           {/* MINI GRAPH FAKE */}
//           <div className="mt-2 h-10 bg-gray-100 rounded flex items-end gap-1 p-1">
//             <div className="w-1 bg-red-400 h-4"></div>
//             <div className="w-1 bg-red-400 h-6"></div>
//             <div className="w-1 bg-red-400 h-8"></div>
//             <div className="w-1 bg-red-400 h-6"></div>
//             <div className="w-1 bg-red-400 h-9"></div>
//           </div>

//           <button className="mt-3 w-full bg-black text-white py-1 rounded">
//             View Details
//           </button>
//         </div>
//       </div>

//       {/* 🔥 BOTTOM ANALYTICS STRIP */}
//       <div className="bg-white p-4 rounded-xl border shadow-sm grid grid-cols-4 gap-4 text-sm">

//         <div>
//           <p className="text-gray-500">Active Anomalies</p>
//           <p className="font-semibold text-red-500">2</p>
//         </div>

//         <div>
//           <p className="text-gray-500">Total Loss</p>
//           <p className="font-semibold">16,188 L</p>
//         </div>

//         <div>
//           <p className="text-gray-500">AI Accuracy</p>
//           <p className="font-semibold text-green-600">98.7%</p>
//         </div>

//         <div>
//           <p className="text-gray-500">Response Time</p>
//           <p className="font-semibold">12 min</p>
//         </div>

//       </div>

//     </div>
//   );
// }

// export default function SmartMap() {
//   return (
//     <div className="p-6">
//       <div style={{ background: "red", height: "300px" }}>
//         SMART MAP WORKING
//       </div>
//     </div>
//   );
// }

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Circle,
// } from "react-leaflet";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// // ✅ FIX marker issue
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
//   iconUrl:
//     "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
//   shadowUrl:
//     "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
// });

// // 🔥 ANOMALY DATA
// const anomalies = [
//   {
//     id: 1,
//     type: "Pipe Burst",
//     level: "HIGH",
//     zone: "Z2 - SEG_570",
//     loss: "12,768 Litres",
//     confidence: 94,
//     coords: [23.0225, 72.5714],
//   },
//   {
//     id: 2,
//     type: "Leakage",
//     level: "MEDIUM",
//     zone: "Z1 - SEG_234",
//     loss: "3,420 Litres",
//     confidence: 78,
//     coords: [23.03, 72.58],
//   },
// ];

// export default function SmartMap() {
//   return (
//     <div className="flex-1 p-6 overflow-auto">

//       {/* 🔷 HEADER */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-xl font-semibold">Smart Map</h1>

//         <div className="flex gap-2">
//           <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
//             ● AI Active
//           </span>

//           <span className="bg-green-50 text-green-600 px-2 py-1 rounded text-xs">
//             WhatsApp Enabled
//           </span>
//         </div>
//       </div>

//       {/* 🗺️ MAP */}
//       <div className="h-[500px] w-full rounded-xl overflow-hidden border relative">
//         <MapContainer
//           center={[23.0225, 72.5714]}
//           zoom={13}
//           style={{ height: "100%", width: "100%" }}
//         >
//           <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//           {anomalies.map((a) => (
//             <div key={a.id}>
//               {/* 📍 MARKER */}
//               <Marker position={a.coords}>
//                 <Popup>
//                   <div className="space-y-2 text-sm">

//                     <h3 className="font-semibold text-red-500">
//                       🚨 {a.type}
//                     </h3>

//                     <p>📍 {a.zone}</p>
//                     <p>💧 Loss: {a.loss}</p>
//                     <p>🧠 Confidence: {a.confidence}%</p>

//                     {/* BUTTON */}
//                     <button className="w-full bg-black text-white py-1 rounded mt-2">
//                       Dispatch Crew
//                     </button>

//                     {/* 🔥 WHATSAPP */}
//                     <a
//                       href={`https://wa.me/919999999999?text=${encodeURIComponent(
//                         `🚨 AquaMind Work Order

// 📍 Location: ${a.zone}
// 🛠 Issue: ${a.type}
// ⚠ Priority: ${a.level}
// 💧 Estimated Loss: ${a.loss}

// 📌 Map:
// https://www.google.com/maps?q=${a.coords[0]},${a.coords[1]}

// 👉 Action: Immediate repair required`
//                       )}`}
//                       target="_blank"
//                       rel="noreferrer"
//                       className="block w-full text-center bg-green-500 text-white py-1 rounded"
//                     >
//                       Send via WhatsApp
//                     </a>
//                   </div>
//                 </Popup>
//               </Marker>

//               {/* 🔴 HIGHLIGHT AREA */}
//               <Circle
//                 center={a.coords}
//                 radius={200}
//                 pathOptions={{
//                   color: a.level === "HIGH" ? "red" : "orange",
//                   fillOpacity: 0.2,
//                 }}
//               />
//             </div>
//           ))}
//         </MapContainer>
//       </div>

//       {/* 🔥 BOTTOM PANEL (VISIBLE CHANGE) */}
//       <div className="grid grid-cols-4 gap-4 bg-white p-4 rounded-xl border text-sm">

//         <div>
//           <p className="text-gray-500">Active Anomalies</p>
//           <p className="font-semibold text-red-500">2</p>
//         </div>

//         <div>
//           <p className="text-gray-500">Total Loss</p>
//           <p className="font-semibold">16,188 L</p>
//         </div>

//         <div>
//           <p className="text-gray-500">AI Accuracy</p>
//           <p className="font-semibold text-green-600">98.7%</p>
//         </div>

//         {/* 🔥 WHATSAPP QUICK ACTION */}
//         <div className="flex flex-col items-end justify-center">
//           <p className="text-gray-500">Dispatch</p>

//           <a
//             href={`https://wa.me/919999999999?text=${encodeURIComponent(
//               `🚨 AquaMind Alert

// Pipe Burst detected in Z2

// Loss: 12,768 Litres
// Action: Immediate repair required`
//             )}`}
//             target="_blank"
//             rel="noreferrer"
//             className="mt-1 bg-green-500 text-white px-3 py-1 rounded text-xs"
//           >
//             WhatsApp Crew
//           </a>
//         </div>

//       </div>
//     </div>
//   );
// }

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   Circle,
// } from "react-leaflet";
// import L from "leaflet";
// import "leaflet/dist/leaflet.css";

// // FIX marker issue
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
//   iconUrl:
//     "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
//   shadowUrl:
//     "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
// });

// // DATA
// const anomalies = [
//   {
//     id: 1,
//     type: "Pipe Burst",
//     level: "HIGH",
//     zone: "Z2 - SEG_570",
//     loss: "12,768 L",
//     confidence: 94,
//     coords: [23.0225, 72.5714],
//   },
//   {
//     id: 2,
//     type: "Leakage",
//     level: "MEDIUM",
//     zone: "Z1 - SEG_234",
//     loss: "3,420 L",
//     confidence: 78,
//     coords: [23.03, 72.58],
//   },
// ];

// export default function SmartMap() {
//   return (
//      <div className="flex-1 p-6 overflow-auto">

//       {/* HEADER */}
//       <div className="flex justify-between items-center">
//         <h1 className="text-xl font-semibold">Smart Map</h1>

//         <div className="flex gap-2">
//           <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
//             ● AI Active
//           </span>

//           <span className="bg-green-50 text-green-600 px-2 py-1 rounded text-xs">
//             WhatsApp Enabled
//           </span>
//         </div>
//       </div>

//       {/* MAIN GRID */}
//       <div className="grid grid-cols-4 gap-4">

//         {/* 🗺️ MAP (70%) */}
//         <div className="col-span-3 h-[520px] rounded-xl overflow-hidden border">
//           <MapContainer
//             center={[23.0225, 72.5714]}
//             zoom={13}
//             style={{ height: "100%", width: "100%" }}
//           >
//             <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

//             {anomalies.map((a) => (
//               <div key={a.id}>
//                 <Marker position={a.coords}>
//                   <Popup>
//                     <div className="text-sm space-y-2">
//                       <h3 className="font-semibold text-red-500">
//                         🚨 {a.type}
//                       </h3>
//                       <p>{a.zone}</p>
//                       <p>Loss: {a.loss}</p>
//                       <p>Confidence: {a.confidence}%</p>

//                       <a
//                         href={`https://wa.me/919999999999?text=${encodeURIComponent(
//                           `🚨 AquaMind Work Order

// Location: ${a.zone}
// Issue: ${a.type}
// Loss: ${a.loss}`
//                         )}`}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="block bg-green-500 text-white text-center py-1 rounded"
//                       >
//                         WhatsApp Crew
//                       </a>
//                     </div>
//                   </Popup>
//                 </Marker>

//                 <Circle
//                   center={a.coords}
//                   radius={200}
//                   pathOptions={{
//                     color: a.level === "HIGH" ? "red" : "orange",
//                     fillOpacity: 0.2,
//                   }}
//                 />
//               </div>
//             ))}
//           </MapContainer>
//         </div>

//         {/* 📊 RIGHT PANEL (30%) */}
//         <div className="col-span-1 space-y-4">

//           {/* ACTIVE ALERT */}
//           <div className="bg-white p-4 rounded-xl border shadow-sm">
//             <h2 className="font-semibold mb-2">🚨 Active Alert</h2>

//             <p className="text-sm font-medium text-red-500">
//               Pipe Burst (Z2)
//             </p>
//             <p className="text-xs text-gray-500">
//               Segment: SEG_570
//             </p>

//             <div className="mt-3 text-sm">
//               <p>Loss: <b>12,768 L</b></p>
//               <p>Confidence: <b>94%</b></p>
//             </div>

//             <button className="mt-3 w-full bg-black text-white py-2 rounded-lg">
//               Dispatch Crew
//             </button>
//           </div>

//           {/* AI INSIGHTS */}
//           <div className="bg-white p-4 rounded-xl border shadow-sm">
//             <h2 className="font-semibold mb-2">🧠 AI Insights</h2>

//             <ul className="text-sm text-gray-600 space-y-1">
//               <li>• Pressure dropped 40%</li>
//               <li>• Pattern matches burst signature</li>
//               <li>• Downstream flow increased</li>
//             </ul>
//           </div>

//           {/* QUICK ACTION */}
//           <div className="bg-green-50 p-4 rounded-xl border">
//             <h2 className="font-semibold mb-2">⚡ Quick Action</h2>

//             <a
//               href="https://wa.me/919999999999"
//               target="_blank"
//               rel="noreferrer"
//               className="block w-full bg-green-500 text-white text-center py-2 rounded-lg"
//             >
//               Send WhatsApp Alert
//             </a>
//           </div>

//         </div>
//       </div>

//       {/* 🔥 BOTTOM BAR */}
//       <div className="grid grid-cols-4 gap-4 bg-white p-4 rounded-xl border text-sm">

//         <div>
//           <p className="text-gray-500">Active Anomalies</p>
//           <p className="font-semibold text-red-500">2</p>
//         </div>

//         <div>
//           <p className="text-gray-500">Total Loss</p>
//           <p className="font-semibold">16,188 L</p>
//         </div>

//         <div>
//           <p className="text-gray-500">AI Accuracy</p>
//           <p className="font-semibold text-green-600">98.7%</p>
//         </div>

//         <div>
//           <p className="text-gray-500">Response Time</p>
//           <p className="font-semibold">12 min</p>
//         </div>

//       </div>
//     </div>
//   );
// }

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// FIX marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

// DATA
const anomalies = [
  {
    id: 1,
    type: "Pipe Burst",
    level: "HIGH",
    zone: "Z2 - SEG_570",
    loss: "12,768 L",
    confidence: 94,
    coords: [23.0225, 72.5714],
  },
  {
    id: 2,
    type: "Leakage",
    level: "MEDIUM",
    zone: "Z1 - SEG_234",
    loss: "3,420 L",
    confidence: 78,
    coords: [23.03, 72.58],
  },
];

export default function SmartMap() {
  return (
    <div className="flex-1 p-6 space-y-4 overflow-auto">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-semibold">Smart Map</h1>

        <div className="flex gap-2">
          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
            ● AI Active
          </span>

          <span className="bg-green-50 text-green-600 px-2 py-1 rounded text-xs">
            WhatsApp Enabled
          </span>
        </div>
      </div>

      {/* 🔥 AI FALSE POSITIVE FILTER */}
      <div className="bg-blue-50 text-blue-700 px-3 py-2 rounded text-xs">
        🧠 AI Filter Active: Morning peak demand (6–9 AM) excluded
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-4 gap-4">

        {/* 🗺️ MAP */}
        <div className="col-span-3 h-[520px] rounded-xl overflow-hidden border">
          <MapContainer
            center={[23.0225, 72.5714]}
            zoom={13}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {anomalies.map((a) => (
              <div key={a.id}>
                <Marker position={a.coords}>
                  <Popup>
                    <div className="text-sm space-y-2">
                      <h3 className="font-semibold text-red-500">
                        🚨 {a.type}
                      </h3>

                      <p>{a.zone}</p>

                      {/* WORK ORDER DETAILS */}
                      <div className="bg-gray-50 p-2 rounded text-xs">
                        <p>📍 Location: {a.zone}</p>
                        <p>🚨 Priority: {a.level}</p>
                        <p>🛠 Type: {a.type}</p>
                      </div>

                      <p>Loss: {a.loss}</p>
                      <p>Confidence: {a.confidence}%</p>

                      <p className="text-xs text-gray-500">
                        Instruction: Immediate inspection required
                      </p>

                      {/* WHATSAPP */}
                      <a
                        href={`https://wa.me/919999999999?text=${encodeURIComponent(
                          `🚨 AquaMind Work Order

Location: ${a.zone}
Issue: ${a.type}
Priority: ${a.level}
Loss: ${a.loss}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="block bg-green-500 text-white text-center py-1 rounded"
                      >
                        WhatsApp Crew
                      </a>
                    </div>
                  </Popup>
                </Marker>

                {/* LOCALIZATION */}
                <Circle
                  center={a.coords}
                  radius={200}
                  pathOptions={{
                    color: a.level === "HIGH" ? "red" : "orange",
                    fillOpacity: 0.2,
                  }}
                />
              </div>
            ))}
          </MapContainer>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-4">

          {/* ACTIVE ALERT */}
          <div className="bg-white p-4 rounded-xl border shadow-sm">
            <h2 className="font-semibold mb-2">🚨 Active Alert</h2>

            <p className="text-sm font-medium text-red-500">
              Pipe Burst (Z2)
            </p>
            <p className="text-xs text-gray-500">
              Segment: SEG_570
            </p>

            <div className="mt-3 text-sm">
              <p>Loss: <b>12,768 L</b></p>
              <p>Confidence: <b>94%</b></p>
            </div>

            <button className="mt-3 w-full bg-black text-white py-2 rounded-lg">
              Dispatch Crew
            </button>
          </div>

          {/* AI INSIGHTS */}
          <div className="bg-white p-4 rounded-xl border shadow-sm">
            <h2 className="font-semibold mb-2">🧠 AI Insights</h2>

            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Pressure dropped 40%</li>
              <li>• Pattern matches burst signature</li>
              <li>• Downstream flow increased</li>
            </ul>
          </div>

          {/* MINI TREND */}
          <div className="bg-white p-3 rounded border text-xs">
            📈 Pressure Trend (Last 30 min)
            <div className="flex gap-1 mt-2">
              <div className="w-2 h-6 bg-green-400"></div>
              <div className="w-2 h-8 bg-yellow-400"></div>
              <div className="w-2 h-10 bg-red-500"></div>
              <div className="w-2 h-8 bg-yellow-400"></div>
              <div className="w-2 h-6 bg-green-400"></div>
            </div>
          </div>

          {/* WHATSAPP QUICK */}
          <div className="bg-green-50 p-4 rounded-xl border">
            <h2 className="font-semibold mb-2">⚡ Quick Action</h2>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className="block w-full bg-green-500 text-white text-center py-2 rounded-lg"
            >
              Send WhatsApp Alert
            </a>
          </div>

        </div>
      </div>

      {/* 🔥 LIVE OPERATIONS PANEL */}
      <div className="grid grid-cols-3 gap-4">

        {/* METRICS */}
        <div className="bg-white p-4 rounded-xl border text-sm">
          <h2 className="font-semibold mb-3">System Metrics</h2>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-gray-500 text-xs">Active</p>
              <p className="text-red-500 font-semibold">2</p>
            </div>

            <div>
              <p className="text-gray-500 text-xs">Loss</p>
              <p className="font-semibold">16,188 L</p>
            </div>

            <div>
              <p className="text-gray-500 text-xs">AI Accuracy</p>
              <p className="text-green-600 font-semibold">98.7%</p>
            </div>

            <div>
              <p className="text-gray-500 text-xs">Response</p>
              <p className="font-semibold">12 min</p>
            </div>
          </div>
        </div>

        {/* TREND */}
        <div className="bg-white p-4 rounded-xl border text-sm">
          <h2 className="font-semibold mb-3">Pressure Trend</h2>

          <div className="flex items-end gap-2 h-20">
            <div className="w-2 bg-green-400 h-[40%]"></div>
            <div className="w-2 bg-green-400 h-[60%]"></div>
            <div className="w-2 bg-yellow-400 h-[50%]"></div>
            <div className="w-2 bg-red-400 h-[80%]"></div>
            <div className="w-2 bg-red-500 h-[90%]"></div>
          </div>

          <p className="text-xs text-gray-400 mt-2">
            Last 30 min anomaly trend
          </p>
        </div>

        {/* ALERT FEED */}
        <div className="bg-white p-4 rounded-xl border text-sm">
          <h2 className="font-semibold mb-3">Recent Alerts</h2>

          <div className="space-y-2 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>🚨 Pipe Burst (Z2)</span>
              <span className="text-red-500">HIGH</span>
            </div>

            <div className="flex justify-between">
              <span>⚠ Leakage (Z1)</span>
              <span className="text-yellow-500">MED</span>
            </div>
          </div>

          <button className="mt-3 w-full bg-black text-white py-1 rounded">
            View All Alerts
          </button>
        </div>

      </div>
    </div>
  );
}