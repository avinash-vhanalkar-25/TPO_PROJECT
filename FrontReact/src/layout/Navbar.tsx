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

  const handleLogout = () => {
    // Optional: Add session clearing logic here
    navigate('/');
  };

  const itemRenderer = (item: any) => (
    <a className="flex align-items-center p-menuitem-link cursor-pointer hover:surface-hover border-round p-2 w-full transition-colors transition-duration-150" onClick={item.command}>
      <span className={`${item.icon} text-primary mr-2`} />
      <span className="font-medium text-color">{item.label}</span>
    </a>
  );

  const profileItems = [
    {
      template: () => (
        <div className="flex align-items-center gap-3 px-3 py-3 surface-ground border-round-top custom-profile-header">
          <Avatar image="https://primefaces.org/cdn/primereact/images/avatar/amyelsner.png" shape="circle" size="large" />
          <div className="flex flex-column">
            <span className="font-bold text-900 text-lg">Admin User</span>
            <span className="text-600 text-sm">admin@example.com</span>
          </div>
        </div>
      )
    },
    { separator: true },
    {
      label: t('Settings'),
      items: [
        {
          label: t('DarkTheme'),
          icon: 'pi pi-moon',
          template: itemRenderer,
          command: () => changeTheme('arya-purple')
        },
        {
          label: t('LightTheme'),
          icon: 'pi pi-sun',
          template: itemRenderer,
          command: () => changeTheme('saga-orange')
        }
      ]
    },
    { separator: true },
    {
      label: t('Language'),
      items: [
        {
          label: t('English'),
          icon: 'pi pi-comments',
          template: itemRenderer,
          command: () => changeLanguage('en')
        },
        {
          label: t('Marathi'),
          icon: 'pi pi-comments',
          template: itemRenderer,
          command: () => changeLanguage('mr')
        }
      ]
    },
    { separator: true },
    {
      template: () => (
        <a className="flex align-items-center p-menuitem-link cursor-pointer hover:bg-red-50 border-round p-3 w-full transition-colors transition-duration-150" onClick={handleLogout}>
          <span className="pi pi-sign-out text-red-500 mr-2 text-lg" />
          <span className="font-bold text-red-500 text-lg">{t('Logout')}</span>
        </a>
      )
    }
  ];

  const items = [
    { label: t('Home'), icon: 'pi pi-home', command: () => navigate('/dashboard') },
    // { label: 'Users', icon: 'pi pi-users', command: () => navigate('/dashboard/Users') },
    // { label: t('Training'), icon: 'pi pi-book', command: () => navigate('/dashboard/training') },
    // { label: t('Placement'), icon: 'pi pi-briefcase', command: () => navigate('/dashboard/placement') },
    // { label: t('Fees'), icon: 'pi pi-wallet', command: () => navigate('/dashboard/fees') },
    // { label: t('Schedule'), icon: 'pi pi-calendar', command: () => navigate('/dashboard/schedule') },




    {
      label: 'Users',
      icon: 'pi pi-users',
      items: [
        {
          label: 'Users',
          command: () => navigate('/dashboard/users')
        },
        {
          label: 'User_role',
          command: () => navigate('/dashboard/user_role')
        },
        {
          label: 'User_Permissions',
          command: () => navigate('/dashboard/user_permissions')
        },
        {
          label: 'View_Permission_Role',
          command: () => navigate('/dashboard/view_permission_role')
        },
        {
          label: 'View_Name',
          command: () => navigate('/dashboard/view_name')
        },
        {
          label: 'View_Permission',
          command: () => navigate('/dashboard/view_permission')
        },
        {
          label: 'User_Sessions',
          command: () => navigate('/dashboard/user_sessions')
        },

      ]
    },
    {
      label: t('Training'),
      icon: 'pi pi-book',
      items: [
        {
          label: 'Courses',
          command: () => navigate('/dashboard/courses')
        },
        {
          label: 'Batches',
          command: () => navigate('/dashboard/batches')
        },
        {
          label: 'Batch_Trainer',
          command: () => navigate('/dashboard/batch_trainer')
        },
        {
          label: 'Student_Enrollments',
          command: () => navigate('/dashboard/student_enrollments')
        },
        {
          label: 'Education',
          command: () => navigate('/dashboard/education')
        },
        {
          label: 'Enrollment_Category',
          command: () => navigate('/dashboard/enrollment_category')
        },
        {
          label: 'Assessments',
          command: () => navigate('/dashboard/assessments')
        },
        {
          label: 'Assessment_Submission',
          command: () => navigate('/dashboard/assessment_submission')
        },
      ]
    },

    {
      label: t('Placement'),
      icon: 'pi pi-briefcase',
      items: [
        {
          label: 'Companies',
          command: () => navigate('/dashboard/companies')
        },
        {
          label: 'Job_Postings',
          command: () => navigate('/dashboard/job_postings')
        },
        {
          label: 'Placements',
          command: () => navigate('/dashboard/placements')
        },
        {
          label: 'Interview_Assistance',
          command: () => navigate('/dashboard/interview_assistance')
        },
      ]
    },
    {
      label: t('Fees'),
      icon: 'pi pi-wallet',
      items: [
        {
          label: 'Payment_Category',
          command: () => navigate('/dashboard/payment_category')
        },
        {
          label: 'Payment_Transactions',
          command: () => navigate('/dashboard/payment_transactions')
        },
        {
          label: 'Student_Fees',
          command: () => navigate('/dashboard/student_fees')
        },
      ]
    },
    {
      label: t('Schedule'),
      icon: 'pi pi-calendar',
      items: [
        {
          label: 'Attendance',
          command: () => navigate('/dashboard/attendance')
        },
        {
      label: 'Notifications',
      command: () => navigate('/dashboard/notifications')
    }
      ]
    },
    { label: t('Reports'), icon: 'pi pi-chart-bar', command: () => navigate('/dashboard/reports') }
  ];

  const start = (
    <img
      alt="logo"
      src="https://primefaces.org/cdn/primereact/images/logo.png"
      className="h-[32px] w-auto mr-5 ml-2 cursor-pointer transition-all hover:scale-105"
      style={{ objectFit: 'contain' }}
      onClick={() => navigate('/dashboard')}
    />
  );

  const end = (
    <div className="flex align-items-center gap-3 pr-3">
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

  return (
    <Menubar
      model={items}
      start={start}
      end={end}
      className="px-4 py-2 bg-[#121212] border-none"
      pt={{
        root: { style: { borderBottom: '1px solid #2e2e2e', borderRadius: '0' } }
      }}
    />
  );
}





