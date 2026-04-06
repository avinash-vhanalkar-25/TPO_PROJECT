import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function UserPermissions() {

  const { t } = useTranslation();

  const visibility = t('user_permissions', { returnObjects: true }) as any;

  const allColumns = [
    { field: "permission_id", header: "Permission ID" },
    { field: "permission_name", header: "Permission Name" },
    { field: "created_at", header: "Created At" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [userPermissionsData, setUserPermissionsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchUserPermissions = async () => {
      try {
        const data = await getModelData("user_permissions");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.permission_id   // required for DataTable
          }));

          setUserPermissionsData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching user permissions:", error);
      }
    };

    fetchUserPermissions();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={userPermissionsData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setUserPermissionsData}
          headerTitle="User Permissions"
        />
      </div>
    </div>
  );
}
