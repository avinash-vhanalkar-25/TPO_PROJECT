import StatsCard from "./../../../shared/components/StatsCard";
import InfoListCard from "./../../../shared/components/InfoListCard";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

export default function Students() {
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

  const columns = [
    { field: "code", header: "Code" },
    { field: "name", header: "Name" },
    { field: "category", header: "Category" },
    { field: "quantity", header: "Quantity" },
  ];

  const products = [
    {
      id: "1000",
      code: "f230fh0g3",
      name: "Bamboo Watch",
      description: "Product Description",
      image: "bamboo-watch.jpg",
      price: 65,
      category: "Accessories",
      quantity: 24,
      inventoryStatus: "INSTOCK",
      rating: 5,
    },
    {
      id: "1001",
      code: "nvklal433",
      name: "Black Watch",
      description: "Product Description",
      image: "black-watch.jpg",
      price: 72,
      category: "Accessories",
      quantity: 61,
      inventoryStatus: "INSTOCK",
      rating: 4,
    },
    {
      id: "1002",
      code: "zz21cz3c1",
      name: "Blue Band",
      description: "Product Description",
      image: "blue-band.jpg",
      price: 79,
      category: "Fitness",
      quantity: 2,
      inventoryStatus: "LOWSTOCK",
      rating: 3,
    },
        {
      id: "1000",
      code: "f230fh0g3",
      name: "Bamboo Watch",
      description: "Product Description",
      image: "bamboo-watch.jpg",
      price: 65,
      category: "Accessories",
      quantity: 24,
      inventoryStatus: "INSTOCK",
      rating: 5,
    },
    {
      id: "1001",
      code: "nvklal433",
      name: "Black Watch",
      description: "Product Description",
      image: "black-watch.jpg",
      price: 72,
      category: "Accessories",
      quantity: 61,
      inventoryStatus: "INSTOCK",
      rating: 4,
    },
    {
      id: "1002",
      code: "zz21cz3c1",
      name: "Blue Band",
      description: "Product Description",
      image: "blue-band.jpg",
      price: 79,
      category: "Fitness",
      quantity: 2,
      inventoryStatus: "LOWSTOCK",
      rating: 3,
    },
  ];
  return (
    <div className="p-2">
      {/* KPI */}
      <div className="grid">
        {statCards.map((card, index) => (
          <div key={index} className="col-12 md:col-6 lg:col-3">
            <StatsCard {...card} />
          </div>
        ))}
      </div>

      {/* Lists */}
      <div className="grid mt-4">
        <div className="col-12 md:col-6">
          <InfoListCard
            title="Recent Placements"
            subTitle="Latest student placements"
            items={recentPlacements}
            footerLabel="View All Placements"
            footerIcon="pi pi-arrow-right"
          />
        </div>

        <div className="col-12 md:col-6">
          <InfoListCard
            title="Upcoming Training"
            subTitle="Next scheduled sessions"
            items={upcomingTrainings}
            footerLabel="View Schedule"
            footerIcon="pi pi-arrow-right"
          />
        </div>
      </div>

      {/* <DataTable value={products} size='small' sortMode="multiple" removableSort sortField="category" showGridlines paginator rows={5} rowsPerPageOptions={[5, 10, 25, 50]} stripedRows tableStyle={{ minWidth: '50rem' }}>
        {columns.map((col, i) => (
            <Column key={col.field} sortable field={col.field} header={col.header} />
        ))}
    </DataTable> */}
    </div>
  );
}
