new Vue({
  el: "#app",
  data: {
    pengirimanList: [
      { kode: "REG", nama: "Reguler (3-5 hari)" },
      { kode: "EXP", nama: "Ekspres (1-2 hari)" },
    ],
    paket: [
      {
        kode: "PAKET-UT-001",
        nama: "PAKET IPS Dasar",
        isi: ["EKMA4116", "EKMA4115"],
        harga: 120000,
      },
      {
        kode: "PAKET-UT-002",
        nama: "PAKET IPA Dasar",
        isi: ["BIOL4201", "FISIP4001"],
        harga: 140000,
      },
    ],

    // Data tracking DO
    tracking: {
      "DO2025-001": {
        nim: "123456789",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "JNE",
        tanggalKirim: "2025-08-25",
        paket: "PAKET-UT-001",
        total: 120000,
        perjalanan: [
          {
            waktu: "2025-08-25 10:12:20",
            keterangan: "Penerimaan di Loket: TANGSEL",
          },
          { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
          {
            waktu: "2025-08-26 08:44:01",
            keterangan: "Diteruskan ke Kantor Tujuan",
          },
        ],
      },
    },

    showFormDO: false,
    showSearch: false,
    showNotFound: false,

    // Form tambah DO
    nomorDOBaru: "",
    nimBaru: "",
    namaBaru: "",
    ekspedisiBaru: "",
    paketBaru: "",
    tanggalKirimBaru: new Date().toISOString().substr(0, 10),

    // Pencarian
    keyword: "",
    filteredDO: {},
  },

  computed: {
    paketDipilih() {
      return this.paket.find((p) => p.kode === this.paketBaru) || null;
    },
  },

  methods: {
    toggleFormDO() {
      this.showFormDO = !this.showFormDO;
      this.showSearch = false;
    },

    toggleSearch() {
      this.showSearch = !this.showSearch;
      this.showFormDO = false;
    },

    closeModal() {
      this.showNotFound = false;
    },

    generateNomorDO() {
      const tahun = new Date().getFullYear();
      const existing = Object.keys(this.tracking).filter((k) =>
        k.startsWith("DO" + tahun)
      );
      const nextSeq = (existing.length + 1).toString().padStart(3, "0");
      return `DO${tahun}-${nextSeq}`;
    },

    tambahDO() {
      if (
        !this.nimBaru ||
        !this.namaBaru ||
        !this.ekspedisiBaru ||
        !this.paketBaru
      ) {
        alert("Lengkapi semua field!");
        return;
      }

      const kodeBaru = this.generateNomorDO();
      const paket = this.paketDipilih;

      this.tracking[kodeBaru] = {
        kodeDO: kodeBaru,
        nim: this.nimBaru,
        nama: this.namaBaru,
        status: "Baru Dibuat",
        ekspedisi: this.ekspedisiBaru,
        tanggalKirim: this.tanggalKirimBaru,
        paket: this.paketBaru,
        total: paket ? paket.harga : 0,
        perjalanan: [
          {
            waktu: new Date().toLocaleString(),
            keterangan: "DO dibuat dan siap dikirim",
          },
        ],
      };

      alert(`Delivery Order ${kodeBaru} berhasil ditambahkan!`);
      this.resetForm();
    },

    resetForm() {
      this.nomorDOBaru = this.generateNomorDO();
      this.nimBaru = "";
      this.namaBaru = "";
      this.ekspedisiBaru = "";
      this.paketBaru = "";
      this.tanggalKirimBaru = new Date().toISOString().substr(0, 10);
    },

    cariDO() {
      const key = this.keyword.toLowerCase().trim();
      const hasil = {};

      if (!key) {
        this.showNotFound = true;
        this.filteredDO = {};
        return;
      }

      // Cari berdasarkan kode DO (bisa sebagian)
      for (const kode in this.tracking) {
        if (kode.toLowerCase().includes(key)) {
          hasil[kode] = this.tracking[kode];
        }
      }

      // Tampilkan not found jika kosong
      if (Object.keys(hasil).length === 0) {
        this.showNotFound = true;
      } else {
        this.showNotFound = false;
      }

      this.filteredDO = hasil;
    },
  },

  mounted() {
    this.nomorDOBaru = this.generateNomorDO();
  },
});
