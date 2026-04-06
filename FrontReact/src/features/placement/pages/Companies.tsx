import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function Companies() {

  const { t } = useTranslation();

  const visibility = t('companies', { returnObjects: true }) as any;

  const allColumns = [
    { field: "company_id", header: "Company ID" },
    { field: "company_name", header: "Company Name" },
    { field: "contact", header: "Contact" },
    { field: "email", header: "Email" },
    { field: "country", header: "Country" },
    { field: "city", header: "City" },
    { field: "created_at", header: "Created At" },
    { field: "updated_at", header: "Updated At" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [companiesData, setCompaniesData] = useState<any[]>([]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const data = await getModelData("companies");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.company_id   // required for DataTable
          }));

          setCompaniesData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching companies:", error);
      }
    };

    fetchCompanies();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={companiesData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setCompaniesData}
          headerTitle="Companies"
        />
      </div>
    </div>
  );
}
