import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function ViewPermissionRole() {

  const { t } = useTranslation();

  const visibility = t('view_permission_role', { returnObjects: true }) as any;

  const allColumns = [
    
    { field: "view_permission_role_id", header: "View Permission Role ID" },
    { field: "user_name", header: "User Name" },
    { field: "view_name", header: "View Name" },
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [viewPermissionRoleData, setViewPermissionRoleData] = useState<any[]>([]);

  useEffect(() => {
    const fetchViewPermissionRole = async () => {
      try {
        const data = await getModelData("view_permission_role");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.view_permission_role_id   // required for DataTable
          }));

          setViewPermissionRoleData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching view permission role:", error);
      }
    };

    fetchViewPermissionRole();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={viewPermissionRoleData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setViewPermissionRoleData}
          headerTitle="View Permission Role"
        />
      </div>
    </div>
  );
}
