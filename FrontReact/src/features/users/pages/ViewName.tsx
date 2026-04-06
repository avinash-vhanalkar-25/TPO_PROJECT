import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function ViewName() {

  const { t } = useTranslation();

  const visibility = t('view_name', { returnObjects: true }) as any;

  const allColumns = [
    { field: "view_id", header: "View ID" },
    { field: "view_name", header: "View Name" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [viewNameData, setViewNameData] = useState<any[]>([]);

  useEffect(() => {
    const fetchViewName = async () => {
      try {
        const data = await getModelData("view_name");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.view_id   // required for DataTable
          }));

          setViewNameData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching view name:", error);
      }
    };

    fetchViewName();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={viewNameData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setViewNameData}
          headerTitle="View Name"
        />
      </div>
    </div>
  );
}
