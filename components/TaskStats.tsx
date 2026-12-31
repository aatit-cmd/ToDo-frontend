
type TaskStatsProps = {
  total: number;
  completed: number;
  pending: number;
};

export default function TaskStats({
  total,
  completed,
  pending,
}: TaskStatsProps) {
  const stats = [
    {
      title: "Total Tasks",
      value: total,
      icon: "📋",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Completed",
      value: completed,
      icon: "✅",
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pending",
      value: pending,
      icon: "⏳",
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Progress",
      value: `${total === 0 ? 0 : Math.round((completed / total) * 100)}%`,
      icon: "📈",
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm text-gray-500">
                {stat.title}
              </p>

              <h2 className="mt-2 text-3xl font-bold text-gray-900">
                {stat.value}
              </h2>
            </div>

            <div className={`rounded-lg p-3 ${stat.color}`}>
              {stat.icon}
            </div>

          </div>
        </div>
      ))}

    </div>
  );
}
