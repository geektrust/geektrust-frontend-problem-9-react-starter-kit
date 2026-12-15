import { useMemo, useState } from 'react';
import { requests as initialRequests } from './data/requests';
import type { Request } from './types';

type Filter = 'All' | Request['status'];

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

function App() {
  const [requests] = useState<Request[]>(initialRequests);
  const [filter, setFilter] = useState<Filter>('All');
  const [search, setSearch] = useState('');

  const filteredRequests = useMemo(() => {
    const term = search.trim().toLowerCase();
    return requests.filter((request) => {
      const matchesStatus = filter === 'All' || request.status === filter;
      const matchesSearch =
        !term ||
        request.employeeName.toLowerCase().includes(term) ||
        String(request.id).includes(term);
      return matchesStatus && matchesSearch;
    });
  }, [filter, requests, search]);

  const approvedTotal = requests
    .filter((request) => request.status === 'Approved')
    .reduce((total, request) => total + request.amount, 0);

  const countByStatus = (status: Request['status']) =>
    requests.filter((request) => request.status === status).length;

  return (
    <main className="page-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">GEektrust · FRONTEND CHALLENGE</p>
          <h1>Employee requests</h1>
          <p className="subtitle">Review and track employee expense requests.</p>
        </div>
        <span className="request-count">{requests.length} total requests</span>
      </header>

      <section className="summary-grid" aria-label="Request summary">
        <article className="summary-card">
          <span className="summary-label">Total requests</span>
          <strong>{requests.length}</strong>
        </article>
        <article className="summary-card">
          <span className="summary-label">Approved</span>
          <strong>{countByStatus('Approved')}</strong>
        </article>
        <article className="summary-card">
          <span className="summary-label">Pending</span>
          <strong>{countByStatus('Pending')}</strong>
        </article>
        <article className="summary-card">
          <span className="summary-label">Approved amount</span>
          <strong>{currency.format(approvedTotal)}</strong>
        </article>
      </section>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h2>All requests</h2>
            <p>Search by employee name or request ID, or filter by status.</p>
          </div>
          <input
            className="search-input"
            type="search"
            placeholder="Search requests..."
            aria-label="Search by employee name or request ID"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-row" role="group" aria-label="Filter requests by status">
          {(['All', 'Approved', 'Pending', 'Rejected'] as Filter[]).map((item) => (
            <button
              className={`filter-button ${filter === item ? 'active' : ''}`}
              key={item}
              onClick={() => setFilter(item)}
              type="button"
              aria-pressed={filter === item}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Request ID</th>
                <th scope="col">Employee</th>
                <th scope="col">Status</th>
                <th scope="col" className="amount-cell">Amount</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((request) => (
                <tr key={request.id}>
                  <td className="id-cell">#{request.id}</td>
                  <td className="employee-cell">{request.employeeName}</td>
                  <td>
                    <span className={`status status-${request.status.toLowerCase()}`}>
                      {request.status}
                    </span>
                  </td>
                  <td className="amount-cell">{currency.format(request.amount)}</td>
                </tr>
              ))}
              {filteredRequests.length === 0 && (
                <tr>
                  <td className="empty-state" colSpan={4}>
                    No requests match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <footer className="table-footer">
          Showing {filteredRequests.length} of {requests.length} requests
        </footer>
      </section>
    </main>
  );
}

export default App;
