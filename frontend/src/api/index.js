import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

// Base URL of your backend API
const API_URL = 'http://localhost:5000/'; // Adjust to your backend URL if necessary

// Upload Receipt - process OCR and categorize the expense
export const uploadReceipt = async (file) => {
    try {
        const formData = new FormData();
        formData.append('file', file);

        const response = await axios.post(`${API_URL}/ocr/process/`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });

        return response.data; // Contains processed OCR data and categorized expense
    } catch (error) {
        console.error('Error processing receipt:', error);
        throw error;
    }
};

// Retrieve a specific OCR Data from S3
export const getOCRData = async (fileName) => {
    try {
        const response = await axios.get(`${API_URL}/ocr/retrieve/${fileName}/`);
        return response.data;
    } catch (error) {
        console.error('Error retrieving OCR data:', error);
        throw error;
    }
};

// Fetch all OCR data from S3
export const fetchAllOCRData = async () => {
    try {
        const response = await axios.get(`${API_URL}/ocr-data/all/`);
        return response.data; // List of all OCR data from S3
    } catch (error) {
        console.error('Error fetching all OCR data:', error);
        throw error;
    }
};

// Add a new expense entry manually
export const addExpense = async (expenseData) => {
    try {
        const response = await axios.post(`${API_URL}/add-expense`, expenseData);
        return response.data; // Newly created expense
    } catch (error) {
        console.error('Error adding expense:', error);
        throw error;
    }
};

// Fetch all expenses (with optional filters like date range, category)
export const getExpenses = async (filters = {}) => {
    try {
        const response = await axios.get(`${API_URL}/get-expenses`, {
            params: filters, // Filters can include date range, category, etc.
        });
        return response.data; // List of expenses
    } catch (error) {
        console.error('Error fetching expenses:', error);
        throw error;
    }
};

// Update an existing expense
export const updateExpense = async (id, expenseData) => {
    try {
        const response = await axios.put(`${API_URL}/expenses/${id}/`, expenseData);
        return response.data; // Updated expense
    } catch (error) {
        console.error('Error updating expense:', error);
        throw error;
    }
};

// Delete an expense
export const deleteExpense = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/expenses/${id}/`);
        return response.data; // Confirmation of deletion
    } catch (error) {
        console.error('Error deleting expense:', error);
        throw error;
    }
};

// Basic test endpoint to check backend connectivity
export const sayHello = async () => {
    try {
        const response = await axios.get(`${API_URL}/hello`);
        return response.data.message;
    } catch (error) {
        console.error('Error saying hello:', error);
        throw error;
    }
};
