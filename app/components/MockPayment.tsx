'use client';

import { useState } from 'react';

interface MockPaymentProps {
  amount: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  courtName: string;
  date: string;
  time: string;
  onSuccess: (result: MockPaymentResult) => void;
  onError?: (error: string) => void;
  onClose?: () => void;
}

interface MockPaymentResult {
  status_code: string;
  status_message: string;
  transaction_id: string;
  order_id: string;
  payment_type: string;
  transaction_status: string;
  gross_amount: string;
  currency: string;
  [key: string]: unknown;
}

export default function MockPayment({
  amount,
  customerName,
  customerEmail,
  customerPhone,
  courtName,
  date,
  time,
  onSuccess,
  onError,
  onClose,
}: MockPaymentProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Generate mock transaction ID
  const generateMockResult = (): MockPaymentResult => {
    const now = new Date();
    const orderId = `ORDER-${now.getTime()}`;
    const transactionId = `TXN-${Math.random().toString(36).substring(2, 11).toUpperCase()}`;

    return {
      status_code: '200',
      status_message: 'Success, transaction is successful',
      transaction_id: transactionId,
      order_id: orderId,
      payment_type: 'mock_payment',
      transaction_status: 'settlement',
      gross_amount: String(amount),
      currency: 'IDR',
    };
  };

  const handlePayment = async () => {
    try {
      setIsProcessing(true);
      setError(null);

      // Simulate payment delay (2 seconds)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Generate mock success result
      const result = generateMockResult();

      // Call success callback
      onSuccess(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Payment failed';
      setError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full">
      {/* Payment Summary */}
      <div className="bg-gray-700 border border-gray-600 rounded-lg p-6 mb-6">
        <h3 className="text-white font-bold mb-4">📋 Ringkasan Pembayaran</h3>
        <div className="space-y-3 text-sm text-gray-300">
          <div className="flex justify-between">
            <span>Nama:</span>
            <span className="text-white font-semibold">{customerName}</span>
          </div>
          <div className="flex justify-between">
            <span>Email:</span>
            <span className="text-white font-semibold">{customerEmail}</span>
          </div>
          <div className="flex justify-between">
            <span>Telepon:</span>
            <span className="text-white font-semibold">{customerPhone}</span>
          </div>
          <div className="flex justify-between">
            <span>Lapangan:</span>
            <span className="text-white font-semibold">{courtName}</span>
          </div>
          <div className="flex justify-between">
            <span>Tanggal:</span>
            <span className="text-white font-semibold">{date}</span>
          </div>
          <div className="flex justify-between">
            <span>Waktu:</span>
            <span className="text-white font-semibold">{time}</span>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-600 pt-3 mt-3 flex justify-between font-bold text-white text-base">
            <span>Total Pembayaran:</span>
            <span className="text-cyan-400">Rp {amount.toLocaleString('id-ID')}</span>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-900 border border-blue-700 rounded-lg p-4 mb-6 text-sm text-blue-100">
        <p className="font-semibold mb-2">ℹ️ Pembayaran Mock</p>
        <p>
          Ini adalah pembayaran simulasi. Klik tombol Bayar Sekarang untuk menyelesaikan
          pembayaran secara instan (tanpa gateway pembayaran nyata).
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-900 border border-red-700 text-red-100 rounded-lg p-4 mb-6 text-sm">
          <p className="font-semibold">❌ Error: {error}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className={`w-full font-bold py-3 px-4 rounded-lg transition-all ${
            isProcessing
              ? 'bg-cyan-700 text-gray-300 cursor-not-allowed opacity-75'
              : 'bg-cyan-600 text-white hover:bg-cyan-700 shadow-lg hover:shadow-xl'
          }`}
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin">⏳</span>
              Memproses Pembayaran...
            </span>
          ) : (
            <span>💳 Bayar Sekarang - Rp {amount.toLocaleString('id-ID')}</span>
          )}
        </button>

        <button
          onClick={onClose}
          disabled={isProcessing}
          className={`w-full font-semibold py-2 px-4 rounded-lg transition-colors ${
            isProcessing
              ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Batal
        </button>
      </div>

      {/* Processing Indicator */}
      {isProcessing && (
        <div className="mt-6 p-4 bg-gray-700 border border-gray-600 rounded-lg text-center">
          <div className="text-2xl mb-2">⏳</div>
          <p className="text-gray-300 font-semibold mb-2">Memproses pembayaran...</p>
          <p className="text-gray-400 text-sm">Harap tunggu, jangan tutup halaman ini</p>
        </div>
      )}
    </div>
  );
}
