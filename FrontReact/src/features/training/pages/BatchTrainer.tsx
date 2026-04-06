import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function BatchTrainer() {

  const { t } = useTranslation();

  const visibility = t('batch_trainer', { returnObjects: true }) as any;

  const allColumns = [
    { field: "batch_trainer_id", header: "Batch Trainer ID" },
    { field: "batch_code", header: "Batch Code" },
    { field: "fname", header: "First Nam" },
    { field: "lname", header: "Last Name" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [batchTrainerData, setBatchTrainerData] = useState<any[]>([]);

  useEffect(() => {
    const fetchBatchTrainer = async () => {
      try {
        const data = await getModelData("batch_trainer");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.batch_trainer_id   // required for DataTable
          }));

          setBatchTrainerData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching batch trainer:", error);
      }
    };

    fetchBatchTrainer();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={batchTrainerData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setBatchTrainerData}
          headerTitle="Batch Trainer"
        />
      </div>
    </div>
  );
}
