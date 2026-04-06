import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function StudentFees() {

const { t } = useTranslation();

  // ✅ get visibility config
  const visibility = t('fees', { returnObjects: true }) as any;

  
  const allColumns = [
    { field: "student_fee_id", header: "Fee ID" },
    { field: "enrollment_id", header: "Enrollment ID" },
    { field: "total_fee", header: "Total Fee" },
    { field: "discount_amount", header: "Discount" },
    { field: "applicable_fee", header: "Applicable Fee" },
    { field: "payment_status", header: "Payment Status" },
    { field: "remark", header: "Remark" },
  ];

  // ✅ filter columns (hide false)
  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );


  const [feesData, setFeesData] = useState<any[]>([]);

  useEffect(() => {
    const fetchFees = async () => {
      try {
        const data = await getModelData("student_fees");
        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.student_fee_id
          }));
          setFeesData(formattedData);
        }
      } catch (error) {
        console.error("Error fetching student fees:", error);
      }
    };

    fetchFees();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={feesData}
          columns={columns}        // ✅ table (filtered)
          allColumns={allColumns}  // ✅ dialog (full)
          onDataChange={setFeesData}
          headerTitle="Fees"
        />

      </div>
    </div>
  );
}
