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
const casesView = [
    { month: 'Jan', casesView: 50 },
    { month: 'Feb', casesView: 85 },
    { month: 'Mar', casesView: 120 },
    { month: 'Apr', casesView: 90 },
    { month: 'May', casesView: 67 },
    { month: 'Jun', casesView: 140 },
    { month: 'Jul', casesView: 110 },
    { month: 'Aug', casesView: 130 },
    { month: 'Sep', casesView: 130 },
    { month: 'Oct', casesView: 170 },
    { month: 'Nov', casesView: 200 },
    { month: 'Dec', casesView: 220 },

];


// Data for Speciality Wise Breakup (Radar Chart)
const specialityData = [
    { subject: 'Nursing', A: 120, fullMark: 150 },
    { subject: 'Pediatrics', A: 98, fullMark: 150 },
    { subject: 'Cardiology', A: 86, fullMark: 150 },
    { subject: 'Oncology', A: 99, fullMark: 150 },
    { subject: 'Surgery', A: 85, fullMark: 150 },
];


const CustomBarChart = () => (
    <ResponsiveContainer width="100%" height={300}>
        <BarChart data={casesView} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-700" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip
                contentStyle={{ background: '#374151', border: '1px solid #4B5563', borderRadius: '8px', color: '#fff' }}
                labelStyle={{ color: '#fff' }}
            />
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
            {/* Define gradient */}
            <defs>
                <linearGradient id="fuchsiaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#009ea5" /> {/* fuchsia-600 */}
                    <stop offset="100%" stopColor="#F0ABFC" /> {/* purple-300 */}
                </linearGradient>
            </defs>

            {/* Bar with gradient fill */}
            <Bar
                dataKey="casesView"
                name="Cases View"
                fill="url(#fuchsiaGradient)"
                radius={[10, 10, 0, 0]}
            />
        </BarChart>
    </ResponsiveContainer>
);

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
                    <linearGradient id="gradProgress" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#ed6aff" /><stop offset="100%" stopColor="#C4B5FD" /></linearGradient>
                    <linearGradient id="gradCompleted" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#c800de" /><stop offset="100%" stopColor="#6EE7B7" /></linearGradient>
                    <linearGradient id="gradUpcoming" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a800b7" /><stop offset="100%" stopColor="#FCD34D" /></linearGradient>
                    <linearGradient id="gradCancelled" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#8a0194" /><stop offset="100%" stopColor="#C4B5FD" /></linearGradient>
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
const CustomRadarChart = () => (
    <ResponsiveContainer width="100%" height={300}>
        <LineChart 
            data={specialityData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
            {/* Replaces PolarGrid/PolarAngleAxis/PolarRadiusAxis */}
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" className="dark:stroke-gray-100" />
            
            {/* Use XAxis for the categorical data (like 'subject') */}
            <XAxis dataKey="subject" stroke="#6b7280" />
            
            {/* Use YAxis for the numerical data (like 'A' values) */}
            <YAxis stroke="#6b7280" domain={[0, 150]} /> 
            
            {/* Tooltip for showing data on hover */}
            <Tooltip
                contentStyle={{ background: '#374151', border: '1px solid #4B5563', borderRadius: '8px', color: '#fff' }}
                labelStyle={{ color: '#fff' }}
            />
            
            {/* Legend for identifying the lines */}
            <Legend />
            
            {/* The Line component for the data series */}
            <Line 
                type="monotone" 
                dataKey="A" 
                name="User Count" 
                stroke="#0f9eaa" 
                className="dark:stroke-white" 
                activeDot={{ r: 8 }} 
            />
            
            {/* You can add a second line if your data structure supports it (e.g., dataKey="B") */}
            {/* <Line type="monotone" dataKey="B" name="Target Count" stroke="#82ca9d" /> */}
            
        </LineChart>
    </ResponsiveContainer>
);

const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = Array.from({ length: 24 }, (_, i) => i);

/** color helper (same as you had) */
const getHeatColor = (value) => {
    if (value < 50) return "#fde1ff";
    if (value < 100) return "#f7a9ff";
    if (value < 150) return "#e35bff";
    if (value < 200) return "#c21be6";
    return "#9b00cc";
};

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



/**
 * Renders all the main data visualization charts for the Dashboard.
 */
const DashboardCharts = () => {
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 1. Bar Chart: Monthwise Registration */}
                <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg h-full">
                    <h3 className="text-xl font-medium mb-4 text-gray-900 dark:text-gray-200">
                        Monthwise No of Cases View (Trafic)
                    </h3>
                    <div className="w-full h-64 sm:h-72 md:h-80 lg:h-96 flex items-center justify-center">
                        <CustomBarChart />
                    </div>
                </div>

                {/* 3. Radar Chart: Speciality Wise Breakup */}
                <div className="bg-white dark:bg-slate-700 p-6 rounded-xl shadow-lg h-full">
                    <h3 className="text-xl font-medium mb-4 text-gray-900 dark:text-gray-200">
                        Speciality Wise Breakup
                    </h3>
                    <div className="h-64">
                        <CustomRadarChart />
                    </div>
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