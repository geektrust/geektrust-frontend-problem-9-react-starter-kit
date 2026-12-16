export interface Request {
  id: number;
  employeeName: string;
  status: string;
  amount: number;
}

// Data already retrieved from the SharePoint list.
// Do not modify this array or the objects inside it.
export const requests: Request[] = [
  { id: 1, employeeName: "John", status: "Approved", amount: 5000 },
  { id: 2, employeeName: "Mary", status: "Pending", amount: 3000 },
  { id: 3, employeeName: "David", status: "Approved", amount: 7000 },
  { id: 4, employeeName: "Sara", status: "Rejected", amount: 2000 }
];
