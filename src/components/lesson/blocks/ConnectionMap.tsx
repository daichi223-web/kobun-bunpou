import type { ConnectionMapBlock } from "../../../types/topic";

export function ConnectionMapView({ groups }: ConnectionMapBlock) {
  return (
    <div className="px-4 py-3 space-y-3">
      {groups.map((group, i) => (
        <div
          key={i}
          className="bg-white/60 backdrop-blur rounded-xl border border-sumi/5 shadow-sm p-4"
        >
          <div className="text-xs font-medium text-sumi/50 mb-2">
            {group.connection}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {group.auxiliaries.map((aux) => (
              <span
                key={aux}
                className="bg-violet-50/70 text-violet-700 text-sm px-2.5 py-1 rounded-lg border border-violet-200/50"
              >
                {aux}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
