import StatsCard from "./../../../shared/components/StatsCard";
import InfoListCard from "./../../../shared/components/InfoListCard";
import { Button } from "primereact/button";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const dashboardStats = {
    totalStudents: 245,
    activePlacements: 18,
    trainingSessions: 12,
    placementRate: 78,
  };

  const statCards = [
    {
      title: "Total Students",
      value: dashboardStats.totalStudents,
      icon: "pi-users",
      severity: "primary",
    },
    {
      title: "Active Placements",
      value: dashboardStats.activePlacements,
      icon: "pi-briefcase",
      severity: "success",
    },
    {
      title: "Training Sessions",
      value: dashboardStats.trainingSessions,
      icon: "pi-book",
      severity: "info",
    },
    {
      title: "Placement Rate",
      value: dashboardStats.placementRate + "%",
      icon: "pi-chart-line",
      severity: "warning",
    },
  ];

  const recentPlacements = [
    {
      title: "Rahul Sharma",
      subtitle: "TCS",
      rightPrimary: "6.5 LPA",
      rightSecondary: "2024-12-28",
    },
    {
      title: "Priya Patel",
      subtitle: "Infosys",
      rightPrimary: "7.0 LPA",
      rightSecondary: "2024-12-27",
    },
  ];

  const upcomingTrainings = [
    {
      title: "Advanced Python",
      subtitle: "Dr. Singh",
      rightPrimary: "2025-01-05",
      rightSecondary: "32 students",
    },
    {
      title: "React Development",
      subtitle: "Ms. Reddy",
      rightPrimary: "2025-01-08",
      rightSecondary: "28 students",
    },
  ];

  return (
    <div className="surface-ground px-4 py-5 md:px-6 lg:px-8">
      {/* Hero Welcome Section */}
      <div className="flex flex-column md:flex-row justify-content-between align-items-center mb-5">
        <div>
          <h1 className="text-900 font-bold text-4xl mb-2 mt-0">Welcome back, Admin</h1>
          <p className="text-600 text-xl m-0">Here's your Training & Placement overview.</p>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <Button label="New Drive" icon="pi pi-plus" className="p-button-rounded p-button-primary shadow-2" onClick={() => navigate('/placement')} />
          <Button label="Add Student" icon="pi pi-user-plus" className="p-button-rounded p-button-outlined shadow-2 bg-white" onClick={() => navigate('/students')} />
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid mb-5">
        {statCards.map((card, index) => (
          <div key={index} className="col-12 md:col-6 lg:col-3">
            <StatsCard {...card} />
          </div>
        ))}
      </div>

      {/* Lists */}
      <div className="grid">
        <div className="col-12 md:col-6">
          <InfoListCard
            title="Recent Placements"
            subTitle="Latest student placements"
            items={recentPlacements}
            footerLabel="View All Placements"
            footerIcon="pi pi-arrow-right"
            onFooterClick={() => navigate('/placement')}
          />
        </div>

        <div className="col-12 md:col-6">
          <InfoListCard
            title="Upcoming Training"
            subTitle="Next scheduled sessions"
            items={upcomingTrainings}
            footerLabel="View Schedule"
            footerIcon="pi pi-arrow-right"
            onFooterClick={() => navigate('/training')}
          />
        </div>
      </div>
    </div>
  );
}
