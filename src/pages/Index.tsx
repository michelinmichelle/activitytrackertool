import { useState, useCallback, useMemo, useRef } from "react";
import { rolePresets, type Activity } from "@/data/activityData";
import DonutChart from "@/components/DonutChart";
import ActivitySlider from "@/components/ActivitySlider";
import RoleSelector from "@/components/RoleSelector";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import html2canvas from "html2canvas";

const BG_IMAGE = "https://mgx-backend-cdn.metadl.com/generate/images/6559/2026-02-25/71c1a445-5509-46c3-b428-d7c17872320b.png";

export default function IndexPage() {
  const [selectedRole, setSelectedRole] = useState("tech-lead");
  const [userName, setUserName] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const captureRef = useRef<HTMLDivElement>(null);
  const [activities, setActivities] = useState<Activity[]>(
    () => rolePresets.find((r) => r.role === "tech-lead")!.activities.map((a) => ({ ...a }))
  );

  const total = useMemo(
    () => activities.reduce((sum, a) => sum + a.percentage, 0),
    [activities]
  );

  const handleRoleChange = useCallback((role: string) => {
    setSelectedRole(role);
    const preset = rolePresets.find((r) => r.role === role);
    if (preset) {
      setActivities(preset.activities.map((a) => ({ ...a })));
      toast.success(`Loaded ${preset.label} preset ${preset.emoji}`);
    }
  }, []);

  const handleSliderChange = useCallback((id: string, value: number) => {
    setActivities((prev) =>
      prev.map((a) => (a.id === id ? { ...a, percentage: value } : a))
    );
  }, []);

  const handleReset = useCallback(() => {
    const preset = rolePresets.find((r) => r.role === selectedRole);
    if (preset) {
      setActivities(preset.activities.map((a) => ({ ...a })));
      toast.info("Reset to defaults 🔄");
    }
  }, [selectedRole]);

  const handleAutoBalance = useCallback(() => {
    setActivities((prev) => {
      const currentTotal = prev.reduce((sum, a) => sum + a.percentage, 0);
      if (currentTotal === 0) {
        const equal = Math.floor(100 / prev.length);
        const remainder = 100 - equal * prev.length;
        return prev.map((a, i) => ({
          ...a,
          percentage: equal + (i < remainder ? 1 : 0),
        }));
      }
      const diff = 100 - currentTotal;
      if (diff === 0) return prev;

      const nonZero = prev.filter((a) => a.percentage > 0);
      if (nonZero.length === 0) return prev;

      let remaining = diff;
      const result = prev.map((a) => {
        if (a.percentage === 0 || remaining === 0) return a;
        const share = Math.round((a.percentage / currentTotal) * diff);
        const newVal = Math.max(0, Math.min(100, a.percentage + share));
        remaining -= newVal - a.percentage;
        return { ...a, percentage: newVal };
      });

      const newTotal = result.reduce((sum, a) => sum + a.percentage, 0);
      if (newTotal !== 100) {
        const lastNonZero = [...result].reverse().find((a) => a.percentage > 0);
        if (lastNonZero) {
          return result.map((a) =>
            a.id === lastNonZero.id
              ? { ...a, percentage: a.percentage + (100 - newTotal) }
              : a
          );
        }
      }
      return result;
    });
    toast.success("Auto-balanced to 100% ⚖️");
  }, []);

  const handleExportScreenshot = useCallback(async () => {
    if (!captureRef.current) return;
    setIsExporting(true);
    toast.info("正在生成截图… 📸");

    const el = captureRef.current;

    // Save original styles to restore later
    const originalStyle = el.getAttribute("style") || "";
    const originalClass = el.className;

    // Apply export-friendly styles: solid background, no backdrop-blur, fixed width
    el.style.backgroundColor = "#0f172a";
    el.style.backdropFilter = "none";
    el.style.webkitBackdropFilter = "none";
    el.style.border = "1px solid #334155";
    el.style.borderRadius = "24px";
    el.style.padding = "24px";
    el.style.width = "480px";
    el.style.position = "relative";
    // Remove the backdrop-blur class temporarily
    el.className = el.className
      .replace(/backdrop-blur-xl/g, "")
      .replace(/bg-slate-900\/60/g, "");

    try {
      await new Promise((r) => setTimeout(r, 200));

      const canvas = await html2canvas(el, {
        backgroundColor: "#0f172a",
        scale: 2,
        useCORS: true,
        logging: false,
        removeContainer: true,
        width: 480,
        windowWidth: 480,
      });

      const link = document.createElement("a");
      const safeName = userName.trim() || "my";
      const fileName = `${safeName}/images/photo1772072373.jpg`;
      link.download = fileName;
      link.href = canvas.toDataURL("image/png");
      link.click();

      toast.success(`截图已保存为 ${fileName} 🎉`);
    } catch (err) {
      console.error("Screenshot export failed:", err);
      toast.error("截图导出失败，请重试");
    } finally {
      // Restore original styles
      el.setAttribute("style", originalStyle);
      el.className = originalClass;
      setIsExporting(false);
    }
  }, [userName]);

  const currentPreset = rolePresets.find((r) => r.role === selectedRole);

  const sortedVisibleActivities = useMemo(
    () =>
      activities
        .filter((a) => a.percentage > 0)
        .sort((a, b) => b.percentage - a.percentage),
    [activities]
  );

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-950">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-900/60 to-indigo-950/80" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3 tracking-tight">
            🎯 Activity Tracker
          </h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            How do you spend your engineering time? Adjust the sliders and see your activity breakdown.
          </p>
        </div>

        {/* Name Input & Role Selector Row */}
        <div className="mb-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 items-center">
          <div className="flex-1 w-full">
            <label htmlFor="user-name" className="text-slate-400 text-sm mb-1.5 block">
              👤 你的名字
            </label>
            <Input
              id="user-name"
              type="text"
              placeholder="输入你的名字（用于截图展示）"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="bg-slate-800/60 border-slate-600/50 text-white placeholder:text-slate-500 focus:border-blue-500 h-10"
            />
          </div>
          <div className="flex-1 w-full">
            <label className="text-slate-400 text-sm mb-1.5 block">
              🎭 角色预设
            </label>
            <RoleSelector selectedRole={selectedRole} onRoleChange={handleRoleChange} />
          </div>
        </div>

        {/* Main Grid - Side by Side Layout */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Chart Card - Sticky on desktop & Screenshot capture area */}
          <div
            ref={captureRef}
            className="w-full lg:w-[45%] lg:sticky lg:top-8 bg-slate-900/60 backdrop-blur-xl border border-slate-700/40 rounded-3xl p-5 sm:p-6 shadow-2xl"
            style={{ backgroundColor: "rgba(15, 23, 42, 0.85)" }}
          >
            {/* User name display for screenshot */}
            {userName.trim() && (
              <div className="text-center mb-3">
                <span className="inline-block px-4 py-1.5 rounded-full text-blue-300 text-sm font-semibold"
                  style={{ backgroundColor: "rgba(59, 130, 246, 0.15)", border: "1px solid rgba(59, 130, 246, 0.3)" }}
                >
                  👤 {userName.trim()}
                </span>
              </div>
            )}

            <h2 className="text-lg font-bold text-white mb-1 text-center">
              Your Time Distribution
            </h2>
            <p className="text-slate-500 text-sm text-center mb-2">
              {currentPreset?.emoji} {currentPreset?.label}
            </p>
            <DonutChart activities={activities} total={total} />

            {/* Legend */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-4">
              {sortedVisibleActivities.map((a) => (
                <div key={a.id} className="flex items-center gap-1.5 text-xs">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: a.color }}
                  />
                  <span className="text-slate-400 truncate">{a.emoji} {a.name}</span>
                  <span className="text-slate-300 font-semibold ml-auto tabular-nums">
                    {a.percentage}%
                  </span>
                </div>
              ))}
            </div>

            {/* Branding watermark for screenshot */}
            <div className="text-center mt-4 pt-3" style={{ borderTop: "1px solid rgba(51, 65, 85, 0.3)" }}>
              <span className="text-slate-600 text-xs">🎯 Activity Tracker</span>
            </div>
          </div>

          {/* Sliders Card */}
          <div className="w-full lg:w-[55%] bg-slate-900/60 backdrop-blur-xl border border-slate-700/40 rounded-3xl p-5 sm:p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white">Adjust Activities</h2>
              <div
                className={`px-3 py-1 rounded-full text-sm font-bold tabular-nums ${
                  total === 100
                    ? "bg-emerald-500/20 text-emerald-400"
                    : total > 100
                    ? "bg-red-500/20 text-red-400"
                    : "bg-amber-500/20 text-amber-400"
                }`}
              >
                {total}/100%
              </div>
            </div>

            {/* Validation message */}
            {total !== 100 && (
              <div
                className={`mb-3 px-3 py-2 rounded-xl text-sm font-medium ${
                  total > 100
                    ? "bg-red-500/10 border border-red-500/30 text-red-300"
                    : "bg-amber-500/10 border border-amber-500/30 text-amber-300"
                }`}
              >
                {total > 100
                  ? `⚠️ You're ${total - 100}% over! Reduce some activities.`
                  : `📊 ${100 - total}% remaining. Keep adjusting!`}
              </div>
            )}

            {total === 100 && (
              <div className="mb-3 px-3 py-2 rounded-xl text-sm font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
                ✅ Perfect balance! Your time adds up to 100%.
              </div>
            )}

            {/* Activity Sliders */}
            <div className="space-y-0">
              {activities.map((activity) => (
                <ActivitySlider
                  key={activity.id}
                  activity={activity}
                  onChange={handleSliderChange}
                />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <Button
                variant="outline"
                onClick={handleReset}
                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                🔄 Reset
              </Button>
              <Button
                onClick={handleAutoBalance}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white"
                disabled={total === 100}
              >
                ⚖️ Auto Balance
              </Button>
            </div>

            {/* Export Screenshot Button */}
            <div className="mt-4 pt-4 border-t border-slate-700/30">
              <Button
                onClick={handleExportScreenshot}
                disabled={isExporting}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold h-11"
              >
                {isExporting ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    正在生成截图…
                  </>
                ) : (
                  <>📸 导出截图分享</>
                )}
              </Button>
              <p className="text-slate-500 text-xs text-center mt-2">
                将左侧图表区域导出为 PNG 图片，方便分享给同事
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-slate-600 text-sm">
          Made with ❤️ for engineering teams
        </div>
      </div>
    </div>
  );
}