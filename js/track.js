const app = Vue.createApp({
  data() {
    return {
      trackingList: globalData.tracking,
      pengirimanList: globalData.pengirimanList,
      paketList: globalData.paket,
      stokList: globalData.stok,
      selected: null,
      nomorDO: "",
      modal: {
        show: false,
        data: null
      }
    };
  },
  methods: {
    rupiah: (nilai) => {
      return Intl.NumberFormat('id-ID',{
        currency: 'IDR',
        style: 'currency'
      }).format(nilai)
    },
    cari() {
      if (this.nomorDO === "") {
        alert("Mohon isi Nomor DO")
      } else {
        const find = this.trackingList[this.nomorDO]
        if (!find) {
          alert("DO tidak ditemukan")
        } else {
          this.selected = find
        }
      }
    },
    setModalAdd() {
      const keys = Object.keys(this.trackingList);
      const newNumber = parseInt(keys[keys.length - 1].split('-')[1]) + 1;
      const newData = {
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        total: '',
        nomorDO: `DO${new Date().getFullYear()}-${String(newNumber).padStart(4,'0')}`,
        stok: []
      }
      this.modal = {
        show: true,
        data: newData
      }
    },
    closeModal() {
      this.modal = {
        show: false,
        data: null
      }
    },
    simpan() {
      const data = this.modal.data
      for (key in data) {
        if (data[key].length === 0) {
          alert('Mohon isi semua field')
          return
        }
      }
      const now = new Date()
      this.trackingList[data.nomorDO] = {
        ...data,
        status: 'Dalam Perjalanan',
        tanggalKirim: `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`,
        perjalanan: [
          { waktu: `${now.getFullYear()}-${now.getMonth()}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`, keterangan: "Order Dibuat" },
        ]
      }
      this.closeModal()
    }
  },
  watch: {
    'modal.data.paket'(newVal, oldVal) {
      console.log(newVal)
      if (newVal && newVal.length> 0) {
        const paket = this.paketList.filter(p => p.kode === newVal)[0]
        this.modal.data = {
          ...this.modal.data,
          total: paket.harga,
          stok: this.stokList.filter(stok => paket.isi.includes(stok.kode))
        }
      }
    }
  }
});

app.mount("#stok");