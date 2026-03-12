import { useState } from "react";
import ReactECharts from "echarts-for-react";
import { Card } from "primereact/card";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";

interface ChartCardProps {
  title: string;
  option: any;
  style?: React.CSSProperties;
}

export default function ChartCard({ title, option, style = { height: "300px", width: "100%" } }: ChartCardProps) {
  const [maximized, setMaximized] = useState(false);

  const titleTemplate = (
    <div className="flex justify-content-between align-items-center">
      <span className="text-lg font-semibold">{title}</span>
      <Button 
        icon="pi pi-window-maximize" 
        rounded 
        text 
        severity="secondary" 
        aria-label="Maximize" 
        tooltip="Maximize Chart"
        onClick={() => setMaximized(true)} 
      />
    </div>
  );

  return (
    <>
      <Card title={titleTemplate} className="shadow-2 h-full surface-card border-round-xl">
        <ReactECharts option={option} style={style} />
      </Card>
      
      <Dialog
        header={title}
        visible={maximized}
        maximized
        onHide={() => setMaximized(false)}
        className="p-fluid"
      >
        <div className="h-full flex flex-column w-full" style={{ minHeight: '60vh' }}>
          <ReactECharts option={option} style={{ flexGrow: 1, minHeight: '600px', width: '100%' }} />
        </div>
      </Dialog>
    </>
  );
}
