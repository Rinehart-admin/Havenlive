export type PayoutMethod = 'BankTransfer' | 'PayPal';

export type CreatorApplication = {
  id: string;
  createdAt: string;
  displayName: string;
  email: string;
  country: string;
  username: string;
  payoutMethod: PayoutMethod;
  payoutAccount: string;
  categories: string[];
  referredBy?: string;
  over18: boolean;
  acceptedTOS: boolean;
  status: 'submitted' | 'approved' | 'rejected';

  // NEW — identity uploads (store S3 keys or temp URLs)
  idFrontKey?: string;
  idBackKey?: string;
  idSelfieKey?: string;

  // NEW — background check
  bgCheckConsent?: boolean;
  bgCheckStatus?: 'pending' | 'submitted' | 'clear' | 'consider' | 'failed';
  bgCheckRef?: string; // provider reference / receipt / session id
};
