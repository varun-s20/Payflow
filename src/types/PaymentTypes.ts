export interface PaymentFormData {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  amount: string;
}

export interface Transaction extends PaymentFormData {
  transactionId: string;
  status: 'success' | 'failed';
  timestamp: string;
}

export interface FormErrors {
  cardholderName?: string;
  cardNumber?: string;
  expiryDate?: string;
  cvv?: string;
  amount?: string;
}
