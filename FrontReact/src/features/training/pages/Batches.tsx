import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function Batches() {

  const { t } = useTranslation();

  const visibility = t('batches', { returnObjects: true }) as any;

  const allColumns = [
    { field: "batch_id", header: "Batch ID" },
    { field: "course_id", header: "Course ID" },
    { field: "start_date", header: "Start Date" },
    { field: "end_date", header: "End Date" },
    { field: "batch_time", header: "Batch Time" },
    { field: "batch_code", header: "Batch Code" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [batchesData, setBatchesData] = useState<any[]>([]);

  useEffect(() => {
    const fetchBatches = async () => {
      try {
        const data = await getModelData("batches");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.batch_id   // required for DataTable
          }));

          setBatchesData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching batches:", error);
      }
    };

    fetchBatches();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={batchesData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setBatchesData}
          headerTitle="Batches"
        />
      </div>
    </div>
  );
}
