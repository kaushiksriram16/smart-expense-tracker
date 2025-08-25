import React from 'react';

const ExpenseItem = ({ expense }) => {
    return (
        <li>
            {expense.description} - ${expense.amount} - {expense.category}
        </li>
    );
};

export default ExpenseItem;
