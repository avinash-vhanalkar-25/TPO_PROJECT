import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";  
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";


export default function Users() {

  const { t } = useTranslation();   

  const visibility = t('users', { returnObjects: true }) as any;

  const allColumns = [
  { field: "user_id", header: "User ID" },
  { field: "first_name", header: "First Name" },
  { field: "last_name", header: "Last Name" },
  { field: "email", header: "Email" },
  { field: "user_name", header: "Username" },
  { field: "category", header: "Category" },
  { field: "gender", header: "Gender" },
  { field: "phone_num", header: "Phone Number" },
  { field: "specialisation", header: "Specialisation" },
  { field: "is_active", header: "Active" }
];

const columns = allColumns.filter(col => visibility?.[col.field] !== false);


  const [usersData, setUsersData] = useState<any[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {  
      try {
        const data = await getModelData("users");
        if (data && data.status) {
            const formattedData = data.data.map((item: any) => ({
                ...item,
                id: item.user_id,
                is_active: item.is_active ? 'Active' : 'Inactive'
            }));
            setUsersData(formattedData);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    
    fetchUsers();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
        data={usersData}
        columns={columns}        
        allColumns={allColumns}  
        onDataChange={setUsersData}
        headerTitle="Users"
/>
      </div>
    </div>
  );
}