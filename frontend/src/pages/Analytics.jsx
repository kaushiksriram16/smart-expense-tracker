import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { getExpenses } from '../api/fakeApi';  // Import the fake API function for demo

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AnalyticsPage = () => {
  const [expenses, setExpenses] = useState([]);
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [categoryData, setCategoryData] = useState({
    labels: [],
    datasets: [{
      label: 'Expenses by Category',
      data: [],
      backgroundColor: [],
      borderColor: '#36A2EB',
      borderWidth: 2,
      hoverBackgroundColor: 'rgba(54, 162, 235, 0.7)',
    }],
  });

  useEffect(() => {
    // Fetch the expenses data (using the dummy API for now)
    getExpenses().then((data) => {
      setExpenses(data);

      // Calculate total expenses
      const total = data.reduce((sum, expense) => sum + expense.amount, 0);
      setTotalExpenses(total);

      // Prepare data for the bar chart (categorized by expense category)
      const categoryTotals = data.reduce((acc, { category, amount }) => {
        acc[category] = (acc[category] || 0) + amount;
        return acc;
      }, {});

      const categoryLabels = Object.keys(categoryTotals);
      const categoryValues = Object.values(categoryTotals);

      // Create gradient for bars
      const gradient = (context) => {
        const chart = context.chart;
        const { ctx, chartArea } = chart;
        const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
        gradient.addColorStop(0, 'rgba(54, 162, 235, 0.5)'); // Gradient start color
        gradient.addColorStop(1, 'rgba(54, 162, 235, 1)'); // Gradient end color
        return gradient;
      };

      setCategoryData({
        labels: categoryLabels,
        datasets: [{
          label: 'Expenses by Category',
          data: categoryValues,
          backgroundColor: categoryLabels.map(() => gradient),  // Apply gradient to each bar
          borderColor: '#36A2EB',
          borderWidth: 2,
          hoverBackgroundColor: 'rgba(54, 162, 235, 0.7)',
        }],
      });
    });
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Expense Analytics</h2>
      
      {/* Total Expenses */}
      <div className="row my-4">
        <div className="col-md-6">
          <h4>Total Expenses: <span className="text-success">${totalExpenses.toFixed(2)}</span></h4>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="row">
        <div className="col-md-12">
          <h4 className="text-center mb-4">Expenses by Category</h4>
          <div style={{ height: '500px' }}>
            <Bar 
              data={categoryData} 
              options={{
                responsive: true,
                plugins: {
                  title: {
                    display: true,
                    text: 'Expenses by Category',
                    font: {
                      size: 24,
                      family: 'Arial, sans-serif',
                      weight: 'bold',
                    },
                    padding: { top: 20, bottom: 20 },
                  },
                  tooltip: {
                    callbacks: {
                      label: function(tooltipItem) {
                        return `${tooltipItem.label}: $${tooltipItem.raw.toFixed(2)}`;
                      }
                    }
                  }
                },
                scales: {
                  x: {
                    grid: {
                      display: true,
                      color: 'rgba(0, 0, 0, 0.1)', // Light grid lines
                    },
                    ticks: {
                      font: {
                        size: 14,
                        family: 'Arial, sans-serif',
                      },
                    },
                  },
                  y: {
                    beginAtZero: true,
                    ticks: {
                      font: {
                        size: 14,
                        family: 'Arial, sans-serif',
                      },
                      callback: function(value) {
                        return `$${value.toFixed(2)}`;
                      }
                    },
                    grid: {
                      display: true,
                      color: 'rgba(0, 0, 0, 0.1)', // Light grid lines
                    },
                  },
                },
                elements: {
                  bar: {
                    borderRadius: 5, // Rounded corners for bars
                  },
                },
                animation: {
                  duration: 1500, // Smooth animation for the bars
                },
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
