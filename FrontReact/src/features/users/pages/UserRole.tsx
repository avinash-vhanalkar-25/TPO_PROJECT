import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function UserRole() {

  const { t } = useTranslation();

  const visibility = t('user_role', { returnObjects: true }) as any;

  const allColumns = [
    { field: "user_id", header: "User ID" },
    { field: "role_id", header: "Role ID" },
    { field: "created_at", header: "Created At" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [userRoleData, setUserRoleData] = useState<any[]>([]);

  useEffect(() => {
    const fetchUserRoles = async () => {
      try { 
        const data = await getModelData("user_role");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.user_id   // required for DataTable
          }));

          setUserRoleData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching user roles:", error);
      }
    };

    fetchUserRoles();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={userRoleData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setUserRoleData}
          headerTitle="User Role"
        />
      </div>
    </div>
  );
}