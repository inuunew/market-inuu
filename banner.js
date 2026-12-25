/* Banner INUU MARKET: digambar dari kode (SVG). Ubah teks & warna di daftar bawah.
   Kolom: label, judul baris 1, judul baris 2, keterangan, latar, warna teks, lingkaran 1, lingkaran 2 */
const BANNERS = [
  ['INUU MARKET', 'Top Up Game', '& Hosting', 'Layanan 24 jam • Harga terjangkau', '#5b4bff', '#fff', '#ff5c7a', '#3ddbb0'],
  ['JASA WEBSITE', 'Punya Web', 'Sendiri', 'Website topup & portofolio • mulai Rp20.000', '#f7f6ff', '#14123b', '#3ddbb0', '#ff5c7a'],
  ['AKUN PREMIUM', 'Akun', 'Premium', 'Cek pilihan paket di INUU MARKET', '#ff5c7a', '#14123b', '#5b4bff', '#3ddbb0'],
  ['LAYANAN SOSMED', 'Layanan', 'Sosmed', 'Pesan mudah lewat INUU MARKET', '#3ddbb0', '#14123b', '#5b4bff', '#ff5c7a']
].map(([label, j1, j2, ket, latar, teks, a, b]) => {
  const x = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1260" height="540" viewBox="0 0 1260 540" font-family="system-ui,Roboto,sans-serif" font-weight="800">
<rect width="1260" height="540" fill="${latar}"/>
<circle cx="1130" cy="100" r="190" fill="${a}"/><circle cx="915" cy="505" r="95" fill="${b}"/>
<g transform="rotate(8 1040 260)"><rect x="944" y="164" width="220" height="220" rx="52" fill="#14123b"/><rect x="930" y="150" width="220" height="220" rx="52" fill="#ffd84d" stroke="#14123b" stroke-width="6"/><path transform="translate(980 200) scale(5)" fill="#14123b" d="M13 2 4 14h7l-1 8 9-12h-7z"/></g>
<rect x="80" y="70" width="${label.length * 21 + 60}" height="62" rx="31" fill="#fff" stroke="#14123b" stroke-width="4"/>
<text x="110" y="112" font-size="30" fill="#14123b">${x(label)}</text>
<g fill="${teks}"><text x="78" y="255" font-size="100">${x(j1)}</text><text x="78" y="360" font-size="100">${x(j2)}</text><text x="80" y="440" font-size="34" font-weight="600">${x(ket)}</text></g>
</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
});
