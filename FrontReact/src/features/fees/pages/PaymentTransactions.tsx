import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function PaymentTransactions() {

  const { t } = useTranslation();

  const visibility = t('payment_transactions', { returnObjects: true }) as any;

  const allColumns = [
    { field: "payment_id", header: "Payment ID" },
    { field: "payment_mode", header: "Payment Mode" },
    { field: "user_name", header: "User Name" },
    { field: "amount_paid", header: "Amount Paid" },
    { field: "transaction_id", header: "Transaction ID" },
    { field: "transaction_type", header: "Transaction Type" },
    { field: "payment_category", header: "Payment Category" },
    { field: "remark", header: "Remark" },
    { field: "created_at", header: "Created At" },
    
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [paymentTransactionsData, setPaymentTransactionsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchPaymentTransactions = async () => {
      try {
        const data = await getModelData("payment_transactions");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.payment_id   // required for DataTable
          }));

          setPaymentTransactionsData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching payment transactions:", error);
      }
    };

    fetchPaymentTransactions();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={paymentTransactionsData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setPaymentTransactionsData}
          headerTitle="Payment Transactions"
        />
      </div>
    </div>
  );
}
