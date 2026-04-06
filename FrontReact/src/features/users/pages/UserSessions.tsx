import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function UserSessions() {

  const { t } = useTranslation();

  const visibility = t('user_sessions', { returnObjects: true }) as any;

  const allColumns = [
    { field: "user_sessions_id", header: "User Sessions ID" },
    { field: "user_id", header: "User ID" },
    { field: "expiers_at", header: "Expires At" },
    { field: "created_at", header: "Created At" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [userSessionsData, setUserSessionsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchUserSessions = async () => {
      try {
        const data = await getModelData("user_sessions");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.user_sessions_id   // required for DataTable
          }));

          setUserSessionsData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching user sessions:", error);
      }
    };

    fetchUserSessions();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={userSessionsData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setUserSessionsData}
          headerTitle="User Sessions"
        />
      </div>
    </div>
  );
}
