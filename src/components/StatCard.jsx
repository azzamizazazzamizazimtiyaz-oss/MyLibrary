function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <div className="flex justify-between items-center">
        <p className="text-gray-500">{title}</p>
        <span className="text-2xl">{icon}</span>
      </div>

      <h2 className="text-3xl font-bold text-gray-800 mt-3">
        {value}
      </h2>
    </div>
  );
}

export default StatCard;