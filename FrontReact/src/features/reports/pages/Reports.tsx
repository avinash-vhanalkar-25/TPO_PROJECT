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

  // 1. Branch-wise Placements (Pie)
  const branchPlacementOption = {
    ...commonOptions,
    tooltip: { trigger: "item" },
    legend: commonLegend,
    series: [
      {
        name: "Placements",
        type: "pie",
        radius: ["40%", "70%"],
        data: [
          { value: 120, name: "CS" },
          { value: 105, name: "IT" },
          { value: 80, name: "ECE" },
          { value: 65, name: "EE" },
          { value: 45, name: "ME" },
        ],
        itemStyle: { borderRadius: 10, borderColor: "var(--surface-card)", borderWidth: 2 },
        label: { show: false, position: "center" },
        emphasis: { label: { show: true, fontSize: "20", fontWeight: "bold", color: "var(--text-color)" } },
      },
    ],
  };

  // 2. Placement Trends (Line area)
  const placementTrendOption = {
    ...commonOptions,
    tooltip: { trigger: "axis" },
    legend: { data: ["Placed Students", "Total Students"], ...commonLegend },
    grid: { left: "3%", right: "4%", bottom: "10%", containLabel: true },
    xAxis: { ...commonXAxis, boundaryGap: false, data: ["2020", "2021", "2022", "2023", "2024"] },
    yAxis: commonYAxis,
    series: [
      { name: "Placed Students", type: "line", smooth: true, areaStyle: { opacity: 0.2 }, data: [250, 300, 350, 400, 445], itemStyle: { color: "#4caf50" } },
      { name: "Total Students", type: "line", smooth: true, data: [300, 350, 420, 480, 500], itemStyle: { color: "#2196f3" } },
    ],
  };

  // 3. Salary Package Distribution (Rose Pie)
  const packageDistributionOption = {
    ...commonOptions,
    tooltip: { trigger: "item", formatter: "{a} <br/>{b} : {c} ({d}%)" },
    legend: commonLegend,
    series: [
      {
        name: "Salary Package",
        type: "pie",
        radius: [20, 100],
        center: ["50%", "45%"],
        roseType: "area",
        data: [
          { value: 45, name: "< 5 LPA" },
          { value: 150, name: "5 - 8 LPA" },
          { value: 120, name: "8 - 12 LPA" },
          { value: 80, name: "12 - 20 LPA" },
          { value: 50, name: "> 20 LPA" },
        ],
        itemStyle: { borderRadius: 8 }
      },
    ],
  };

  // 4. Top Recruiters (Horizontal Bar)
  const topRecruitersOption = {
    ...commonOptions,
    tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: commonYAxis,
    yAxis: { type: "category", data: ["TCS", "Infosys", "Wipro", "Cognizant", "Accenture"], axisLabel: { color: "var(--text-color)" }, axisLine: { lineStyle: { color: "var(--text-color)" } } },
    series: [
      { name: "Hires", type: "bar", data: [120, 95, 80, 75, 50], itemStyle: { color: "#ff9800", borderRadius: [0, 5, 5, 0] }, label: { show: true, position: "right", color: "var(--text-color)" } },
    ],
  };

  // 5. Students by Department (Vertical Bar)
  const studentsByDeptOption = {
    ...commonOptions,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: { ...commonXAxis, data: ['CS', 'IT', 'ECE', 'EE', 'ME', 'CE'] },
    yAxis: commonYAxis,
    series: [
      { name: "Enrolled", data: [150, 120, 90, 80, 60, 50], type: 'bar', itemStyle: { color: '#8b5cf6', borderRadius: [5, 5, 0, 0] }, label: { show: true, position: 'top', color: "var(--text-color)" } }
    ]
  };

  // 6. Gender Diversity (Doughnut)
  const genderDiversityOption = {
    ...commonOptions,
    tooltip: { trigger: "item" },
    legend: commonLegend,
    series: [
      {
        name: "Gender",
        type: "pie",
        radius: ["50%", "70%"],
        data: [
          { value: 65, name: "Male", itemStyle: { color: '#3b82f6' } },
          { value: 35, name: "Female", itemStyle: { color: '#ec4899' } }
        ],
        itemStyle: { borderRadius: 10, borderColor: "var(--surface-card)", borderWidth: 2 },
        label: { show: false, position: 'center' },
        emphasis: { label: { show: true, fontSize: '20', fontWeight: 'bold', color: "var(--text-color)" } }
      }
    ]
  };

  // 7. Average Package Trend (Line)
  const avgPackageTrendOption = {
    ...commonOptions,
    tooltip: { trigger: 'axis' },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: { ...commonXAxis, data: ['2020', '2021', '2022', '2023', '2024'] },
    yAxis: { ...commonYAxis, axisLabel: { formatter: '{value} LPA', color: "var(--text-color)" } },
    series: [
      { name: "Avg Package", data: [4.5, 5.2, 5.8, 6.5, 7.2], type: 'line', itemStyle: { color: '#f59e0b' }, lineStyle: { width: 3 }, symbolSize: 8, label: { show: true, position: 'bottom', formatter: '{c} LPA', color: "var(--text-color)" } }
    ]
  };

  // 8. Employment Type (Pie)
  const employmentTypeOption = {
    ...commonOptions,
    tooltip: { trigger: "item" },
    legend: commonLegend,
    series: [
      {
        name: "Type",
        type: "pie",
        radius: "60%",
        data: [
          { value: 75, name: "Full-Time", itemStyle: { color: '#10b981' } },
          { value: 25, name: "Internship", itemStyle: { color: '#f43f5e' } }
        ],
        itemStyle: { borderRadius: 10, borderColor: "var(--surface-card)", borderWidth: 2 },
      }
    ]
  };

  // 9. Offers per Student (Bar)
  const offersPerStudentOption = {
    ...commonOptions,
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: "3%", right: "4%", bottom: "3%", containLabel: true },
    xAxis: { ...commonXAxis, data: ['1 Offer', '2 Offers', '3 Offers', '4+ Offers'] },
    yAxis: commonYAxis,
    series: [
      { name: "Students", data: [210, 85, 30, 10], type: 'bar', itemStyle: { color: '#0ea5e9', borderRadius: [5, 5, 0, 0] }, label: { show: true, position: 'top', color: "var(--text-color)" } }
    ]
  };

  return (
    <div className="p-2">
      <div className="flex justify-content-between align-items-center mb-4">
        <h2 className="m-0 text-2xl text-primary font-bold">Analytics & Reports Dashboard</h2>
      </div>

      <div className="grid">
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Branch-wise Placements" option={branchPlacementOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Placement Trends" option={placementTrendOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Salary Package Distribution" option={packageDistributionOption} />
        </div>
        
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Top Recruiters" option={topRecruitersOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Students by Department" option={studentsByDeptOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Gender Diversity" option={genderDiversityOption} />
        </div>
        
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Average Package Trend" option={avgPackageTrendOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Employment Type" option={employmentTypeOption} />
        </div>
        <div className="col-12 lg:col-6 xl:col-4 mb-3">
          <ChartCard title="Offers per Student" option={offersPerStudentOption} />
        </div>
      </div>
    </div>
  );
}
