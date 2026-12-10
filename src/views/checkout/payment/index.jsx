import { useDocumentTitle } from '@/hooks';
import React from 'react';

// Placeholder reached from "Proceed to Pay". Left empty on purpose:
// plug a payment gateway in here later.
const Payment = () => {
  useDocumentTitle('Payment');
  return <main className="payment-page" />;
};

export default Payment;
