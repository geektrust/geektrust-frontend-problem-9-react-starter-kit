import React from "react";
import { Request, requests } from "./data";

interface RequestListProps {
  // Requests to display. Defaults to the data retrieved from SharePoint.
  initialRequests?: Request[];
}

// TODO: Replace the placeholder logic below with your implementation.
const RequestList: React.FC<RequestListProps> = ({ initialRequests = requests }) => {
  const approvedCount = 0; // placeholder

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee Name</th>
            <th>Status</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {initialRequests.map((r) => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.employeeName}</td>
              <td>{r.status}</td>
              <td>{r.amount}</td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Total Approved: {approvedCount}</p>
    </div>
  );
};

export default RequestList;
