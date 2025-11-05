'use client';

import Link from 'next/link';
import { useState } from 'react';
import MockPayment from '../components/MockPayment';

interface Court {
  id: number;
  name: string;
}

interface TimeSlot {
  time: string;
  startTime: string;
  endTime: string;
}

interface ReservationRecord {
  date: string;
  time: string;
  courtId: number;
}

interface MidtransPaymentResultRecord {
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

interface Booking {
  id: string;
  date: string;
  time: string;
  court: string;
  name: string;
  phone: string;
  email: string;
  totalPrice: number;
  paymentStatus: 'pending' | 'completed' | 'failed';
  transactionId?: string;
}

const COURTS: Court[] = [
  { id: 1, name: 'Lapangan 1' },
  { id: 2, name: 'Lapangan 2' },
  { id: 3, name: 'Lapangan 3' },
  { id: 4, name: 'Lapangan 4' },
];

const TIME_SLOTS: TimeSlot[] = [
  { time: '07:00 - 08:00', startTime: '07:00', endTime: '08:00' },
  { time: '08:00 - 09:00', startTime: '08:00', endTime: '09:00' },
  { time: '09:00 - 10:00', startTime: '09:00', endTime: '10:00' },
  { time: '10:00 - 11:00', startTime: '10:00', endTime: '11:00' },
  { time: '11:00 - 12:00', startTime: '11:00', endTime: '12:00' },
  { time: '13:00 - 14:00', startTime: '13:00', endTime: '14:00' },
  { time: '14:00 - 15:00', startTime: '14:00', endTime: '15:00' },
  { time: '15:00 - 16:00', startTime: '15:00', endTime: '16:00' },
  { time: '16:00 - 17:00', startTime: '16:00', endTime: '17:00' },
  { time: '17:00 - 18:00', startTime: '17:00', endTime: '18:00' },
  { time: '18:00 - 19:00', startTime: '18:00', endTime: '19:00' },
  { time: '19:00 - 20:00', startTime: '19:00', endTime: '20:00' },
];

const PRICE_PER_HOUR = 150000; // Rp 150,000

// Helper functions (outside component for impure operations)
const getTodayDate = (): string => {
  return new Date().toISOString().split('T')[0];
};

const getMaxDate = (days: number = 60): string => {
  return new Date(new Date().getTime() + days * 24 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];
};

// Mock database untuk reservations yang sudah ada
const EXISTING_RESERVATIONS: ReservationRecord[] = [
  { date: getTodayDate(), time: '07:00 - 08:00', courtId: 1 },
  { date: getTodayDate(), time: '09:00 - 10:00', courtId: 2 },
  { date: getTodayDate(), time: '14:00 - 15:00', courtId: 3 },
  {
    date: new Date(new Date().getTime() + 86400000).toISOString().split('T')[0],
    time: '08:00 - 09:00',
    courtId: 1,
  },
  {
    date: new Date(new Date().getTime() + 86400000).toISOString().split('T')[0],
    time: '17:00 - 18:00',
    courtId: 2,
  },
];

export default function ReservasiPage() {
  // Step 1: Date Selection
  const [selectedDate, setSelectedDate] = useState<string>('');

  // Step 2: Time Selection (based on selected date)
  const [selectedTime, setSelectedTime] = useState<string>('');

  // Step 3: Court Selection (based on date & time)
  const [selectedCourt, setSelectedCourt] = useState<number | null>(null);

  // User Information
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');

  // Payment & Booking State
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>('');
  const [showMidtransPayment, setShowMidtransPayment] = useState<boolean>(false);

  // Helper: Get available timeslots for selected date
  const getAvailableTimeslots = (): TimeSlot[] => {
    if (!selectedDate) return [];

    const availableSlots = TIME_SLOTS.filter((slot) => {
      const isBooked = EXISTING_RESERVATIONS.some(
        (res) => res.date === selectedDate && res.time === slot.time
      );
      return !isBooked;
    });

    return availableSlots;
  };

  // Helper: Check if court is available for selected date & time
  const isCourtAvailable = (courtId: number): boolean => {
    if (!selectedDate || !selectedTime) return true;

    return !EXISTING_RESERVATIONS.some(
      (res) =>
        res.date === selectedDate && res.time === selectedTime && res.courtId === courtId
    );
  };

  // Complete booking after successful payment
  const completeBooking = (transactionResult: MidtransPaymentResultRecord) => {
    const court = COURTS.find((c) => c.id === selectedCourt);
    const newBooking: Booking = {
      id: Date.now().toString(),
      date: selectedDate,
      time: selectedTime,
      court: court?.name || '',
      name,
      phone,
      email,
      totalPrice: PRICE_PER_HOUR,
      paymentStatus: 'completed',
      transactionId: String(transactionResult.transaction_id || ''),
    };

    setBookings([...bookings, newBooking]);
    setBookingSuccess(true);
    setSuccessMessage(
      `🎉 Reservasi berhasil! Booking ID: ${newBooking.id}\n✓ Pembayaran telah diproses\n✓ Silakan cek email untuk konfirmasi`
    );

    // Reset form
    setSelectedDate('');
    setSelectedTime('');
    setSelectedCourt(null);
    setName('');
    setEmail('');
    setPhone('');
    setShowMidtransPayment(false);

    // Hide success message after 6 seconds
    setTimeout(() => {
      setBookingSuccess(false);
    }, 6000);
  };

  // Handle submit (show Midtrans payment)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime || !selectedCourt || !name || !email || !phone) {
      alert('Silakan lengkapi semua field terlebih dahulu!');
      return;
    }

    setShowMidtransPayment(true);
  };

  const availableTimeslots = getAvailableTimeslots();

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navigation */}
      <nav className="bg-gray-800 border-b border-gray-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
              <span className="text-2xl">🏸</span>
              <span className="text-xl font-bold">BadmintonPro</span>
            </Link>
            <Link href="/" className="hover:text-cyan-300 transition text-sm md:text-base">
              ← Kembali
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              🏸 Reservasi Lapangan Badminton
            </h1>
            <p className="text-lg md:text-xl text-gray-400">
              Pilih tanggal → Pilih jam → Pilih lapangan → Bayar dengan pembayaran simulasi
            </p>
          </div>

          {/* Success Message */}
          {bookingSuccess && (
            <div className="mb-8 p-6 bg-green-900 border-2 border-green-400 text-green-100 rounded-lg shadow-lg whitespace-pre-line text-center">
              <div className="text-2xl mb-2">✓ Reservasi Berhasil!</div>
              {successMessage}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-white mb-8">📋 Form Pemesanan</h2>

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Step 1: Pilih Tanggal */}
                  <div className="border-b border-gray-700 pb-8">
                    <div className="flex items-center mb-4">
                      <div className="shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-cyan-600 text-white font-bold">
                        1
                      </div>
                      <label htmlFor="date" className="ml-4 block text-lg font-semibold text-white">
                        Pilih Tanggal
                      </label>
                    </div>
                    <input
                      type="date"
                      id="date"
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value);
                        setSelectedTime('');
                        setSelectedCourt(null);
                      }}
                      min={getTodayDate()}
                      max={getMaxDate()}
                      className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition"
                    />
                    <p className="mt-2 text-sm text-gray-400">Tersedia untuk 60 hari ke depan</p>
                  </div>

                  {/* Step 2: Pilih Jam */}
                  <div className="border-b border-gray-700 pb-8">
                    <div className="flex items-center mb-4">
                      <div
                        className={`shrink-0 flex items-center justify-center h-10 w-10 rounded-full font-bold ${
                          selectedDate ? 'bg-cyan-600 text-white' : 'bg-gray-600 text-gray-400'
                        }`}
                      >
                        2
                      </div>
                      <label className="ml-4 block text-lg font-semibold">
                        <span className={selectedDate ? 'text-white' : 'text-gray-500'}>
                          Pilih Jam
                        </span>
                      </label>
                    </div>

                    {!selectedDate ? (
                      <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg text-gray-400 text-center">
                        Silakan pilih tanggal terlebih dahulu
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {availableTimeslots.length === 0 ? (
                          <div className="col-span-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-gray-400 text-center">
                            ❌ Semua jam sudah terjamak pada tanggal ini
                          </div>
                        ) : (
                          availableTimeslots.map((slot) => (
                            <button
                              key={slot.time}
                              type="button"
                              onClick={() => {
                                setSelectedTime(slot.time);
                                setSelectedCourt(null);
                              }}
                              className={`p-3 rounded-lg font-medium transition-colors text-sm ${
                                selectedTime === slot.time
                                  ? 'bg-cyan-600 text-white shadow-md'
                                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600 hover:border-cyan-500'
                              }`}
                            >
                              {slot.time}
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>

                  {/* Step 3: Pilih Lapangan */}
                  <div className="border-b border-gray-700 pb-8">
                    <div className="flex items-center mb-4">
                      <div
                        className={`shrink-0 flex items-center justify-center h-10 w-10 rounded-full font-bold ${
                          selectedDate && selectedTime
                            ? 'bg-cyan-600 text-white'
                            : 'bg-gray-600 text-gray-400'
                        }`}
                      >
                        3
                      </div>
                      <label className="ml-4 block text-lg font-semibold">
                        <span
                          className={selectedDate && selectedTime ? 'text-white' : 'text-gray-500'}
                        >
                          Pilih Lapangan
                        </span>
                      </label>
                    </div>

                    {!selectedDate || !selectedTime ? (
                      <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg text-gray-400 text-center">
                        Silakan pilih tanggal dan jam terlebih dahulu
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {COURTS.map((court) => {
                          const available = isCourtAvailable(court.id);
                          return (
                            <button
                              key={court.id}
                              type="button"
                              onClick={() => setSelectedCourt(court.id)}
                              disabled={!available}
                              className={`p-3 rounded-lg font-medium transition-colors ${
                                selectedCourt === court.id
                                  ? 'bg-cyan-600 text-white shadow-lg border border-cyan-500'
                                  : available
                                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600 border border-gray-600 hover:border-cyan-500'
                                  : 'bg-red-900 text-red-300 cursor-not-allowed border border-red-700'
                              }`}
                            >
                              {court.name}
                              {!available && ' ❌'}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Step 4: Informasi Kontak */}
                  <div className="border-b border-gray-700 pb-8">
                    <div className="flex items-center mb-4">
                      <div className="shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-cyan-600 text-white font-bold">
                        4
                      </div>
                      <label className="ml-4 block text-lg font-semibold text-white">
                        Informasi Kontak
                      </label>
                    </div>

                    <div className="space-y-4">
                      {/* Nama */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                          Nama Lengkap *
                        </label>
                        <input
                          type="text"
                          id="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition placeholder-gray-500"
                          placeholder="Masukkan nama Anda"
                          required
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition placeholder-gray-500"
                          placeholder="nama@email.com"
                          required
                        />
                      </div>

                      {/* Nomor Telepon */}
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                          Nomor Telepon *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-600 bg-gray-700 text-white rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent transition placeholder-gray-500"
                          placeholder="+62 8xx xxxx xxxx"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!selectedDate || !selectedTime || !selectedCourt || !name || !email || !phone}
                    className={`w-full font-bold py-3 px-4 rounded-lg transition-colors shadow-md hover:shadow-lg ${
                      selectedDate && selectedTime && selectedCourt && name && email && phone
                        ? 'bg-cyan-600 text-white hover:bg-cyan-700 cursor-pointer'
                        : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    💳 Lanjut ke Pembayaran
                  </button>
                </form>
              </div>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-8 sticky top-8">
                <h3 className="text-xl font-bold text-white mb-6">📊 Ringkasan Pemesanan</h3>

                <div className="space-y-4 mb-6">
                  <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <p className="text-xs font-semibold text-gray-400 uppercase">Tanggal</p>
                    <p className="font-bold text-white text-lg mt-1">
                      {selectedDate
                        ? new Date(selectedDate + 'T00:00:00').toLocaleDateString('id-ID', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })
                        : '—'}
                    </p>
                  </div>

                  <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <p className="text-xs font-semibold text-gray-400 uppercase">Waktu</p>
                    <p className="font-bold text-white text-lg mt-1">{selectedTime || '—'}</p>
                  </div>

                  <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <p className="text-xs font-semibold text-gray-400 uppercase">Lapangan</p>
                    <p className="font-bold text-white text-lg mt-1">
                      {selectedCourt ? COURTS.find((c) => c.id === selectedCourt)?.name : '—'}
                    </p>
                  </div>

                  <div className="border-t-2 border-b-2 border-gray-600 py-4">
                    <p className="text-sm text-gray-400 mb-2">Harga per Jam</p>
                    <p className="text-3xl font-bold text-cyan-400">
                      Rp {PRICE_PER_HOUR.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>

                {/* Info Section */}
                <div className="bg-gray-700 border-l-4 border-cyan-500 rounded-lg p-4 text-sm text-gray-300">
                  <p className="font-bold text-white mb-3">ℹ️ Informasi Penting</p>
                  <ul className="space-y-2 text-xs">
                    <li className="flex gap-2">
                      <span className="text-cyan-400">✓</span>
                      <span>Pembayaran simulasi (instant)</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-cyan-400">✓</span>
                      <span>Konfirmasi langsung di halaman</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-cyan-400">✓</span>
                      <span>Datang 15 menit lebih awal</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-cyan-400">✓</span>
                      <span>Pembatalan gratis hingga 24 jam</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Riwayat Pemesanan */}
          {bookings.length > 0 && (
            <div className="mt-12 bg-gray-800 border border-gray-700 rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-white mb-6">
                📋 Riwayat Pemesanan Anda ({bookings.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-700 border-b border-gray-600">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-gray-300">ID</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-300">Nama</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-300">Lapangan</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-300">Tanggal</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-300">Jam</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-300">Status</th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-300">Harga</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((booking, index) => (
                      <tr
                        key={booking.id}
                        className={`border-b border-gray-700 ${
                          index % 2 === 0 ? 'bg-gray-800' : 'bg-gray-700'
                        } hover:bg-gray-600`}
                      >
                        <td className="px-4 py-3 text-gray-300 font-mono text-xs">
                          {booking.id.slice(-4)}
                        </td>
                        <td className="px-4 py-3 text-gray-200 font-medium">{booking.name}</td>
                        <td className="px-4 py-3 text-gray-300">{booking.court}</td>
                        <td className="px-4 py-3 text-gray-300">{booking.date}</td>
                        <td className="px-4 py-3 text-gray-300">{booking.time}</td>
                        <td className="px-4 py-3">
                          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-900 text-green-200">
                            ✓{' '}
                            {booking.paymentStatus === 'completed'
                              ? 'Lunas'
                              : booking.paymentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-bold text-cyan-400">
                          Rp {booking.totalPrice.toLocaleString('id-ID')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mock Payment Modal */}
      {showMidtransPayment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 border-2 border-cyan-600 rounded-lg shadow-2xl max-w-md w-full p-8">
            <div className="text-center mb-8">
              <div className="text-4xl mb-2">💳</div>
              <h3 className="text-2xl font-bold text-white mb-2">Proses Pembayaran</h3>
              <p className="text-gray-400">Klik tombol di bawah untuk melanjutkan pembayaran</p>
            </div>

            {/* Mock Payment Component */}
            <MockPayment
              amount={PRICE_PER_HOUR}
              customerName={name}
              customerEmail={email}
              customerPhone={phone}
              courtName={COURTS.find((c) => c.id === selectedCourt)?.name || 'Unknown'}
              date={selectedDate}
              time={selectedTime}
              onSuccess={(result) => {
                console.log('Payment successful:', result);
                completeBooking(result);
              }}
              onError={(error) => {
                console.error('Payment error:', error);
                alert('Pembayaran gagal. Silakan coba lagi.');
                setShowMidtransPayment(false);
              }}
              onClose={() => {
                console.log('Payment popup closed');
                setShowMidtransPayment(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 border-t border-gray-700 text-gray-400 py-8 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <p className="mb-2">© 2024 BadmintonPro. Semua Hak Dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}
