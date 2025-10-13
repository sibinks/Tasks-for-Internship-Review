
import { useState } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Filter from './components/Filter';
import './App.css';

function App() {
    const [filter, setFilter] = useState({ startDate: '', endDate: '' });
    const [refresh, setRefresh] = useState(false);

    return (
        <div className="app">
            <div className="app-container">
                <header className="app-header">
                    <h1 className="app-title">💰 Expense Tracker</h1>
                    <p className="app-subtitle">Track your expenses with style and ease</p>
                </header>
                
                <main className="app-content">
                    <section className="section">
                        <h2 className="section-title">💰 Add New Expense</h2>
                        <ExpenseForm onAdd={() => setRefresh(!refresh)} />
                    </section>
                    
                    <section className="section">
                        <h2 className="section-title">🔍 Filter & Search</h2>
                        <Filter filter={filter} setFilter={setFilter} />
                    </section>
                    
                    <section className="section full-width">
                        <h2 className="section-title">📊 Expense Overview</h2>
                        <ExpenseList filter={filter} key={refresh} />
                    </section>
                </main>
            </div>
        </div>
    );
}

export default App;
