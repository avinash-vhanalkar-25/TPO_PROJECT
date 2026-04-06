import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function PaymentCategory() {

  const { t } = useTranslation();

  const visibility = t('payment_category', { returnObjects: true }) as any;

  const allColumns = [
    { field: "payment_type_id", header: "Payment Type ID" },
    { field: "category_name", header: "Category Name" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [paymentCategoryData, setPaymentCategoryData] = useState<any[]>([]);

  useEffect(() => {
    const fetchPaymentCategory = async () => {
      try {
        const data = await getModelData("payment_category");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.payment_type_id   // required for DataTable
          }));

          setPaymentCategoryData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching payment category:", error);
      }
    };

    fetchPaymentCategory();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={paymentCategoryData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setPaymentCategoryData}
          headerTitle="Payment Category"
        />
      </div>
    </div>
  );
}
