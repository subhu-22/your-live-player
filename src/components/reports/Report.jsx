import React, { useState, useMemo } from 'react';
import {
  Search,
  Menu,
  LogOut,
  Stethoscope,
  Heart,
  User,
  FileText,
  ClipboardList
} from 'lucide-react';

/**
 * Full Report.jsx - All data + components included
 *
 * - Uses bg-primary / dark:bg-secondary tokens (requires your tailwind.config.js update)
 * - Accessible checkbox pattern (hidden <input> + visible styled div)
 * - No useState initial value undefined issues (initialPatients included)
 */

/* -------------------- Data -------------------- */
const reportData = [
  { label: "Cardiovascular*", value: 90, color: 'bg-fuchsia-600' },
  { label: "Are you using your reliever inhaler more than usual?", value: 75, color: 'bg-fuchsia-600' },
  { label: "General appearance*", value: 65, color: 'bg-fuchsia-600' },
  { label: "Have you had cold symptoms recently?", value: 55, color: 'bg-fuchsia-600' },
  { label: "Gastrointestinal", value: 45, color: 'bg-fuchsia-600' },
  { label: "Head/Neck", value: 35, color: 'bg-fuchsia-600' },
  { label: "Do you feel you have less energy now than you did 2 or 3 years ago?", value: 30, color: 'bg-fuchsia-600' },
  { label: "Do you feel tightness or discomfort in your chest?", value: 25, color: 'bg-fuchsia-600' },
  { label: "Does your COPD prevent you from...", value: 20, color: 'bg-fuchsia-600' },
];

const initialPatients = [
  { id: 1, name: 'John Smith', details: '67y | MALE', type: 'Patient', icon: User, selected: true, prominent: true  },
  { id: 2, name: 'Asthma Management Case', details: '35y | MALE', type: 'Case', icon: ClipboardList, selected: false, prominent: true },
  { id: 3, name: 'Asthma Management Case', details: '35y | MALE', type: 'Case', icon: ClipboardList, selected: false, prominent: true },

];

const summaryMetricsData = [
  { label: "Avg. Risk Score", icon: Heart, color: "text-red-400", value: "58%" },
  { label: "High Priority Cases", icon: ClipboardList, color: "text-yellow-400", value: "3" },
  { label: "Avg. Age", icon: User, color: "text-teal-400", value: "45.5y" },
];

/* -------------------- Components -------------------- */

/** Accessible checkbox: hidden input + visible square */
const Checkbox = ({ checked, onChange, id }) => {
  return (
    <label htmlFor={id} className="inline-flex items-center cursor-pointer select-none">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
        aria-hidden="true"
      />
      <div
        aria-hidden
        className={`w-5 h-5 rounded-md flex items-center justify-center border-2 transition
          ${checked ? 'bg-white text-primary border-primary' : 'bg-transparent border-slate-400 dark:border-slate-300'}`}
      >
        {checked ? (
          /* small check SVG that inherits currentColor */
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : null}
      </div>
    </label>
  );
};

// side cases
const PatientCard = ({ patient, onToggle }) => {
  const id = `patient-${patient.id}`;
  const isSelected = !!patient.selected;

  return (
    <div
      onClick={() => onToggle(patient.id)}
      className={`flex items-center ml-2 mt-4 p-4 rounded-xl ring-2 ring-fuchsia-200 cursor-pointer transition-all duration-150 gap-3
        ${isSelected 
          ? "ring-2 ring-cyan-500 dark:ring-cyan-400 bg-cyan-400 dark:bg-cyan-500" 
          : "hover:bg-slate-50 dark:hover:bg-slate-800"
        }`}
    >
      {/* Checkbox (stop parent click) */}
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox 
          checked={isSelected} 
          onChange={() => onToggle(patient.id)} 
          id={id} 
        />
      </div>

      {/* Prominent icon section stays same */}
      {patient.prominent && (
        <div className="mr-2 p-2 rounded-full bg-fuchsia-200 dark:bg-white text-fuchsia-500">
          <patient.icon size={18} />
        </div>
      )}

      {/* Text */}
      <div className="flex flex-col min-w-0">
        <span className="text-sm font-medium text-slate-600 dark:text-slate-100">
          {patient.name}
        </span>

        {patient.details && (
          <span className="text-xs text-slate-500 dark:text-slate-300 truncate">
            {patient.details}
          </span>
        )}
      </div>
    </div>
  );
};

// top cards
const MetricCard = ({ label, value, icon: Icon }) => (
  <div
    className="
      group flex items-center p-4 
      bg-white dark:bg-cyan-500/10 
      border border-cyan-500/20 
      rounded-xl shadow-md min-w-[150px] flex-grow
      transition-all duration-300 
      hover:shadow-cyan-500/40 hover:scale-[1.03]
    "
  >
    {/* Icon Circle */}
    <div
      className="
        p-3 rounded-full 
        bg-cyan-600/20 dark:bg-cyan-500/30 
        text-cyan-700 dark:text-cyan-300
        transition-colors duration-300 
        group-hover:bg-cyan-600 group-hover:text-white
      "
    >
      <Icon size={20} />
    </div>

    {/* Text */}
    <div className="ml-4">
      <div className="text-xl font-bold text-cyan-700 dark:text-cyan-300">
        {value}
      </div>
      <div className="text-xs text-cyan-600 dark:text-cyan-400 font-medium">
        {label}
      </div>
    </div>
  </div>
);



const HorizontalBarChart = ({ label, value, color }) => {
  const maxWidth = 95;
  const widthPercentage = (value / 100) * maxWidth;

  return (
    <div className="flex items-center py-2">
      {/* Y-axis label + tick line container */}
      <div className="w-1/3 pr-4 flex items-center min-w-[160px] text-sm text-slate-600 dark:text-slate-300">
        <span className="text-right flex-grow">{label}</span>

        {/* Tick line */}
        <div className="w-1 h-6 bg-slate-400 dark:bg-slate-600 ml-2"></div>
      </div>

      {/* Bar container */}
      <div className="w-2/3 flex items-center h-6">
        <div
          style={{ width: `${widthPercentage}%` }}
          className={`relative group h-4 rounded-full ${color} shadow cursor-pointer`}
        >
          {/* Tooltip */}
          <div
            className="
              absolute left-1/2 -translate-x-1/2 -top-8
              bg-slate-800 dark:bg-primary text-white text-xs font-medium
              px-2.5 py-1.5 rounded-md shadow-lg
              opacity-0 group-hover:opacity-100
              translate-y-1 group-hover:translate-y-0
              transition-all duration-200
              whitespace-nowrap pointer-events-none
            "
          >
            {value}%
          </div>
        </div>
      </div>
    </div>
  );
};


const HorizontalBarXAxis = () => {
  return (
    <div className="w-full flex justify-end mt-3">
      <div className="w-2/3">
        {/* Line */}
        <div className="h-[1px] bg-slate-300 dark:bg-slate-600"></div>

        {/* Tick numbers */}
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-1">
          <span>0</span>
          <span>20</span>
          <span>40</span>
          <span>60</span>
          <span>80</span>
          <span>100</span>
        </div>
      </div>
    </div>
  );
};
const HorizontalBarChartWithAxes = ({ data }) => {
  return (
    <div className="flex flex-col p-6">
      {/* Bars with Y-axis labels */}
      <div className="space-y-2">
        {data.map((item, idx) => (
          <HorizontalBarChart key={idx} {...item} />
        ))}
      </div>

      {/* X-axis below */}
      <HorizontalBarXAxis />
    </div>
  );
};


const PhysicalReport = ({ data }) => {
  return (
    <div className="p-6">
      <div className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-4">
        Top results — Physical
      </div>

      <HorizontalBarChartWithAxes data={data} />
    </div>
  );
};



/* -------------------- Main Report -------------------- */

const Report = () => {
  const tabs = ["Physical", "Lab Test Imaging", "Diagnosis", "Medication", "Management Referral"];
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [patients, setPatients] = useState(initialPatients);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedCount = useMemo(() => patients.filter(p => p.selected).length, [patients]);

  const handleToggle = (id) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, selected: !p.selected } : p));
  };

  const handleSelectAll = () => setPatients(prev => prev.map(p => ({ ...p, selected: true })));
  const handleClear = () => setPatients(prev => prev.map(p => ({ ...p, selected: false })));

  const filteredPatients = useMemo(() => {
    if (!searchQuery) return patients;  
    return patients.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.details.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [patients, searchQuery]);

  return (
    <div className="min-h-screen font-sans bg-card-surface dark:bg-slate-900 text-slate-900 dark:text-slate-100">

  {/* Full-width fluid container */}
  <div className="w-full p-8">

    {/* Header */}
    <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6">
      <div>
        <h1 className="font-bold text-2xl sm:text-3xl text-primary dark:text-secondary">Analysis</h1>
        <p className="text-gray-600 dark:text-white">
          Patient snapshot & insights
        </p>
    
      </div>

      <div className="flex items-center gap-3 mt-4 md:mt-0">
        {/* Add header actions/buttons here if needed */}
      </div>
    </header>

    {/* Main content */}
    <div className="flex flex-col lg:flex-row gap-6">

      {/* Sidebar */}
      <aside className="lg:w-1/4 w-full p-4 rounded-xl bg-white dark:bg-slate-800 shadow">
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patients..."
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
          /> 
        </div>

        <div className="flex justify-between items-center text-sm mb-4 text-slate-600 dark:text-slate-400">
          <span className="font-medium">Selected: {selectedCount}</span>
          <div className="flex space-x-3">
            <button onClick={handleSelectAll} className="text-primary">Select all</button>
            <button onClick={handleClear} className="text-slate-500">Clear</button>
          </div>
        </div>

        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2 pb-4">
          {filteredPatients.map(patient => (
            <PatientCard key={patient.id} patient={patient} onToggle={handleToggle} />
          ))}
        </div>
      </aside>

      {/* Main Panel */}
      <main className="lg:w-3/4 w-full space-y-6">

        {/* Metric Cards */}
        <div className="flex flex-wrap gap-4">
          {summaryMetricsData.map(m => <MetricCard key={m.label} {...m} />)}
          <MetricCard label="Patients Selected" value={selectedCount.toString()} icon={User} color="text-primary" />
        </div>

        {/* Tabs & Content */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow overflow-hidden">

          {/* Tabs */}
          <div className="flex flex-wrap p-4 border-b border-slate-100 dark:border-white gap-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition
                  ${activeTab === tab 
                    ? 'bg-primary text-white shadow' 
                    : 'text-slate-5 00 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-700'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'Physical' && <PhysicalReport data={reportData} />}

          {activeTab === 'Lab Test Imaging' && (
            <div className="p-6">
              <h2 className="text-lg font-semibold">Lab Test & Imaging</h2>
              <div className="mt-4">
                <div className="p-4 bg-slate-700 rounded-xl border border-red-500/20 text-white">
                  Lab summary placeholder.
                </div>
              </div>
            </div>
          )}

          {activeTab !== 'Physical' && activeTab !== 'Lab Test Imaging' && (
            <div className="p-6 text-slate-500 dark:text-slate-400">
              Content for {activeTab} goes here.
            </div>
          )}

        </div>

      </main>

    </div>
  </div>
</div>

  );
};

export default Report;
