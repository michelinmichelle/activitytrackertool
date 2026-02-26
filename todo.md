# Activity Tracker - Interactive Team Activity Distribution

## Design Guidelines

### Design References
- Fun, interactive dashboard with colorful donut/pie charts
- Playful yet professional feel suitable for engineering teams

### Color Palette
- Background: #0F172A (Dark Navy) → #1E293B (Slate)
- Cards: #1E293B with glassmorphism effect
- Accent Colors for Activities:
  - Code Review: #3B82F6 (Blue)
  - Coding: #10B981 (Emerald)
  - Meetings: #F59E0B (Amber)
  - Mentoring: #8B5CF6 (Violet)
  - Architecture Design: #EC4899 (Pink)
  - Planning: #06B6D4 (Cyan)
  - Documentation: #F97316 (Orange)
  - Debugging: #EF4444 (Red)
- Text: #F8FAFC (White), #94A3B8 (Slate Gray)

### Typography
- Headings: Inter, font-weight 700
- Body: Inter, font-weight 400
- Numbers/Percentages: Inter, font-weight 600, tabular-nums

### Key Component Styles
- Donut chart: Large, centered, animated with smooth transitions
- Sliders: Custom colored per activity, smooth drag
- Cards: Dark glass effect with subtle borders
- Role selector: Toggle pills with glow effect

### Images to Generate
1. **hero-bg-abstract-tech.jpg** - Abstract dark tech background with subtle geometric patterns and gradient mesh, dark navy to deep purple (Style: minimalist, dark mood)

---

## Development Tasks

1. **Setup** - Update index.html title, install recharts
2. **Create ActivityData** - Define types, default presets for Tech Lead & Senior Engineer
3. **Create DonutChart component** - Animated donut/ring chart using recharts
4. **Create ActivitySlider component** - Individual activity slider with color and percentage
5. **Create RoleSelector component** - Toggle between Tech Lead / Senior Engineer
6. **Create Index page** - Main page composing all components together
7. **Lint & Build check**
8. **CheckUI**

## Files to Create
- `src/data/activityData.ts` - Types and default presets
- `src/components/DonutChart.tsx` - Donut chart visualization
- `src/components/ActivitySlider.tsx` - Single activity slider row
- `src/components/RoleSelector.tsx` - Role toggle component
- `src/pages/Index.tsx` - Main page (rewrite)