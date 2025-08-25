import React, { useState } from 'react';

const AddExpenseForm = ({ onAddExpense }) => {
    const [description, setDescription] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!description || !amount || !category) {
            setError('All fields are required');
            return;
        }
        const newExpense = { description, amount: parseFloat(amount), category };
        await onAddExpense(newExpense);
        setDescription('');
        setAmount('');
        setCategory('');
        setError('');
    };

    return (
        <div className="add-expense-form">
            <h3>Add Expense</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="">Select Category</option>
                    <option value="Groceries">Groceries</option>
                    <option value="Transport">Transport</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Dining">Dining</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Health">Health</option>
                    <option value="Utilities">Utilities</option>
                </select>
                {error && <p className="error">{error}</p>}
                <button type="submit">Add Expense</button>
            </form>
        </div>
    );
};

export default AddExpenseForm;
