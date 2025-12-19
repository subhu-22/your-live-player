// src/admin/components/dashboard/charts.jsx
import React,  { useState, useMemo } from 'react';
import { Box, Typography, Grid, Paper, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';
import { Activity, Monitor } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
    PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, ScatterChart,
    Scatter,
    ZAxis,

} from 'recharts';

// --- 1. Static Data (Chart & Misc Metrics) ---

// Data for Month-wise Registration (Bar Chart)
const CATEGORIES = [
    "All categories",
    "Cardiology",
    "Neurology",
    "Pulmonology",
    "Endocrinology",
    "Nephrology",
    "Ophthalmology",
    "Orthopedics",
    "Oncology",
];

const activeUsersData = [
    { month: 'Jan', 'This Period': 0, 'Previous Period': 0 },
    { month: 'Feb', 'This Period': 0, 'Previous Period': 0 },
    { month: 'March', 'This Period': 0, 'Previous Period': 0 },
    { month: 'Apr', 'This Period': 0, 'Previous Period': 0 },
    { month: 'May', 'This Period': 0, 'Previous Period': 0 },
    { month: 'June', 'This Period': 0, 'Previous Period': 0 },
    { month: 'July', 'This Period': 0, 'Previous Period': 0 },
    { month: 'Aug', 'This Period': 0, 'Previous Period': 0 },
    { month: 'Sep', 'This Period': 0, 'Previous Period': 0 },
    // Data points to mimic the sudden spike from the image
    { month: 'Oct', 'This Period': 0, 'Previous Period': 0 },
    { month: 'Nov', 'This Period': 7.3, 'Previous Period': 0 },
    { month: 'Dec', 'This Period': 5.0, 'Previous Period': 0 },
];
// Dummy data for the Visits per Case chart (replace with your actual data)
const visitsData = [
  { name: 'John Smith', 'Visit Count': 180 },
  { name: 'Jane Doe', 'Visit Count': 120 },
  { name: 'Alice Johnson', 'Visit Count': 90 },
  { name: 'Bob Williams', 'Visit Count': 50 },
  // Add more data as needed
];

const PERIOD_OPTIONS = ["Year", "Quarter", "Month", "Week"];

const CustomBarChartWithDropdown = () => {
    const [selectedCategory, setSelectedCategory] = useState("All categories");

    const handleCategoryChange = (event) => {
        setSelectedCategory(event.target.value);
    };

    // Styling for the select box itself to match the image's 'All categories' button/select
    // We keep the header structure for placing the dropdown correctly.
    const headerContainerStyle = {
        display: 'flex',
        justifyContent: 'space-between', // Align dropdown to the right
        alignItems: 'center',
        marginBottom: '30px',
        padding: '0 20px', // Add horizontal padding for dropdown alignment
        // marginTop: '-20px', // Pull the dropdown up to cover the default top padding of the chart wrapper
    };
    const selectStyle = {
        background: '#374151', 
        color: '#fff',
        padding: '5px 10px',
        borderRadius: '6px',
        border: '1px solid #4B5563', 
        WebkitAppearance: 'none', 
        MozAppearance: 'none', 
        appearance: 'none', 
        cursor: 'pointer',
    };

      // Style for the title text (optional, to match the rest of the dashboard titles)
    const titleStyle = {
        fontSize: '1.25rem', // text-xl
        fontWeight: '500', // font-medium
        color: '#1f2937', // dark text color
    };
    
    // We remove the dropdownStyle wrapper, letting the parent control the background.
    // We add a minimal dark wrapper around the chart itself to match the visual boundary.



    return (
        <div>
            {/* Header only contains the dropdown, aligned right */}
            <div style={headerContainerStyle}>

                 {/* 1. Title (Left Side) */}
                <h3 style={titleStyle}>
                    Case Completion Rates
                </h3>
                <select 
                    value={selectedCategory} 
                    onChange={handleCategoryChange}
                    style={selectStyle}
                >
                    {CATEGORIES.map((category) => (
                        <option 
                            key={category} 
                            value={category}
                        >
                            {category}
                        </option>
                    ))}
                </select>
            </div>
            
            {/* --- Bar Chart Component --- */}
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={caseCompletionData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" /> 
                    
                    <XAxis 
                        dataKey="category" 
                        stroke="#6b7280" 
                        tickLine={false}
                        axisLine={false}
                    /> 
                    
                    <YAxis 
                        stroke="#6b7280" 
                        domain={[0, 1]} 
                        tickCount={5}
                        axisLine={false}
                        tickFormatter={(value) => `${(value * 100).toFixed(0)}%`} // Format Y-axis as percentage
                    /> 
                    {/* ✅ TOOLTIP ADDED HERE */}
                    <Tooltip 
                        // Style for the tooltip box itself
                        contentStyle={{ 
                            background: '#374151', // Dark background
                            border: '1px solid #4B5563', 
                            borderRadius: '8px',
                        }}
                        // Style for the text inside the tooltip
                        labelStyle={{ 
                            color: '#fff', // White label text
                            fontWeight: 'bold'
                        }}
                        itemStyle={{
                            color: '#fff' // White item value text
                        }}
                        // Custom formatter to show the rate as a percentage
                        formatter={(value, name, props) => [`${(value * 100).toFixed(1)}%`, name]}
                    />
                    <Bar
                        dataKey="completionRate"
                        name="Completion Rate"
                        fill="#00999e" 
                        maxBarSize={500}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

const CaseStatusPieChart = () => {
    // 🛑 FIX: The data array was missing. It must be defined here for the chart to render.
    const caseStatusData = [
        { name: "In Progress", value: 45 },
        { name: "Completed", value: 120 },
        { name: "Upcoming", value: 30 },
        { name: "Cancelled", value: 15 },
    ];
    
    // Check if the window object exists before accessing innerWidth
    const isSmallScreen = typeof window !== 'undefined' && window.innerWidth < 600;

    return (
        // Set height to be responsive but ensure a minimum height
        <ResponsiveContainer width="100%" height="90%" minHeight={300}> 
            <PieChart margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>

                {/* --- Gradients --- */}
                <defs>
                    {/* Re-define gradient fills needed by the Cells */}
                    <linearGradient id="gradProgress"  x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#22D3EE" /><stop offset="100%" stopColor="#06B6D4" /></linearGradient>
                    <linearGradient id="gradCompleted" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0E7490" /><stop offset="100%" stopColor="#14B8A6" /></linearGradient>
                    <linearGradient id="gradUpcoming"  x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#008e93" /><stop offset="100%" stopColor="#60A5FA" /></linearGradient>
                    <linearGradient id="gradCancelled" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#67E8F9" /><stop offset="100%" stopColor="#94A3B8" /></linearGradient>
                </defs>

                {/* --- Pie / Donut Chart --- */}
                <Pie
                    data={caseStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={120}
                    paddingAngle={3}
                    dataKey="value"
                    // We remove the long label function for better mobile responsiveness
                    label={({ name, percent }) => isSmallScreen ? null : `${(percent * 100).toFixed(0)}%`} 
                    labelLine={false}
                >
                    {/* Map data to cells for consistent fill colors */}
                    <Cell key={`cell-0`} fill="url(#gradProgress)" />
                    <Cell key={`cell-1`} fill="url(#gradCompleted)" />
                    <Cell key={`cell-2`} fill="url(#gradUpcoming)" />
                    <Cell key={`cell-3`} fill="url(#gradCancelled)" />
                </Pie>

                <Tooltip
                    contentStyle={{ 
                        background: "#ffffff", 
                        border: "1px solid #4B5563", 
                        borderRadius: "8px", 
                        color: "#fff" 
                    }}
                />

                {/* Legend adjusted for responsiveness */}
                <Legend
                    layout="horizontal" // Horizontal layout for better small screen fit
                    verticalAlign="bottom"
                    align="center"
                    wrapperStyle={{ paddingTop: "20px" }}
                />
            </PieChart>
        </ResponsiveContainer>
    );
};

const ActiveUsersLineChart = () => {
    // State for the dropdown selection
    const [selectedPeriod, setSelectedPeriod] = useState("Year");

    const handlePeriodChange = (event) => {
        setSelectedPeriod(event.target.value);
    };

    // Styling for the select box itself
    const selectStyle = {
        background: '#374151', 
        color: 'white', 
        padding: '5px 10px',
        borderRadius: '6px',
        border: '1px solid #d1d5db', // Light gray border
        WebkitAppearance: 'none', 
        MozAppearance: 'none', 
        appearance: 'none',
        cursor: 'pointer',
    };

    const headerContainerStyle = {
        display: 'flex',
        justifyContent: 'space-between', // Align dropdown to the right
        alignItems: 'center',
        marginBottom: '30px',
        padding: '0 20px',
    };
    
    // Style for the title text (optional, to match the rest of the dashboard titles)
    const titleStyle = {
        fontSize: '1.25rem', // text-xl
        fontWeight: '500', // font-medium
        color: '#1f2937', // dark text color
    };
    // Use the actual Active Users data
    const data = activeUsersData; 

    return (
        <div >
            {/* --- DROPDOWN (To match the top right of the Active Users image) --- */}
            <div style={headerContainerStyle}>
                {/* 1. Title (Left Side) */}
                <h3 style={titleStyle}>
                    Active Users
                </h3>
                
                <select 
                    value={selectedPeriod} 
                    onChange={handlePeriodChange}
                    style={selectStyle}
                >
                    {PERIOD_OPTIONS.map((period) => (
                        <option key={period} value={period}>
                            {period}
                        </option>
                    ))}
                </select>
            </div>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart 
                    data={data}
                    margin={{ top: 5, right: 30, left: -10, bottom: 5 }} // Adjusted left margin for Y-axis numbers
                >
                    {/* Grid lines updated for a light background */}
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" /> 
                    
                    {/* X-Axis: Months */}
                    <XAxis 
                        dataKey="month" 
                        stroke="#6b7280" 
                        tickLine={false}
                        axisLine={false}
                        padding={{ left: 15, right: 15 }} // Add padding to keep lines off the edges
                    /> 
                    
                    {/* Y-Axis: User Count (Domain based on data max 8) */}
                    <YAxis 
                        stroke="#6b7280" 
                        domain={[0, 8]} 
                        tickCount={5}
                        axisLine={false}
                        type="number"
                    /> 
                    
                    {/* Tooltip for showing data on hover */}
                    <Tooltip
                        contentStyle={{ background: '#fff', border: '1px solid #d1d5db', borderRadius: '4px', color: '#1f2937' }}
                        labelStyle={{ color: '#1f2937', fontWeight: 'bold' }}
                    />
                    
                    {/* Legend: Below the chart (as shown in image) */}
                    <Legend 
                        verticalAlign="bottom" 
                        align="center"
                        wrapperStyle={{ paddingTop: '20px' }}
                    />
                    
                    {/* The Line for "This Period" - Purple color from the image */}
                    <Line 
                        type="monotone" 
                        dataKey="This Period" 
                        name="This Period"
                        stroke="#00999e" //  color
                        strokeWidth={2}
                        dot={false} // Hide default dots for a cleaner look
                        activeDot={{ r: 4 }} 
                    />
                    
                    {/* The Line for "Previous Period" - Default color, keeping it low/zero as in the image */}
                    <Line 
                        type="monotone" 
                        dataKey="Previous Period" 
                        name="Previous Period"
                        stroke="#6b7280" // Gray color
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 4 }} 
                    />
                    
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 24 }, (_, i) => i);

/** color helper (same as you had) */
const getHeatColor = (value) => {
    if (value < 50) return "#94A3B8";
    if (value < 100) return "#67E8F9";
    if (value < 150) return "#00999e";
    if (value < 200) return "#3B82F6";
    return "#9b00cc";
};

// Sample data for a single bar (matching the initial image)
const caseCompletionData = [
    {
        category: 'Cardiology',
        completionRate: 1.0, // Represents 100%
    },
];

// prepare data with numeric x/y
const heatmapData = [];
dayLabels.forEach((day, y) => {
    hours.forEach((x) => {
        const value = Math.floor(Math.random() * 200);
        heatmapData.push({ x, y, value, fill: getHeatColor(value) });
    });
});

const HourlyHeatmapChart = () => {
    const [range, setRange] = useState("7"); // 7, 30, all

    // --- Generate full heatmap dataset ---
    const fullHeatmapData = useMemo(() => {
        return dayLabels.flatMap((day, yIndex) =>
            hours.map((hour) => {
                const value = Math.floor(Math.random() * 200);
                return {
                    x: hour,
                    y: yIndex,
                    day,
                    value,
                    fill: getHeatColor(value),
                };
            })
        );
    }, []);

    // --- Apply filter ---
    const heatmapData = useMemo(() => {
        if (range === "7") {
            return fullHeatmapData.slice(-7 * 24);
        }
        if (range === "30") {
            return fullHeatmapData.slice(-30 * 24);
        }
        return fullHeatmapData; // lifetime
    }, [range, fullHeatmapData]);

    return (
        <div className="w-full">

            {/* --- DROPDOWN FILTER --- */}
            <div className="mb-3">
                <label className="text-sm font-medium text-gray-700 dark:text-white">
                    Range:
                </label>
                <select
                    value={range}
                    onChange={(e) => setRange(e.target.value)}
                    className="ml-2 border px-2 py-1 rounded-md dark:bg-gray-700 dark:text-white"
                >
                    <option value="7">Last 7 Days</option>
                    <option value="30">Last 30 Days</option>
                    <option value="all">Lifetime</option>
                </select>
            </div>

            {/* --- YOUR ORIGINAL HEATMAP --- */}
            <ResponsiveContainer width="100%" height={300}>
                <ScatterChart margin={{ top: 20, right: 30, bottom: 50, left: 50 }}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis
                        type="number"
                        dataKey="x"
                        name="Hour"
                        ticks={hours}
                        domain={[0, 23]}
                        allowDecimals={false}
                    />

                    <YAxis
                        type="number"
                        dataKey="y"
                        name="Day"
                        domain={[0, dayLabels.length - 1]}
                        ticks={dayLabels.map((_, i) => i)}
                        tickFormatter={(idx) => dayLabels[idx]}
                    />

                    <Tooltip
                        formatter={(value) => [`${value}`, "Logins"]}
                        labelFormatter={() => null}
                    />

                    <Scatter
                        data={heatmapData}
                        shape={(props) => {
                            const size = 20;
                            const half = size / 2;
                            return (
                                <rect
                                    x={props.cx - half}
                                    y={props.cy - half}
                                    width={size}
                                    height={size}
                                    rx={4}
                                    fill={props.payload.fill}
                                />
                            );
                        }}
                    />
                </ScatterChart>
            </ResponsiveContainer>

        </div>
    );
};


// Options for the Top N filter
const TOP_N_OPTIONS = ['All', 5, 10, 20];

const VisitsPerCaseBarChart = () => {
  // State for the filters
  const [startDate, setStartDate] = useState("01-01-2025 05:30");
  const [endDate, setEndDate] = useState("01-01-2026 05:29");
  const [topN, setTopN] = useState('All');
  
  // Handlers for filter changes
  const handleStartDateChange = (e) => setStartDate(e.target.value);
  const handleEndDateChange = (e) => setEndDate(e.target.value);
  const handleTopNChange = (e) => setTopN(e.target.value);
  const handleApply = () => console.log('Applying filters:', { startDate, endDate, topN });
  const handleReset = () => {
    setStartDate("01-01-2025 05:30");
    setEndDate("01-01-2026 05:29");
    setTopN('All');
  };
  const handleLast30Days = () => {
    // Logic to calculate and set last 30 days date range
    console.log('Setting last 30 days range');
  };

  // Inline styles based on the provided image look and feel (light theme)
  const filterInputStyle = {
    padding: '8px',
    border: '1px solid #e5e7eb', // Light gray border
    borderRadius: '4px',
    marginRight: '8px',
    backgroundColor: '#fff',
    color: '#1f2937',
    fontSize: '0.875rem'
  };

  const buttonStyle = (isPrimary = false) => ({
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '0.875rem',
    marginRight: '8px',
    backgroundColor: isPrimary ? '#00999e' : '#f3f4f6', // Purple for Apply, Gray for others
    color: isPrimary ? '#fff' : '#1f2937',
  });

  const selectStyle = {
    ...filterInputStyle,
    width: '100px',
    WebkitAppearance: 'none',
    MozAppearance: 'none',
    appearance: 'none',
    cursor: 'pointer',
  };

  // Filtering data logic (Simplified for example)
  const dataToDisplay = visitsData.slice(0, topN === 'All' ? visitsData.length : parseInt(topN, 10));

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-full">
      {/* --- Chart Header and Filters --- */}
      <div style={{ marginBottom: '16px' }}>
        <h3 className="text-xl font-medium text-gray-900">
          Visits per case
        </h3>
        <p className="text-sm text-gray-500 mb-4">Filtered by time</p>

        {/* Filters Container */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
          
          <span className="text-sm font-medium text-gray-700">Start</span>
          <input 
            type="text" // Using text type to match the date-time format in the image
            value={startDate} 
            onChange={handleStartDateChange} 
            style={{...filterInputStyle, width: '150px'}} 
          />

          <span className="text-sm font-medium text-gray-700">End</span>
          <input 
            type="text" 
            value={endDate} 
            onChange={handleEndDateChange} 
            style={{...filterInputStyle, width: '150px'}} 
          />

          <span className="text-sm font-medium text-gray-700">Top N</span>
          <select 
            value={topN} 
            onChange={handleTopNChange} 
            style={selectStyle}
          >
            {TOP_N_OPTIONS.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>

          <button onClick={handleApply} style={buttonStyle(true)}>
            Apply
          </button>
          
          <button onClick={handleReset} style={buttonStyle(false)}>
            Reset
          </button>
          
          <button onClick={handleLast30Days} style={buttonStyle(false)}>
            Last 30 days
          </button>
        </div>
      </div>

      {/* --- Bar Chart Body --- */}
      <ResponsiveContainer width="100%" height={400}>
        <BarChart 
          data={dataToDisplay}
          margin={{ top: 10, right: 30, left: 0, bottom: 50 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
          
          <XAxis 
            dataKey="name" 
            stroke="#6b7280" 
            tickLine={false} 
            axisLine={false} 
            interval={0}
            angle={-45} // Tilt labels for long names
            textAnchor="end"
            height={60}
          />
          
          <YAxis 
            stroke="#6b7280" 
            axisLine={false} 
            tickLine={false} 
            domain={[0, 180]} // Set domain based on max possible visits
          />
          
          <Tooltip 
            contentStyle={{ background: '#fff', border: '1px solid #d1d5db', borderRadius: '4px', color: '#1f2937' }}
            labelStyle={{ color: '#1f2937', fontWeight: 'bold' }}
            formatter={(value) => [value, "Visits"]}
          />
          
          <Bar 
            dataKey="Visit Count" 
            fill="#00999e" // Use the purple color from the image
            name="Visit Count"
            barSize={30}
          />
          
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

/**
 * Renders all the main data visualization charts for the Dashboard.
 */
const DashboardCharts = () => {
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Bar Chart: Monthwise Registration */}
                <div className="bg-white p-6 rounded-xl shadow-lg h-full">
                        <CustomBarChartWithDropdown />
                </div>

                {/* 2. Radar Chart: Speciality Wise Breakup */}
                <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg h-full">
                    <div>
                      <ActiveUsersLineChart />

                    </div>
                        
                </div>

                {/* 3. NEW CHART: Visits Per Case */}
                {/* We place the new component here to maintain the 2-column flow */}
                <div className="md:col-span-2"> {/* Optional: Make it span both columns if needed, otherwise use regular div */}
                    <VisitsPerCaseBarChart /> 
                </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 2. Donut Chart: State Wise Breakup */}
                <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg h-full">
                    <h3 className="text-xl font-medium mb-6 text-gray-900 dark:text-gray-200">
                        Case Completion Status(Aggregate)
                    </h3>
                  <div className="w-full min-h-94 mt-6"> 
                     <CaseStatusPieChart />
                     </div>
                </div>



                <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg h-full">
                    <h3 className="text-xl font-medium mb-4 text-gray-900 dark:text-gray-200">
                        Hourwise(Aggregate)
                    </h3>
                    <div className="w-full h-96 flex items-center justify-center">
                        <HourlyHeatmapChart />
                    </div>
                </div>

            </div>
        </>
    );

};

export default DashboardCharts;