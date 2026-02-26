import { rolePresets } from "@/data/activityData";

interface RoleSelectorProps {
  selectedRole: string;
  onRoleChange: (role: string) => void;
}

export default function RoleSelector({ selectedRole, onRoleChange }: RoleSelectorProps) {
  return (
    <div className="flex gap-3">
      {rolePresets.map((preset) => {
        const isActive = selectedRole === preset.role;
        return (
          <button
            key={preset.role}
            onClick={() => onRoleChange(preset.role)}
            className={`
              relative flex-1 flex flex-col items-center gap-2 px-6 py-4 rounded-2xl
              border-2 transition-all duration-300 cursor-pointer
              ${
                isActive
                  ? "border-blue-500/70 bg-blue-500/10 shadow-lg shadow-blue-500/20"
                  : "border-slate-700/50 bg-slate-800/30 hover:border-slate-600/70 hover:bg-slate-800/50"
              }
            `}
          >
            <span className="text-3xl">{preset.emoji}</span>
            <span
              className={`font-bold text-sm ${
                isActive ? "text-blue-300" : "text-slate-400"
              }`}
            >
              {preset.label}
            </span>
            <span className="text-xs text-slate-500 text-center leading-tight">
              {preset.description}
            </span>
            {isActive && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}