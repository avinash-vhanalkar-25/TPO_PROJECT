import React, { useState, useEffect, useRef } from "react";
import { DataTable as PRDataTable } from "primereact/datatable";
import type { DataTableFilterMeta } from "primereact/datatable";
import { Column } from "primereact/column";
import { InputText } from "primereact/inputtext";
import { IconField } from "primereact/iconfield";
import { InputIcon } from "primereact/inputicon";
import { FilterMatchMode } from "primereact/api";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { Toast } from "primereact/toast";
import { classNames } from "primereact/utils";

export interface ColumnConfig {
  field: string;
  header: string;
}

interface ReusableDataTableProps {
  data: any[];
  columns: ColumnConfig[];
  allColumns?: ColumnConfig[];   // ✅ ADD THIS
  dataKey?: string;
  headerTitle?: string;
  onDataChange?: (newData: any[]) => void;
}

export default function DataTable({
  data,
  columns,
   allColumns,   // ✅ ADD THIS
  dataKey = "id",
  headerTitle = "Manage Records",
  onDataChange,
}: ReusableDataTableProps) {
  const [tableData, setTableData] = useState<any[]>([]);
  const [filters, setFilters] = useState<DataTableFilterMeta>({
    global: { value: null, matchMode: FilterMatchMode.CONTAINS },
  });
  const [globalFilterValue, setGlobalFilterValue] = useState<string>("");
  const [selectedRecords, setSelectedRecords] = useState<any[] | null>(null);

  const [recordDialog, setRecordDialog] = useState(false);
  const [deleteRecordDialog, setDeleteRecordDialog] = useState(false);
  const [deleteRecordsDialog, setDeleteRecordsDialog] = useState(false);
  const [record, setRecord] = useState<any>({});
  const [submitted, setSubmitted] = useState(false);
  
  const toast = useRef<Toast>(null);
  const dt = useRef<PRDataTable<any[]>>(null);

  useEffect(() => {
    setTableData(data);
  }, [data]);

  useEffect(() => {
    const _filters: DataTableFilterMeta = {
      global: { value: null, matchMode: FilterMatchMode.CONTAINS },
    };
    columns.forEach((col) => {
      _filters[col.field] = {
        value: null,
        matchMode: FilterMatchMode.STARTS_WITH,
      };
    });
    setFilters(_filters);
  }, [columns]);

  const onGlobalFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const _filters = { ...filters };
    (_filters["global"] as any).value = value;
    setFilters(_filters);
    setGlobalFilterValue(value);
  };

  const createId = () => {
    let id = '';
    let chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 5; i++) {
      id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
  };

  const openNew = () => {
    setRecord({});
    setSubmitted(false);
    setRecordDialog(true);
  };

  const hideDialog = () => {
    setSubmitted(false);
    setRecordDialog(false);
  };

  const hideDeleteRecordDialog = () => {
    setDeleteRecordDialog(false);
  };

  const hideDeleteRecordsDialog = () => {
    setDeleteRecordsDialog(false);
  };

  const saveRecord = () => {
    setSubmitted(true);
    // Use first column as a loosely required field for validation example
    // const firstField = columns[0].field;

    const firstField = (allColumns || columns)[0].field;

    if (record[firstField]?.trim()) {
      let _records = [...tableData];
      let _record = { ...record };

      if (record[dataKey]) {
        const index = _records.findIndex((r) => r[dataKey] === record[dataKey]);
        _records[index] = _record;
        toast.current?.show({ severity: 'success', summary: 'Successful', detail: 'Record Updated', life: 3000 });
      } else {
        _record[dataKey] = createId();
        _records.push(_record);
        toast.current?.show({ severity: 'success', summary: 'Successful', detail: 'Record Created', life: 3000 });
      }

      setTableData(_records);
      onDataChange?.(_records);
      setRecordDialog(false);
      setRecord({});
    }
  };

  const editRecord = (rec: any) => {
    setRecord({ ...rec });
    setRecordDialog(true);
  };

  const confirmDeleteRecord = (rec: any) => {
    setRecord(rec);
    setDeleteRecordDialog(true);
  };

  const deleteRecord = () => {
    let _records = tableData.filter((val) => val[dataKey] !== record[dataKey]);
    setTableData(_records);
    onDataChange?.(_records);
    setDeleteRecordDialog(false);
    setRecord({});
    toast.current?.show({ severity: 'success', summary: 'Successful', detail: 'Record Deleted', life: 3000 });
  };

  const confirmDeleteSelected = () => {
    setDeleteRecordsDialog(true);
  };

  const deleteSelectedRecords = () => {
    let _records = tableData.filter((val) => !selectedRecords?.includes(val));
    setTableData(_records);
    onDataChange?.(_records);
    setDeleteRecordsDialog(false);
    setSelectedRecords(null);
    toast.current?.show({ severity: 'success', summary: 'Successful', detail: 'Records Deleted', life: 3000 });
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>, name: string) => {
    const val = (e.target && e.target.value) || '';
    let _record = { ...record };
    _record[name] = val;
    setRecord(_record);
  };



  const renderHeader = () => {
    return (
      <div className="flex flex-column md:flex-row md:justify-content-between md:align-items-center">
        <h2 className="m-0 mb-3 md:mb-0 text-primary font-bold text-2xl">{headerTitle}</h2>
        <div className="flex flex-wrap gap-2 align-items-center">
          <Button 
            icon="pi pi-plus" 
            aria-label="New" tooltip="New" onClick={openNew} 
            className="flex items-center justify-center bg-transparent transition-colors hover:bg-green-500/10 cursor-pointer p-0"
            style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #4ade80', color: '#4ade80' }}
          />
          <Button 
            icon="pi pi-trash" 
            aria-label="Delete" tooltip="Delete" onClick={confirmDeleteSelected} disabled={!selectedRecords || !selectedRecords.length} 
            className="flex items-center justify-center bg-transparent transition-colors hover:bg-pink-500/10 cursor-pointer p-0 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #f472b6', color: '#f472b6' }}
          />
          <Button 
            icon="pi pi-upload" 
            aria-label="Export" tooltip="Export" onClick={() => dt.current?.exportCSV()} 
            className="flex items-center justify-center bg-transparent transition-colors hover:bg-purple-500/10 cursor-pointer p-0"
            style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #c084fc', color: '#c084fc' }}
          />
          
          <div className="relative">
            <i className="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              className="w-full sm:w-auto h-[38px] pl-9 pr-3 bg-[#121212] border border-[#2e2e2e] rounded-md text-white text-sm placeholder-gray-500 focus:outline-none focus:border-[#bd57d9] focus:ring-1 focus:ring-[#bd57d9] transition-colors"
              placeholder="Global Search"
              value={globalFilterValue}
              onChange={onGlobalFilterChange as any}
            />
          </div>
        </div>
      </div>
    );
  };

  const actionBodyTemplate = (rowData: any) => {
    return (
      <div className="flex gap-2 justify-content-center">
        <Button icon="pi pi-pencil" rounded outlined severity="info" onClick={() => editRecord(rowData)} />
        <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteRecord(rowData)} />
      </div>
    );
  };

  const recordDialogFooter = (
    <React.Fragment>
      <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
      <Button label="Save" icon="pi pi-check" onClick={saveRecord} />
    </React.Fragment>
  );

  const deleteRecordDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteRecordDialog} />
      <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteRecord} />
    </React.Fragment>
  );

  const deleteRecordsDialogFooter = (
    <React.Fragment>
      <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteRecordsDialog} />
      <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteSelectedRecords} />
    </React.Fragment>
  );

  return (
    <>
      <Toast ref={toast} />
      <div className="card border-round-xl">

        <PRDataTable
          ref={dt}
          value={tableData}
          selection={selectedRecords}
          onSelectionChange={(e) => setSelectedRecords(e.value as any[])}
          dataKey={dataKey}
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25, 50]}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="Showing {first} to {last} of {totalRecords} records"
          filters={filters}
          globalFilterFields={columns.map((c) => c.field)}
          header={renderHeader()}
          emptyMessage="No records found."
          size="small"
          sortMode="multiple"
          removableSort
        >
          <Column selectionMode="multiple" exportable={false} style={{ width: '3rem' }}></Column>
          {columns.map((col) => (
            <Column
              key={col.field}
              field={col.field}
              header={col.header}
              sortable
              filter
              style={{ minWidth: "10rem" }}
            />
          ))}
          <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: "8rem", textAlign: "center" }} header="Options" />
        </PRDataTable>
      </div>

      <Dialog visible={recordDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Record Details" modal className="p-fluid" footer={recordDialogFooter} onHide={hideDialog}>
        {(allColumns || columns).map((col, index) => (
          <div className="field mb-4" key={col.field}>
            <label htmlFor={col.field} className="font-bold block mb-2">{col.header}</label>
            <InputText 
              id={col.field} 
              value={record[col.field] || ''} 
              onChange={(e) => onInputChange(e, col.field)} 
              required={index === 0} 
              autoFocus={index === 0} 
              className={classNames({ 'p-invalid': submitted && index === 0 && !record[col.field] })} 
            />
            {submitted && index === 0 && !record[col.field] && <small className="p-error">{col.header} is required.</small>}
          </div>
        ))}
      </Dialog>

      <Dialog visible={deleteRecordDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteRecordDialogFooter} onHide={hideDeleteRecordDialog}>
        <div className="confirmation-content flex align-items-center">
          <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
          {record && <span>Are you sure you want to delete this record?</span>}
        </div>
      </Dialog>

      <Dialog visible={deleteRecordsDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteRecordsDialogFooter} onHide={hideDeleteRecordsDialog}>
        <div className="confirmation-content flex align-items-center">
          <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
          {selectedRecords && <span>Are you sure you want to delete the selected records?</span>}
        </div>
      </Dialog>
    </>
  );
  
}
