import { useState, useEffect } from "react";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";
import { useTranslation } from "react-i18next";


export default function Placement() {

  const { t } = useTranslation();

  const visibility = t('placements', { returnObjects: true }) as any;


  const allColumns = [
    { field: "placement_id", header: "Placement ID" },
    { field: "student_name", header: "Student Name" },
    { field: "company_name", header: "Company Name" },
    { field: "tech_stack", header: "Tech Stack" },
    { field: "interview_mode", header: "Interview Mode" },
    { field: "joining_date", header: "Joining Date" },
    { field: "offer_date", header: "Offer Date" },
    { field: "is_active", header: "Active" }
  ];

  const columns = allColumns.filter(col => visibility?.[col.field] !== false);

  const [placementsData, setPlacementsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchPlacements = async () => {
      try {
        const data = await getModelData("placements");
        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.placement_id,
            is_active: item.is_active ? 'Active' : 'Inactive'
          }));
          setPlacementsData(formattedData);
        }
      } catch (error) {
        console.error("Error fetching placements:", error);
      }
    };

    fetchPlacements();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={placementsData}
          columns={columns}        // table
          allColumns={allColumns}  // dialog (edit form)
          onDataChange={setPlacementsData}
          headerTitle="Placements"
        />
      </div>
    </div>
  );
} 
