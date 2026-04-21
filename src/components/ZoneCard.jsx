// export default function ZoneCard({ title, value, status }) {
//   return (
//     <div className="bg-white p-5 rounded-2xl border shadow-sm hover:shadow-md transition">

//       <div className="flex justify-between items-center mb-2">
//         <span className="text-green-500 text-sm font-medium">●</span>
//         <span className="text-gray-400 text-xs">~</span>
//       </div>

//       <p className="text-gray-500 text-sm">{title}</p>

//       <h2 className="text-3xl font-semibold mt-1">
//         {value} <span className="text-sm text-gray-400">PSI</span>
//       </h2>

//       <span className="mt-3 inline-block bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full">
//         NORMAL
//       </span>

//     </div>
//   );
// }

// export default function ZoneCard({ id, title, value }) {
//   return (
//     <div className="bg-white p-6 rounded-2xl border shadow-sm">

//       {/* Top */}
//       <div className="flex justify-between items-center mb-3">
//         <span className="text-green-500 text-sm">● {id}</span>
//         <span className="text-green-500">〰</span>
//       </div>

//       {/* Title */}
//       <p className="text-gray-600 text-sm">{title}</p>

//       {/* Value */}
//       <h2 className="text-3xl font-semibold mt-1">
//         {value} <span className="text-sm text-gray-400">PSI</span>
//       </h2>

//       {/* Badge */}
//       <div className="mt-4">
//         <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
//           NORMAL
//         </span>
//       </div>

//     </div>
//   );
// }

export default function ZoneCard({ id, title, value, status }) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all">

      <div className="flex justify-between items-center mb-2">
        <span className="text-green-500 text-sm font-medium">● {id}</span>
        <span className="text-gray-400">~</span>
      </div>

      <p className="text-gray-500 text-sm">{title}</p>

      <h2 className="text-3xl font-semibold mt-1">
        {value} <span className="text-sm text-gray-400">PSI</span>
      </h2>

      <span className="mt-3 inline-block bg-green-100 text-green-600 text-xs px-3 py-1 rounded-full">
        {status}
      </span>
    </div>
  );
}