import axios from 'axios';

const API_URL = 'http://localhost:5002/api/expenses';

export const getExpenses = (startDate, endDate) => {
    const params = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    
    console.log('API call to:', API_URL, 'with params:', params);
    return axios.get(API_URL, { params });
};

export const addExpense = (data) => axios.post(API_URL, data);
export const updateExpense = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteExpense = (id) => axios.delete(`${API_URL}/${id}`);
