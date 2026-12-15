export interface Request {
  id: number;
  employeeName: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  amount: number;
}
