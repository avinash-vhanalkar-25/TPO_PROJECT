import { Menubar } from 'primereact/menubar';
import { Avatar } from 'primereact/avatar';
import { Menu } from 'primereact/menu';
import { useNavigate } from 'react-router-dom';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const navigate = useNavigate();
  const menuLeft = useRef<Menu>(null);
  const { t, i18n } = useTranslation();

  const changeTheme = (theme: string) => {
    const themeLink = document.getElementById("theme-link") as HTMLLinkElement;
    if (themeLink) {
      themeLink.href = `/themes/${theme}/theme.css`;
    }
  };

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const profileItems = [
    {
      label: t('Settings'),
      items: [
        {
          label: t('DarkTheme'),
          icon: 'pi pi-moon',
          command: () => changeTheme('arya-purple')
        },
        {
          label: t('LightTheme'),
          icon: 'pi pi-sun',
          command: () => changeTheme('saga-orange')
        }
      ]
    },
    {
      label: t('Language'),
      items: [
        {
          label: t('English'),
          icon: 'pi pi-language',
          command: () => changeLanguage('en')
        },
        {
          label: t('Marathi'),
          icon: 'pi pi-language',
          command: () => changeLanguage('mr')
        }
      ]
    }
  ];

  const items = [
    { label: t('Home'), icon: 'pi pi-home', command: () => navigate('/') },
    { label: t('Students'), icon: 'pi pi-users', command: () => navigate('/students') },
    { label: t('Training'), icon: 'pi pi-book', command: () => navigate('/training') },
    { label: t('Placement'), icon: 'pi pi-briefcase', command: () => navigate('/placement') },
    { label: t('Fees'), icon: 'pi pi-wallet', command: () => navigate('/fees') },
    { label: t('Schedule'), icon: 'pi pi-calendar', command: () => navigate('/schedule') },
    { label: t('Reports'), icon: 'pi pi-chart-bar', command: () => navigate('/reports') }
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
      <Menu model={profileItems} popup ref={menuLeft} id="popup_menu_left" />
      <Avatar 
        image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" 
        shape="circle" 
        className="cursor-pointer"
        onClick={(event) => menuLeft.current?.toggle(event)} 
        aria-controls="popup_menu_left" 
        aria-haspopup 
      />
    </div>
  );

  return <Menubar model={items} start={start} end={end} />;
}
