import { Slider } from "@/components/ui/slider";
import type { Activity } from "@/data/activityData";

interface ActivitySliderProps {
  activity: Activity;
  onChange: (id: string, value: number) => void;
}

export default function ActivitySlider({ activity, onChange }: ActivitySliderProps) {
  return (
    <div className="group flex items-center gap-3 py-2 px-3 rounded-lg transition-all duration-200 hover:bg-white/5">
      {/* Emoji & Name */}
      <div className="flex items-center gap-2 w-40 shrink-0">
        <span className="text-base">{activity.emoji}</span>
        <span className="text-xs font-medium text-slate-200 truncate">
          {activity.name}
        </span>
      </div>

      {/* Slider */}
      <div className="flex-1 relative">
        <Slider
          value={[activity.percentage]}
          onValueChange={(val) => onChange(activity.id, val[0])}
          max={100}
          min={0}
          step={1}
          className="w-full"
          style={
            {
              "--slider-color": activity.color,
            } as React.CSSProperties
          }
        />
        {/* Color bar background */}
        <div
          className="absolute top-1/2 left-0 h-2 rounded-full -translate-y-1/2 pointer-events-none opacity-20 transition-all duration-300"
          style={{
            width: `${activity.percentage}%`,
            backgroundColor: activity.color,
          }}
        />
      </div>

      {/* Percentage */}
      <div
        className="w-12 text-right font-semibold tabular-nums text-sm transition-colors duration-200"
        style={{ color: activity.percentage > 0 ? activity.color : "#64748B" }}
      >
        {activity.percentage}%
      </div>
    </div>
  );
}