import React, { useState, useEffect } from 'react';
import { Pie } from 'react-chartjs-2';
// import { getExpenses, uploadReceipt } from '../api/fakeApi'; // API calls
import { getExpenses } from '../api';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title, CategoryScale, LinearScale);

const Dashboard = () => {
    let [expenses, setExpenses] = useState([]);
    let [totalExpenses, setTotalExpenses] = useState(0);

    // Fetch all expenses on component mount
    useEffect(() => {
        fetchExpenses();
    }, []);

    // Fetch expenses from the backend
    const fetchExpenses = async () => {
        try {
            const data = await getExpenses();
            setExpenses(data);
            let total = data.reduce((sum, expense) => sum + expense.amount, 0);
            setTotalExpenses(total);
        } catch (error) {
            console.error('Error fetching expenses:', error);
        }
    };

    // Handle receipt upload
    totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    // Handle receipt upload
    const handleReceiptUpload = (e) => {
        e.preventDefault();
        // Mock data for new expense
        const newExpense = {
            id: expenses.length + 1,
            date: '2024-12-06',
            amount: 8.10,
            description: 'MCD',
            category: 'Dining',
        };

        // Add new expense to the expenses state
        setExpenses((prev) => [...prev, newExpense]);
        alert('Receipt processed and expense added!');  // Show success message
    };

    

    // const handleReceiptUpload = (e) => {
    //     e.preventDefault();
    //     const file = e.target.file.files[0];
    //     if (!file) return alert('Please upload a file!');

    //     uploadReceipt(file).then((response) => {
    //         alert(response.message); // Display success message
    //         setExpenses((prev) => [...prev, response.expense]); // Add new expense to the state
    //     });
    // };

    // const handleReceiptUpload = async (e) => {
    //     e.preventDefault();
    //     const file = e.target.file.files[0];
    
    //     if (!file) {
    //         alert("Please upload a file!");
    //         return;
    //     }
    
    //     const formData = new FormData();
    //     formData.append("file", file);
    
    //     try {
    //         const response = await fetch("http://127.0.0.1:8000/upload/", {
    //             method: "POST",
    //             body: formData,
    //         });
    
    //         if (response.ok) {
    //             const data = await response.json();
    //             alert(data.message); // Success message from backend
    //         } else {
    //             alert(`Failed to upload: ${response.statusText}`);
    //         }
    //     } catch (error) {
    //         alert(`Error: ${error.message}`);
    //     }
    // };
    

    // Data for the pie chart
    const categories = [...new Set(expenses.map((exp) => exp.category))];
    const pieData = {
        labels: categories,
        datasets: [
            {
                data: categories.map((cat) =>
                    expenses.filter((exp) => exp.category === cat).reduce((sum, exp) => sum + exp.amount, 0)
                ),
                backgroundColor: ['#007bff', '#28a745', '#ffc107', '#dc3545', '#17a2b8'],
                hoverBackgroundColor: ['#0056b3', '#1e7e34', '#d39e00', '#c82333', '#138496'],
            },
        ],
    };

    return (
        <div className="container mt-4">
            <div className="row">
                {/* Total Expenses */}
                <div className="col-md-4">
                    <div className="card text-white bg-primary mb-3">
                        <div className="card-body">
                            <h5 className="card-title">Total Expenses</h5>
                            <p className="card-text display-4">${totalExpenses.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                {/* Expense List */}
                <div className="col-md-4">
                    <div className="card">
                        <div className="card-header">Recent Expenses</div>
                        <ul className="list-group list-group-flush">
                            {expenses.slice(0, 5).map((expense) => (
                                <li
                                    key={expense.id}
                                    className="list-group-item d-flex justify-content-between align-items-center"
                                >
                                    {expense.description}
                                    <span>${expense.amount.toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Pie Chart */}
                <div className="col-md-4">
                    <div className="card">
                        <div className="card-header">Expenses by Category</div>
                        <div className="card-body">
                            <Pie data={pieData} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Upload Receipt Form */}
            <div className="row mt-4">
                <div className="col">
                    <div className="card">
                        <div className="card-header">Upload Receipt</div>
                        <div className="card-body">
                            <form onSubmit={handleReceiptUpload}>
                                <div className="form-group">
                                    <input type="file" name="file" className="form-control-file" />
                                </div>
                                <button type="submit" className="btn btn-primary">Upload</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
