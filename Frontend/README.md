training-placement-app/
│
├── public/
│   ├── logo.png
│   └── favicon.ico
│
├── src/
│
│   ├── App.tsx
|   |-- App.css
│   ├── router.tsx
|   |-- index.css
│   └── main.tsx
│
│   ├── layout/                      # Global layout
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── Layout.tsx
│
│   ├── shared/                     # Reusable across features
│   │
│   ├── components/
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── ConfirmDialog.tsx
│   │   ├── SearchBar.tsx
│   │   └── ErrorBoundary.tsx
│   │
│   ├── hooks/
│   │   ├── useApi.ts
│   │   └── useDebounce.ts
│   │
│   ├── utils/
│   │   ├── dateUtils.ts
│   │   ├── validation.ts
│   │   ├── formatters.ts
│   │   └── constants.ts
│
│   ├── styles/
│   │   ├── variables.css
│   │   └── theme.css
│
│   ├── config/
│   │   └── env.ts                  # API URLs & env config
│
│   ├── services/
│   │   └── api.ts                  # Axios base config only
│
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── NotificationContext.tsx
│
│   └── features/                  
│
│       ├── students/
│       │   ├── pages/
│       │   │   ├── Students.tsx
│       │   │   ├── StudentForm.tsx
│       │   │   └── StudentDetails.tsx
│       │   ├── studentService.ts
│       │   ├── useStudents.ts
│       │   └── Student.model.ts
│
│       ├── training/
│       │   ├── pages/
│       │   │   ├── Training.tsx
│       │   │   ├── CourseList.tsx
│       │   │   ├── CourseForm.tsx
│       │   │   ├── BatchList.tsx
│       │   │   └── Attendance.tsx
│       │   ├── trainingService.ts
│       │   ├── useCourses.ts
│       │   ├── Course.model.ts
│       │   └── Batch.model.ts
│
│       ├── placement/
│       │   ├── pages/
│       │   │   ├── Placement.tsx
│       │   │   ├── CompanyList.tsx
│       │   │   ├── DriveManagement.tsx
│       │   │   ├── Applications.tsx
│       │   │   └── PlacementStats.tsx
│       │   ├── placementService.ts
│       │   ├── usePlacements.ts
│       │   └── Company.model.ts
│
│       ├── fees/
│       │   ├── pages/
│       │   │   ├── Fees.tsx
│       │   │   ├── FeeStructure.tsx
│       │   │   ├── PaymentCollection.tsx
│       │   │   └── FeeReports.tsx
│       │   ├── feeService.ts
│       │   ├── useFees.ts
│       │   └── Fee.model.ts
│
│       ├── schedule/
│       │   ├── pages/
│       │   │   ├── Schedule.tsx
│       │   │   ├── ClassSchedule.tsx
│       │   │   ├── ExamSchedule.tsx
│       │   │   └── InterviewSchedule.tsx
│       │   ├── scheduleService.ts
│       │   └── Schedule.model.ts
│
│       ├── reports/
│       │   ├── pages/
│       │   │   ├── Reports.tsx
│       │   │   ├── StudentReports.tsx
│       │   │   ├── PlacementReports.tsx
│       │   │   ├── FeeReports.tsx
│       │   │   └── CustomReports.tsx
│       └── reportService.ts
│
│       └── auth/
│           ├── pages/Login.tsx
│           ├── pages/Register.tsx
│           ├── authService.ts
│           └── useAuth.ts
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
