import ChartCard from "./../../../shared/components/ChartCard";

export default function Reports() {
  const commonOptions = {
    textStyle: { color: "var(--text-color)" },
    backgroundColor: "transparent",
  };

  const commonXAxis = {
    type: "category",
    axisLabel: { color: "var(--text-color)" },
    axisLine: { lineStyle: { color: "var(--text-color)" } }
  };

  const commonYAxis = {
    type: "value",
    axisLabel: { color: "var(--text-color)" },
    splitLine: { lineStyle: { color: "var(--surface-border)" } }
  };

  const commonLegend = {
    bottom: "0%", 
    left: "center", 
    textStyle: { color: "var(--text-color)" }
  };

  // 1. Category-wise Fee (Pie)
  const categorywiseFeeOption = {
    ...commonOptions,
    tooltip: { trigger: "item" },
    legend: commonLegend,
    series: [
      {
        name: "Fees Submitted",
        type: "pie",
        radius: ["40%", "70%"],
        data: [
          { value: 1250000, name: "Open" },
          { value: 950000, name: "OBC" },
          { value: 450000, name: "SC/ST" },
          { value: 200000, name: "EWS" },
        ],
        itemStyle: { borderRadius: 5, borderColor: "var(--surface-card)", borderWidth: 2 },
        label: { show: false, position: "center" },
        emphasis: { label: { show: true, fontSize: "16", fontWeight: "bold", color: "var(--text-color)" } },
      },
    ],
  };

  // 2. Average Package Per Course (Bar)
  const avgPackageCourseOption = {
    ...commonOptions,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: { ...commonXAxis, data: ['B.Tech CS', 'B.Tech IT', 'MBA', 'MCA', 'BBA'] },
    yAxis: { ...commonYAxis, axisLabel: { formatter: '{value} LPA', color: "var(--text-color)" } },
    series: [
      { 
        name: "Avg Package", 
        data: [8.5, 7.2, 6.5, 5.8, 4.2], 
        type: 'bar', 
        itemStyle: { color: '#8b5cf6', borderRadius: [5, 5, 0, 0] }, 
        label: { show: true, position: 'top', formatter: '{c} LPA', color: "var(--text-color)" } 
      }
    ]
  };

  // 3. Month-wise Placed Students (Line Area)
  const monthwisePlacedOption = {
    ...commonOptions,
    tooltip: { trigger: "axis" },
    grid: { left: "3%", right: "4%", bottom: "10%", containLabel: true },
    xAxis: { ...commonXAxis, boundaryGap: false, data: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"] },
    yAxis: commonYAxis,
    series: [
      { 
        name: "Students Placed", 
        type: "line", 
        smooth: true, 
        areaStyle: { opacity: 0.2 }, 
        data: [15, 45, 120, 85, 30, 40], 
        itemStyle: { color: "#4caf50" } 
      }
    ],
  };

  // 4. Batch-wise Students (Doughnut)
  const batchwiseStudentsOption = {
    ...commonOptions,
    tooltip: { trigger: "item" },
    legend: commonLegend,
    series: [
      {
        name: "Batch Size",
        type: "pie",
        radius: ["50%", "70%"],
        data: [
          { value: 450, name: "2024 (Current)", itemStyle: { color: '#3b82f6' } },
          { value: 520, name: "2025", itemStyle: { color: '#f59e0b' } },
          { value: 480, name: "2026", itemStyle: { color: '#10b981' } }
        ],
        itemStyle: { borderRadius: 5, borderColor: "var(--surface-card)", borderWidth: 2 },
        label: { show: false, position: 'center' },
        emphasis: { label: { show: true, fontSize: '18', fontWeight: 'bold', color: "var(--text-color)" } }
      }
    ]
  };

  // 5. Min Package per Course (Horizontal Bar)
  const minPackageCourseOption = {
    ...commonOptions,
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: { ...commonYAxis, axisLabel: { formatter: '{value} LPA', color: "var(--text-color)" } },
    yAxis: { type: "category", data: ["B.Tech CS", "B.Tech IT", "MBA", "MCA", "BBA"], axisLabel: { color: "var(--text-color)" }, axisLine: { lineStyle: { color: "var(--text-color)" } } },
    series: [
      { 
        name: "Min Package", 
        type: "bar", 
        data: [4.5, 4.0, 3.5, 3.0, 2.5], 
        itemStyle: { color: "#ef4444", borderRadius: [0, 5, 5, 0] }, 
        label: { show: true, position: "right", formatter: '{c} LPA', color: "var(--text-color)" } 
      },
    ],
  };

  // 6. Max Package per Course (Bar)
  const maxPackageCourseOption = {
    ...commonOptions,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: { ...commonXAxis, data: ['B.Tech CS', 'B.Tech IT', 'MBA', 'MCA', 'BBA'] },
    yAxis: { ...commonYAxis, axisLabel: { formatter: '{value} LPA', color: "var(--text-color)" } },
    series: [
      { 
        name: "Max Package", 
        data: [45.0, 32.0, 18.5, 12.0, 8.5], 
        type: 'bar', 
        itemStyle: { color: '#10b981', borderRadius: [5, 5, 0, 0] }, 
        label: { show: true, position: 'top', formatter: '{c} LPA', color: "var(--text-color)" } 
      }
    ]
  };

  return (
    <div className="p-2">
      <div className="flex justify-content-between align-items-center mb-4">
        <h2 className="m-0 text-2xl text-primary font-bold">Analytics & Reports Dashboard</h2>
      </div>

      <div className="grid">
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Category-wise Fee" option={categorywiseFeeOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Average Package per Course" option={avgPackageCourseOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Month-wise Placed Students" option={monthwisePlacedOption} />
        </div>
        
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Batch-wise Students" option={batchwiseStudentsOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Min Package per Course" option={minPackageCourseOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Max Package per Course" option={maxPackageCourseOption} />
        </div>
      </div>
    </div>
  );
}
