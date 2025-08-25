import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, ArcElement, Legend } from 'chart.js';

ChartJS.register(Title, Tooltip, ArcElement, Legend);

const PieChart = ({ data }) => {
    const chartData = {
        labels: data.map(item => item.category),
        datasets: [
            {
                data: data.map(item => item.amount),
                backgroundColor: ['#FF6347', '#4CAF50', '#FF9800', '#3F51B5', '#FFEB3B', '#9C27B0', '#00BCD4'],
                hoverOffset: 4,
            },
        ],
    };

    return (
        <div className="pie-chart">
            <h3>Expense Categories</h3>
            <Pie data={chartData} />
        </div>
    );
};

export default PieChart;
