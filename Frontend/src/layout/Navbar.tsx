import { Menubar } from 'primereact/menubar';
import { Avatar } from 'primereact/avatar';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const items = [
    { label: 'Home', icon: 'pi pi-home', command: () => navigate('/') },
    { label: 'Students', icon: 'pi pi-users', command: () => navigate('/students') },
    { label: 'Training', icon: 'pi pi-book', command: () => navigate('/training') },
    { label: 'Placement', icon: 'pi pi-briefcase', command: () => navigate('/placement') },
    { label: 'Fees', icon: 'pi pi-wallet', command: () => navigate('/fees') },
    { label: 'Schedule', icon: 'pi pi-calendar', command: () => navigate('/schedule') },
    { label: 'Reports', icon: 'pi pi-chart-bar', command: () => navigate('/reports') }
  ];

  const start = (
    <img
      alt="logo"
      src="https://primefaces.org/cdn/primereact/images/logo.png "
      height="40"
      className="mr-2"
    />
  );

  const end = (
    <div className="flex align-items-center gap-3">
      <Avatar image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" shape="circle" />
    </div>
  );

  return <Menubar model={items} start={start} end={end} />;
}
