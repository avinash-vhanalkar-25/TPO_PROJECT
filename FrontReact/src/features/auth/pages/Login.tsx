import React, { useState, useEffect, useRef } from 'react';

const QUALIFICATION_OPTIONS: {id: string, name: string}[] = [];

const CATEGORY_OPTIONS: {id: string, name: string}[] = [];

const REFERENCE_OPTIONS: {id: string, name: string}[] = [];

// Unified Searchable Dropdown
function SearchableDropdown({
  options,
  value,
  onChange,
  placeholder = "Select...",
  required = false,
  name,
  error
}: {
  options: { id: string | number; name: string }[];
  value: string;
  onChange: (e: any) => void;
  placeholder?: string;
  required?: boolean;
  name: string;
  error?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt =>
    opt.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedOption = options.find(opt => String(opt.id) === String(value));

  const handleSelect = (id: string | number) => {
    onChange({ target: { name, value: String(id) } });
    setIsOpen(false);
    setSearchTerm('');
  };

  const selectCls = `w-full h-[38px] pl-3 pr-8 appearance-none bg-[#121212] border ${error ? 'border-red-500' : 'border-[#2e2e2e]'} rounded-md text-xs focus:outline-none focus:border-[#bd57d9] focus:ring-1 focus:ring-[#bd57d9] transition-colors cursor-pointer flex items-center relative`;

  return (
    <div className="relative" ref={wrapperRef}>
      {/* Clickable Dropdown Trigger */}
      <div
        className={selectCls}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`truncate block w-full text-left ${selectedOption ? 'text-white' : 'text-gray-500'}`}>
          {selectedOption ? selectedOption.name : placeholder}
        </span>
        {/* User requested a search icon button here instead of chevron */}
        <i
          className={`pi pi-search text-gray-400 pointer-events-none text-[10px] transition-transform ${isOpen ? 'rotate-90' : ''
            } absolute right-3 top-1/2 -translate-y-1/2`}
        />
      </div>

      {/* Popover Content */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-[#121212] border border-[#2e2e2e] rounded-md shadow-lg overflow-hidden">
          <div className="p-2 border-b border-[#2e2e2e]">
            <div className="relative">
              <i className="pi pi-search absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-[10px]" />
              <input
                type="text"
                className="w-full h-[30px] pl-7 pr-2 bg-[#1a1a1a] border border-[#2e2e2e] rounded text-white text-xs focus:outline-none focus:border-[#bd57d9]"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
          </div>
          <div className="max-h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-[#2e2e2e] scrollbar-track-transparent">
            {filteredOptions.length > 0 && (
              filteredOptions.map(opt => (
                <div
                  key={String(opt.id) + opt.name}
                  className={`px-3 py-2 text-xs cursor-pointer hover:bg-[#bd57d9]/20 hover:text-[#bd57d9] transition-colors ${String(opt.id) === String(value) ? 'bg-[#bd57d9]/30 text-[#bd57d9]' : 'text-gray-300'
                    }`}
                  onClick={() => handleSelect(opt.id)}
                >
                  {opt.name}
                </div>
              ))
            )}
          </div>
        </div>
      )}
      {error && <span className="text-red-500 text-[10px] absolute top-full left-0 mt-[2px]">{error}</span>}
    </div>
  );
}

const STEPS_LIST = ['Personal Information', 'Education Details', 'Address'];

export default function Login() {
  const [isLogin, setIsLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    first_name: '', last_name: '', email: '', user_name: '',
    password: '', confirm_password: '',
    gender: '', phone_num: '', parent_cont_number: '',
    qualification: '', enrollment_category: '', exp_in_years: '', passout_year: '',
    state: '', district: '', village: '', reference_id: '',
  });

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrs = { ...prev };
        delete newErrs[name];
        return newErrs;
      });
    }
  };

  const validateLogin = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (step === 0) {
      if (!formData.first_name) newErrors.first_name = "First name is required";
      if (!formData.last_name) newErrors.last_name = "Last name is required";
      if (!formData.user_name) newErrors.user_name = "Username is required";
      if (!formData.email) {
        newErrors.email = "Email is required";
      } else if (!emailRegex.test(formData.email)) {
        newErrors.email = "Invalid email format";
      }
      if (!formData.phone_num) newErrors.phone_num = "Phone number is required";
      if (!formData.gender) newErrors.gender = "Gender is required";
    }

    if (step === 1) {
      if (!formData.password) newErrors.password = "Password is required";
      if (!formData.confirm_password) {
        newErrors.confirm_password = "Confirmation is required";
      } else if (formData.password !== formData.confirm_password) {
        newErrors.confirm_password = "Passwords do not match";
      }
      if (!formData.qualification) newErrors.qualification = "Qualification is required";
      if (!formData.enrollment_category) newErrors.enrollment_category = "Category is required";
      if (!formData.passout_year) newErrors.passout_year = "Passout year is required";
    }

    if (step === 2) {
      if (!formData.state) newErrors.state = "State is required";
      if (!formData.district) newErrors.district = "District is required";
      if (!formData.village) newErrors.village = "Village/City is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      if (currentStep < STEPS_LIST.length - 1) setCurrentStep(s => s + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(s => s - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      if (validateLogin()) {
        console.log("Login form data submitted:", formData);
        alert("Login successful! Check console for data.");
      }
    } else {
      if (validateStep(currentStep)) {
        console.log("Signup form data submitted:", formData);
        alert("Signup successful! Check console for data.");
      }
    }
  };

  const bgStyle = {
    backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')"
  };

  const labelCls = "text-xs font-bold text-white tracking-wide";

  const renderInput = (label: string, name: string, type: string = 'text', required: boolean = false) => {
    const error = errors[name];
    const inputCls = `w-full h-[38px] px-3 bg-[#121212] border ${error ? 'border-red-500' : 'border-[#2e2e2e]'} rounded-md text-white text-xs placeholder-gray-500 focus:outline-none focus:border-[#bd57d9] focus:ring-1 focus:ring-[#bd57d9] transition-colors`;
    
    return (
      <div className="flex flex-col gap-1 relative mb-5">
        <label className={labelCls}>{label} {required && <span className="text-rose-500">*</span>}</label>
        <input
          type={type}
          name={name}
          // @ts-ignore
          value={formData[name]}
          onChange={handleInputChange}
          className={inputCls}
          placeholder={`Enter ${label.toLowerCase()}`}
        />
        {error && <span className="text-red-500 text-[10px] absolute top-full left-0 mt-[2px]">{error}</span>}
      </div>
    );
  };

  const renderPassword = (label: string, name: string) => {
    const error = errors[name];
    const inputCls = `w-full h-[38px] px-3 bg-[#121212] border ${error ? 'border-red-500' : 'border-[#2e2e2e]'} rounded-md text-white text-xs placeholder-gray-500 focus:outline-none focus:border-[#bd57d9] focus:ring-1 focus:ring-[#bd57d9] transition-colors`;
    
    return (
      <div className="flex flex-col gap-1 relative mb-5">
        <label className={labelCls}>{label} <span className="text-rose-500">*</span></label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name={name}
            // @ts-ignore
            value={formData[name]}
            onChange={handleInputChange}
            className={`${inputCls} pr-10`}
            placeholder="Enter password"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors focus:outline-none"
            tabIndex={-1}
          >
            <i className={`pi ${showPassword ? 'pi-eye-slash' : 'pi-eye'} text-xs`}></i>
          </button>
        </div>
        {error && <span className="text-red-500 text-[10px] absolute top-full left-0 mt-[2px]">{error}</span>}
      </div>
    );
  };

  const renderSelect = (label: string, name: string, options: { id: string, name: string }[], required: boolean = false) => {
    const error = errors[name];
    return (
      <div className="flex flex-col gap-1 relative mb-5">
        <label className={labelCls}>{label} {required && <span className="text-rose-500">*</span>}</label>
        <SearchableDropdown
          options={options}
          // @ts-ignore
          value={formData[name as keyof typeof formData] as string}
          onChange={handleInputChange}
          placeholder="Select..."
          required={required}
          name={name}
          error={error}
        />
      </div>
    );
  };

  const renderSimpleSelect = (label: string, name: string, optionsList: string[], required: boolean = false) => {
    return renderSelect(label, name, optionsList.map(opt => ({ id: opt, name: opt })), required);
  };

  if (isLogin) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center relative font-sans" style={bgStyle}>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 w-full max-w-[400px] bg-black/40 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl">
          <div className="flex justify-center mb-4">
            <div className="text-[#bd57d9]">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
          </div>
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white tracking-wide">Sign In</h1>
            <p className="text-gray-300 text-sm mt-2 font-medium">Sign in to access your account</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {renderInput('Email', 'email', 'email', true)}
            {renderPassword('Password', 'password')}
            <div className="pt-2">
              <button type="submit" className="w-full h-[40px] bg-[#be52d6] hover:bg-[#a844be] text-white font-medium rounded-md transition-colors relative flex items-center justify-center shadow-lg">
                <i className="pi pi-sign-in absolute left-4 text-sm"></i>
                <span className="text-sm tracking-wide">Sign In</span>
              </button>
            </div>
          </form>
          <div className="mt-6 text-center text-xs text-gray-300 font-medium">
            Don't have an account?{' '}
            <button type="button" onClick={() => { setIsLogin(false); setCurrentStep(0); setErrors({}); }} className="text-white hover:text-[#be52d6] transition-colors ml-1 font-semibold">
              Sign up
            </button>
          </div>
        </div>
      </div>
    );
  }

  const Stepper = () => (
    <div className="flex items-start justify-center mb-6 select-none w-full">
      {STEPS_LIST.map((label, idx) => {
        const isCompleted = idx < currentStep;
        const isActive = idx === currentStep;
        return (
          <React.Fragment key={idx}>
            <div className="flex flex-col items-center gap-1" style={{ minWidth: 80 }}>
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300
                  ${isCompleted ? 'bg-[#bd57d9] border-[#bd57d9] text-white' :
                    isActive ? 'bg-transparent border-[#bd57d9] text-[#bd57d9]' :
                      'bg-transparent border-[#444] text-[#666]'}`}
              >
                {isCompleted ? <i className="pi pi-check text-xs" /> : idx + 1}
              </div>
              <span className={`text-[10px] font-semibold tracking-wide text-center leading-tight
                ${isActive ? 'text-[#bd57d9]' : isCompleted ? 'text-white' : 'text-[#555]'}`}>
                {label}
              </span>
            </div>
            {idx < STEPS_LIST.length - 1 && (
              <div className={`w-24 h-[2px] mt-[18px] mx-1 transition-all duration-300 ${idx < currentStep ? 'bg-[#bd57d9]' : 'bg-[#2e2e2e]'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  const isLastStep = currentStep === STEPS_LIST.length - 1;

  const renderStepContent = () => {
    if (currentStep === 0) {
      return (
        <div className="grid grid-cols-3 gap-x-4 gap-y-4 pb-4">
          {renderInput('First Name', 'first_name', 'text', true)}
          {renderInput('Last Name', 'last_name', 'text', true)}
          {renderInput('Username', 'user_name', 'text', true)}
          {renderInput('Email Address', 'email', 'email', true)}
          {renderInput('Phone Number', 'phone_num', 'tel', true)}
          {renderInput('Parent Contact', 'parent_cont_number', 'tel', false)}
          {renderSimpleSelect('Gender', 'gender', ['Male', 'Female', 'Other'], true)}
        </div>
      );
    }

    if (currentStep === 1) {
      return (
        <div className="grid grid-cols-3 gap-x-4 gap-y-4 pb-4">
          {renderPassword('Password', 'password')}
          {renderPassword('Confirm Password', 'confirm_password')}
          {renderSelect('Qualification', 'qualification', QUALIFICATION_OPTIONS, true)}
          {renderSelect('Category', 'enrollment_category', CATEGORY_OPTIONS, true)}
          {renderInput('Experience (Years)', 'exp_in_years', 'number', false)}
          {renderSimpleSelect('Passout Year', 'passout_year', [], true)}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-3 gap-x-4 gap-y-4 pb-4">
        {renderSimpleSelect('State', 'state', [], true)}
        {renderSimpleSelect('District', 'district', [], true)}
        {renderInput('Village / City', 'village', 'text', true)}
        {renderSelect('Reference User', 'reference_id', REFERENCE_OPTIONS, false)}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-2 sm:p-4 bg-cover bg-center relative font-sans" style={bgStyle}>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 w-full max-w-3xl bg-black/40 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-5">
          <div className="text-[#bd57d9] mb-2">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-white tracking-wide">Create an Account</h1>
          <p className="text-gray-300 text-xs mt-1 font-medium">Join us to get started with your journey.</p>
        </div>
        <Stepper />
        <div className="mb-4 px-1">
          <p className="text-[#bd57d9] text-xs font-semibold uppercase tracking-widest">
            Step {currentStep + 1} — {STEPS_LIST[currentStep]}
          </p>
          <div className="h-[1px] bg-[#2e2e2e] mt-2" />
        </div>
        <form onSubmit={isLastStep ? handleSubmit : handleNext}>
          {renderStepContent()}
          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="flex items-center gap-2 h-[38px] px-5 rounded-md border border-[#2e2e2e] text-white text-xs font-semibold hover:border-[#bd57d9] hover:text-[#bd57d9] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <i className="pi pi-arrow-left text-[11px]" /> Back
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 h-[38px] px-6 bg-[#be52d6] hover:bg-[#a844be] text-white text-xs font-semibold rounded-md transition-colors shadow-lg"
            >
              {isLastStep ? (
                <><i className="pi pi-check text-[11px]" /> Create Account</>
              ) : (
                <React.Fragment>Next <i className="pi pi-arrow-right text-[11px]" /></React.Fragment>
              )}
            </button>
          </div>
        </form>
        <div className="mt-5 text-center text-xs text-gray-300 font-medium">
          Already have an account?{' '}
          <button type="button" onClick={() => { setIsLogin(true); setErrors({}); }} className="text-white hover:text-[#be52d6] transition-colors ml-1 font-semibold">
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}