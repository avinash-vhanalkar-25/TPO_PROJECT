import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function ViewPermission() {

  const { t } = useTranslation();

  const visibility = t('view_permission', { returnObjects: true }) as any;

  const allColumns = [
    { field: "view_permission_id", header: "View Permission ID" },
    { field: "view_id", header: "View ID" },
    { field: "permission_id", header: "Permission ID" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [viewPermissionData, setViewPermissionData] = useState<any[]>([]);

  useEffect(() => {
    const fetchViewPermission = async () => {
      try {
        const data = await getModelData("view_permission");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.view_permission_id   // required for DataTable
          }));

          setViewPermissionData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching view permission:", error);
      }
    };

    fetchViewPermission();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={viewPermissionData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setViewPermissionData}
          headerTitle="View Permission"
        />
      </div>
    </div>
  );
}
