import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {/* Navigation */}
      <nav className="bg-gray-800 border-b border-gray-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏸</span>
              <span className="text-xl font-bold">BadmintonPro</span>
            </div>
            <div className="hidden md:flex gap-6">
              <a href="#home" className="hover:text-cyan-300 transition">Home</a>
              <a href="#tentang" className="hover:text-cyan-300 transition">Tentang Kami</a>
              <a href="#fasilitas" className="hover:text-cyan-300 transition">Fasilitas</a>
              <a href="#kontak" className="hover:text-cyan-300 transition">Kontak</a>
            </div>
            <Link href="/reservasi" className="bg-cyan-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-cyan-700 transition">
              Pesan Sekarang
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="bg-cyan-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Selamat Datang di BadmintonPro
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-cyan-100">
            Tempat Terbaik untuk Bermain Badminton di Kota Anda
          </p>
          <Link href="/reservasi" className="inline-block bg-white text-cyan-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
            Mulai Reservasi →
          </Link>
        </div>
      </section>

      {/* Tentang Kami */}
      <section id="tentang" className="py-16 px-4 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Tentang Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Pengalaman Bermain Badminton Terbaik
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                BadmintonPro adalah fasilitas olahraga premium yang didirikan pada tahun 2015 dengan misi 
                memberikan pengalaman bermain badminton kelas dunia kepada seluruh masyarakat.
              </p>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Dengan lebih dari 8 tahun pengalaman, kami telah melayani ribuan member dan pengunjung 
                yang puas dengan kualitas lapangan, peralatan, dan layanan kami.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Kami berkomitmen untuk terus berinovasi dan meningkatkan kualitas layanan demi kepuasan 
                setiap pelanggan kami.
              </p>
            </div>
            <div className="bg-cyan-600 rounded-lg h-96 flex items-center justify-center text-white text-6xl shadow-lg">
              🏸
            </div>
          </div>
        </div>
      </section>

      {/* Fasilitas */}
      <section id="fasilitas" className="py-16 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Fasilitas Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Lapangan */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">🏐</div>
              <h3 className="text-xl font-bold text-white mb-2">8 Lapangan Standar</h3>
              <p className="text-gray-400">
                Lapangan berstandar internasional dengan lantai vinyl yang nyaman dan aman untuk bermain
              </p>
            </div>

            {/* AC */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">❄️</div>
              <h3 className="text-xl font-bold text-white mb-2">Pendingin Ruangan</h3>
              <p className="text-gray-400">
                Sistem AC profesional yang menjaga suhu ruangan tetap sejuk dan nyaman sepanjang waktu
              </p>
            </div>

            {/* Peralatan */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">🎾</div>
              <h3 className="text-xl font-bold text-white mb-2">Peralatan Lengkap</h3>
              <p className="text-gray-400">
                Tersedia peminjaman raket, shuttlecock, dan perlengkapan badminton berkualitas tinggi
              </p>
            </div>

            {/* Kafe */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">☕</div>
              <h3 className="text-xl font-bold text-white mb-2">Kafe & Snack Bar</h3>
              <p className="text-gray-400">
                Tempat istirahat dengan minuman segar dan makanan ringan untuk menemani bermain Anda
              </p>
            </div>

            {/* Parkir */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">🚗</div>
              <h3 className="text-xl font-bold text-white mb-2">Parkir Luas</h3>
              <p className="text-gray-400">
                Area parkir yang luas dan aman dengan sistem keamanan 24 jam untuk kenyamanan Anda
              </p>
            </div>

            {/* Locker */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-xl font-bold text-white mb-2">Locker Room</h3>
              <p className="text-gray-400">
                Ruang ganti dengan locker aman, kamar mandi bersih, dan tempat penyimpanan barang
              </p>
            </div>

            {/* Pelatih */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">👨‍🏫</div>
              <h3 className="text-xl font-bold text-white mb-2">Pelatih Bersertifikat</h3>
              <p className="text-gray-400">
                Pelatih profesional berpengalaman siap membantu meningkatkan skill bermain badminton Anda
              </p>
            </div>

            {/* WiFi */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg shadow-md hover:shadow-lg hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">📶</div>
              <h3 className="text-xl font-bold text-white mb-2">WiFi Gratis</h3>
              <p className="text-gray-400">
                Akses internet gratis dengan kecepatan tinggi di seluruh area fasilitas kami
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Harga */}
      <section className="py-16 px-4 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Paket Harga</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Paket Reguler */}
            <div className="bg-gray-700 rounded-lg shadow-md p-8 border border-gray-600 hover:border-cyan-500 transition">
              <h3 className="text-2xl font-bold text-white mb-2">Reguler</h3>
              <p className="text-gray-400 mb-4">Per Jam</p>
              <p className="text-4xl font-bold text-cyan-400 mb-6">Rp 150.000</p>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li>✓ Jam Operasional Standar</li>
                <li>✓ Akses Locker Room</li>
                <li>✓ Akses WiFi</li>
                <li>✓ Peralatan Dasar</li>
              </ul>
              <button className="w-full bg-gray-600 text-gray-200 font-bold py-2 px-4 rounded-lg hover:bg-gray-500 transition">
                Pilih Paket
              </button>
            </div>

            {/* Paket Premium */}
            <div className="bg-linear-to-br from-cyan-600 to-teal-600 text-white rounded-lg shadow-lg p-8 border-2 border-cyan-500 transform scale-105">
              <div className="bg-yellow-400 text-gray-900 inline-block px-3 py-1 rounded-full text-sm font-bold mb-2">
                PALING POPULER
              </div>
              <h3 className="text-2xl font-bold mb-2">Premium</h3>
              <p className="text-cyan-100 mb-4">Per Jam</p>
              <p className="text-4xl font-bold mb-6">Rp 200.000</p>
              <ul className="space-y-3 mb-8">
                <li>✓ Jam Operasional Pagi (06:00-10:00)</li>
                <li>✓ Akses Locker Room Premium</li>
                <li>✓ Akses WiFi Prioritas</li>
                <li>✓ Peralatan Pilihan</li>
                <li>✓ Minuman Gratis</li>
                <li>✓ Priority Booking</li>
              </ul>
              <button className="w-full bg-white text-cyan-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition">
                Pilih Paket
              </button>
            </div>

            {/* Paket Member */}
            <div className="bg-gray-700 rounded-lg shadow-md p-8 border border-gray-600 hover:border-cyan-500 transition">
              <h3 className="text-2xl font-bold text-white mb-2">Member Bulanan</h3>
              <p className="text-gray-400 mb-4">Per Bulan (30 Jam)</p>
              <p className="text-4xl font-bold text-cyan-400 mb-6">Rp 3.600.000</p>
              <ul className="space-y-3 mb-8 text-gray-300">
                <li>✓ Unlimited Akses</li>
                <li>✓ Diskon Turnamen</li>
                <li>✓ Free Coaching 2x/bulan</li>
                <li>✓ Priority Court Reservation</li>
                <li>✓ Merchandise Eksklusif</li>
                <li>✓ Guest Pass (3x/bulan)</li>
              </ul>
              <button className="w-full bg-cyan-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-cyan-700 transition">
                Hubungi Kami
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Kontak */}
      <section id="kontak" className="py-16 px-4 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">Hubungi Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Alamat */}
                        {/* Alamat */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg text-center hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">📍</div>
              <h3 className="text-xl font-bold text-white mb-2">Lokasi</h3>
              <p className="text-gray-400">
                Jl. Olahraga No. 123<br/>
                Kota Anda, Provinsi 12345<br/>
                Indonesia
              </p>
            </div>

            {/* Telepon */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg text-center hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-xl font-bold text-white mb-2">Telepon</h3>
              <p className="text-gray-400">
                <a href="tel:+6212345678" className="text-cyan-400 hover:text-cyan-300 transition">
                  (021) 2345-6789
                </a>
                <br/>
                <a href="tel:+62812345678" className="text-cyan-400 hover:text-cyan-300 transition">
                  +62 812 3456-789
                </a>
              </p>
            </div>

            {/* Email */}
            <div className="bg-gray-800 border border-gray-700 p-8 rounded-lg text-center hover:border-cyan-500 transition">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-400">
                <a href="mailto:info@badmintonpro.com" className="text-cyan-400 hover:text-cyan-300 transition">
                  info@badmintonpro.com
                </a>
                <br/>
                <a href="mailto:reservasi@badmintonpro.com" className="text-cyan-400 hover:text-cyan-300 transition">
                  reservasi@badmintonpro.com
                </a>
              </p>
            </div>
          </div>

          {/* Jam Operasional */}
          <div className="mt-12 bg-gray-800 border border-gray-700 p-8 rounded-lg">
            <h3 className="text-2xl font-bold text-white mb-4">⏰ Jam Operasional</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
              <div>
                <p className="font-semibold text-white">Hari Kerja (Senin - Jumat)</p>
                <p>06:00 - 22:00 WIB</p>
              </div>
              <div>
                <p className="font-semibold text-white">Hari Libur (Sabtu - Minggu)</p>
                <p>07:00 - 23:00 WIB</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="mb-2">© 2024 BadmintonPro. Semua Hak Dilindungi.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-indigo-400 transition">Instagram</a>
            <a href="#" className="hover:text-indigo-400 transition">Facebook</a>
            <a href="#" className="hover:text-indigo-400 transition">WhatsApp</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
