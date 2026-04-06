import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function Education() {

  const { t } = useTranslation();

  const visibility = t('education', { returnObjects: true }) as any;

  const allColumns = [
    { field: "education_id", header: "Education ID" },
    { field: "specialisation", header: "Specialisation" },
    { field: "description", header: "Description" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [educationData, setEducationData] = useState<any[]>([]);

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const data = await getModelData("education");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.education_id   // required for DataTable
          }));

          setEducationData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching education:", error);
      }
    };

    fetchEducation();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={educationData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setEducationData}
          headerTitle="Education"
        />
      </div>
    </div>
  );
}
