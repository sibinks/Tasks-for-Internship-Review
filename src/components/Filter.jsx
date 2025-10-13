export default function Filter({ filter, setFilter }) {
    const clearFilters = () => {
        setFilter({ startDate: '', endDate: '' });
    };

    const setQuickFilter = (days) => {
        const endDate = new Date().toISOString().split('T')[0];
        const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        setFilter({ startDate, endDate });
    };

    return (
        <div className="filter-container">
            <div className="form-group">
                <label className="form-label" htmlFor="filter-start-date">From Date</label>
                <input 
                    id="filter-start-date"
                    type="date" 
                    value={filter.startDate || ''} 
                    onChange={(e) => setFilter({...filter, startDate: e.target.value})}
                    className="form-input"
                />
            </div>
            
            <div className="form-group">
                <label className="form-label" htmlFor="filter-end-date">To Date</label>
                <input 
                    id="filter-end-date"
                    type="date" 
                    value={filter.endDate || ''} 
                    onChange={(e) => setFilter({...filter, endDate: e.target.value})}
                    className="form-input"
                />
            </div>

            <div className="form-group">
                <label className="form-label">Quick Filters</label>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button 
                        type="button" 
                        onClick={() => setQuickFilter(7)}
                        className="btn"
                        style={{
                            background: '#10b981',
                            color: 'white',
                            fontSize: '0.8rem',
                            padding: '8px 12px'
                        }}
                    >
                        Last 7 Days
                    </button>
                    <button 
                        type="button" 
                        onClick={() => setQuickFilter(30)}
                        className="btn"
                        style={{
                            background: '#3b82f6',
                            color: 'white',
                            fontSize: '0.8rem',
                            padding: '8px 12px'
                        }}
                    >
                        Last 30 Days
                    </button>
                    <button 
                        type="button" 
                        onClick={() => setQuickFilter(90)}
                        className="btn"
                        style={{
                            background: '#8b5cf6',
                            color: 'white',
                            fontSize: '0.8rem',
                            padding: '8px 12px'
                        }}
                    >
                        Last 3 Months
                    </button>
                </div>
            </div>
            
            {(filter.startDate || filter.endDate) && (
                <div className="form-group">
                    <button 
                        type="button" 
                        onClick={clearFilters}
                        className="btn btn-secondary"
                        style={{
                            background: '#6b7280',
                            color: 'white',
                            fontSize: '0.9rem',
                            padding: '10px 20px'
                        }}
                    >
                        🗑️ Clear Filters
                    </button>
                </div>
            )}
        </div>
    );
}
