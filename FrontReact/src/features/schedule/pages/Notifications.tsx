import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function Notifications() {
  const { t } = useTranslation();

  const visibility = t("notifications", { returnObjects: true }) as any;

  const allColumns = [
    { field: "notification_id", header: "Notification ID" },
    { field: "user_name", header: "User Name" },
    { field: "title", header: "Title" },
    { field: "description", header: "Description" },
    { field: "schedule", header: "Schedule" },
    { field: "schedule_type", header: "Schedule Type" },
    { field: "course_name", header: "Course Name" },
    { field: "created_at", header: "Created At" },
    { field: "updated_at", header: "Updated At" }
  ];

  const columns = allColumns.filter(
    (col) => visibility?.[col.field] !== false
  );

  const [notificationsData, setNotificationsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const data = await getModelData("notifications");

        if (data && data.status) {
          const formattedData = data.data.map((item: any, index: number) => ({
            ...item,
            id: item.notification_id || index + 1,
            schedule:
              typeof item.schedule === "object" && item.schedule !== null
                ? item.schedule.time || JSON.stringify(item.schedule)
                : item.schedule,
            created_at:
              typeof item.created_at === "object" && item.created_at !== null
                ? item.created_at.time || JSON.stringify(item.created_at)
                : item.created_at,
            updated_at:
              typeof item.updated_at === "object" && item.updated_at !== null
                ? item.updated_at.time || JSON.stringify(item.updated_at)
                : item.updated_at
          }));

          setNotificationsData(formattedData);
        }
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={notificationsData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setNotificationsData}
          headerTitle="Notifications"
        />
      </div>
    </div>
  );
}