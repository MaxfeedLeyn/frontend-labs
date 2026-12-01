import { useTrafficLightContext } from "../../components/TrafficLightProvider/TrafficLightProvider";

function StatsPage() {
  const { StatsManager } = useTrafficLightContext();
  const stats = [
    { label: "Червоні сигнали", value: StatsManager.redCount, color: "bg-red-500" },
    { label: "Жовті сигнали", value: StatsManager.yellowCount, color: "bg-yellow-400" },
    { label: "Зелені сигнали", value: StatsManager.greenCount, color: "bg-green-500" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">Статистика</h1>
      </div>

      <section aria-label="Лічильники сигналів" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body gap-3 p-5">
              <div className="flex items-center gap-3">
                <span className={`size-3 shrink-0 rounded-full ${stat.color}`} aria-hidden="true" />
                <h2 className="text-sm font-medium text-base-content/65">{stat.label}</h2>
              </div>
              <p className="text-4xl font-bold tabular-nums">{stat.value}</p>
            </div>
          </div>
        ))}
        <div className="card border border-primary/30 bg-primary text-primary-content shadow-sm">
          <div className="card-body gap-3 p-5">
            <h2 className="text-sm font-medium text-primary-content/75">Усього перемикань</h2>
            <p className="text-4xl font-bold tabular-nums">{StatsManager.totalCount}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StatsPage;
