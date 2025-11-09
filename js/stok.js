var app = new Vue({
  el: "#app",
  data: {
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    kategoriTerpilih: "",
    upbjjTerpilih: "",
    urutBerdasarkan: "",
    modalTerbuka: false,
    kategoriMatkul: false,
    stokDipilih: null,
    jumlahUbah: 0,
    modeUbah: "",
    stok: [
      {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML: "<em>Edisi 2024, cetak ulang</em>",
      },
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "<strong>Cover baru</strong>",
      },
      {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Surabaya",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML: "Butuh <u>pendingin</u> untuk kit basah",
      },
      {
        kode: "FISIP4001",
        judul: "Dasar-Dasar Sosiologi",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder",
      },
    ],
  },
  computed: {
    //filter
    stokTersaring() {
      let hasil = this.stok.filter((s) => {
        const cocokKategori = this.kategoriTerpilih
          ? s.kategori === this.kategoriTerpilih
          : true;
        const cocokupbjj = this.upbjjTerpilih
          ? s.upbjj === this.upbjjTerpilih
          : true;
        return cocokKategori && cocokupbjj;
      });

      if (this.urutBerdasarkan === "judul") {
        hasil.sort((a, b) => a.judul.localeCompare(b.judul));
      } else if (this.urutBerdasarkan === "qty") {
        hasil.sort((a, b) => b.qty - a.qty);
      } else if (this.urutBerdasarkan === "harga") {
        hasil.sort((a, b) => b.harga - a.harga);
      }
      return hasil;
    },
  },
  methods: {
    //stok status
    statusText(s) {
      if (s.qty === 0) return "Kosong";
      if (s.qty < s.safety) return "Warning";
      return "Aman";
    },
    statusClass(s) {
      if (s.qty === 0) return "status-habis";
      if (s.qty < s.safety) return "status-warning";
      return "status-aman";
    },
    bukaModal(item, mode) {
      this.modalTerbuka = true;
      this.stokDipilih = item;
      this.jumlahUbah = 0;
      this.modeUbah = mode;
    },
    tutupModal() {
      this.modalTerbuka = false;
      this.stokDipilih = null;
      this.jumlahUbah = 0;
    },
    konfirmasiUbah() {
      if (!this.jumlahUbah || this.jumlahUbah <= 0)
        return alert("Masukkan jumlah valid!");
      if (this.modeUbah === "tambah") {
        this.stokDipilih.qty += this.jumlahUbah;
      } else if (this.modeUbah === "kurang") {
        this.stokDipilih.qty = Math.max(
          0,
          this.stokDipilih.qty - this.jumlahUbah
        );
      }
      this.tutupModal();
    },
    reset() {
      this.upbjjTerpilih = false;
      this.kategoriTerpilih = false;
      this.urutBerdasarkan = false;
    },
  },
});
