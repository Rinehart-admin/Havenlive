export type SupportStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export type SupportTicket = {
  id: string;
  createdAt: string;      // ISO date
  name: string;
  email: string;
  subject: string;
  message: string;
  priority: 'low' | 'normal' | 'high';
  status: SupportStatus;
};
