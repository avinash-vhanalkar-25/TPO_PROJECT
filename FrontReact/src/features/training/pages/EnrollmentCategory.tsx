import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function EnrollmentCategory() {

  const { t } = useTranslation();

  const visibility = t('enrollment_category', { returnObjects: true }) as any;

  const allColumns = [
    { field: "category_id", header: "Category ID" },
    { field: "category", header: "Category" },
    { field: "created_at", header: "Created At" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [enrollmentCategoryData, setEnrollmentCategoryData] = useState<any[]>([]);

  useEffect(() => {
    const fetchEnrollmentCategory = async () => {
      try {
        const data = await getModelData("enrollment_category");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.category_id   // required for DataTable
          }));

          setEnrollmentCategoryData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching enrollment category:", error);
      }
    };

    fetchEnrollmentCategory();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={enrollmentCategoryData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setEnrollmentCategoryData}
          headerTitle="Enrollment Category"
        />
      </div>
    </div>
  );
}
