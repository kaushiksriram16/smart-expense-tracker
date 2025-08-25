import React, { useState, useEffect } from 'react';
import { getExpenses, addExpense, deleteExpense } from '../api/fakeApi';
import 'bootstrap/dist/css/bootstrap.min.css';

const ExpenseListPage = () => {
    const [expenses, setExpenses] = useState([]);
    const [newExpense, setNewExpense] = useState({
        date: '',
        amount: '',
        description: '',
        category: '',
    });

    const categories = ['Groceries', 'Transport', 'Dining', 'Entertainment', 'Utilities', 'Other'];

    // Fetch all expenses on component mount
    useEffect(() => {
        getExpenses().then((data) => {
            console.log('Fetched expenses for the list:', data);
            setExpenses(data);
        });
    }, []);

    // Handle adding a new expense
    const handleAddExpense = (e) => {
        e.preventDefault();
        addExpense(newExpense).then((expense) => {
            setExpenses((prev) => [...prev, expense]);
            setNewExpense({ date: '', amount: '', description: '', category: '' });
        });
    };

    // Handle deleting an expense
    const handleDeleteExpense = (id) => {
        deleteExpense(id).then(() => {
            setExpenses((prev) => prev.filter((expense) => expense.id !== id));
        });
    };

    return (
        <div className="container mt-4">
            <h1 className="mb-4">Expense List</h1>

            {/* Add New Expense Form */}
            <div className="card mb-4">
                <div className="card-header">Add New Expense</div>
                <div className="card-body">
                    <form onSubmit={handleAddExpense}>
                        <div className="form-group">
                            <label>Date</label>
                            <input
                                type="date"
                                className="form-control"
                                value={newExpense.date}
                                onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Amount</label>
                            <input
                                type="number"
                                className="form-control"
                                value={newExpense.amount}
                                onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Description</label>
                            <input
                                type="text"
                                className="form-control"
                                value={newExpense.description}
                                onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <select
                                className="form-control"
                                value={newExpense.category}
                                onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                                required
                            >
                                <option value="">Select Category</option>
                                {categories.map((category, index) => (
                                    <option key={index} value={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary">Add Expense</button>
                    </form>
                </div>
            </div>

            {/* Expense List */}
            <div className="card">
                <div className="card-header">Expenses</div>
                <div className="card-body">
                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Description</th>
                                <th>Amount</th>
                                <th>Category</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses.map((expense) => (
                                <tr key={expense.id}>
                                    <td>{expense.date}</td>
                                    <td>{expense.description}</td>
                                    <td>${expense.amount.toFixed(2)}</td>
                                    <td>{expense.category}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDeleteExpense(expense.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ExpenseListPage;
