const app = Vue.createApp({
  data() {
    return {
      upbjjList: globalData.upbjjList,
      kategoriList: globalData.kategoriList,
      stok: [],
      paketList: globalData.paket,
      statusList: [
        {
          label: 'Kosong',
          value: '0'
        },
        {
          label: 'Menipis',
          value: '1'
        },
        {
          label: 'Aman',
          value: '2'
        },
      ],
      sortList: [
        {
          label: 'Judul',
          value: 'judul'
        },
        {
          label: 'Stok',
          value: 'qty'
        },
        {
          label: 'Harga',
          value: 'harga'
        },
      ],
      filter: {
        upbjj: '',
        kategori: '',
        paket: '',
        status: '',
        sort: '',
        direction: 'asc',
      },
      modal: {
        show: false,
        mode: '',
        data: {
          kode: "",
          judul: "",
          kategori: "",
          upbjj: "",
          lokasiRak: "",
          harga: 0,
          qty: 0,
          safety: 0,
          catatanHTML: ""
        }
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
    resetFilter() {
      for (let key in this.filter) {
        this.filter[key] = globalFilter[key];
      }
      this.updateStok(globalFilter)
    },
    updateStok(newVal) {
      let newStok = [...globalData.stok]
      if (newVal.upbjj?.length > 0) {
        newStok = newStok.filter(stok => stok.upbjj === newVal.upbjj)
      }
      if (newVal.kategori?.length > 0) {
        newStok = newStok.filter(stok => stok.kategori === newVal.kategori)
      }
      if (newVal.paket?.length > 0) {
        const paket = this.paketList.filter(p => p.kode === newVal.paket)
        if (paket.length > 0) {
          newStok = newStok.filter(stok => (paket[0].isi || []).includes(stok.kode))
        }
      }
      if (newVal.status?.length > 0) {
        if (newVal.status === '0') {
          newStok = newStok.filter(stok => stok.qty === 0)
        } else if (newVal.status === '1') {
          newStok = newStok.filter(stok => stok.qty < stok.safety)
        } else {
          newStok = newStok.filter(stok => stok.qty >= stok.safety)
        }
      }
      if (newVal.sort?.length > 0) {
        newStok = newStok.sort((a, b) => {
          if (newVal.direction === 'asc') {
            return a[newVal.sort] < b[newVal.sort] ? -1 : 1;
          }
          return a[newVal.sort] > b[newVal.sort] ? -1 : 1;
        }
        );
      }

      this.stok = newStok
    },
    setModal(show) {
      this.modal = {
        ...this.modal,
        show
      }
    },
    setData(data) {
      this.modal = {
        ...this.modal,
        mode: 'edit',
        data
      }
      this.setModal(true)
    },
    setModalAdd() {
      this.modal = {
        ...this.modal,
        mode: 'tambah',
        data: {
          kode: "",
          judul: "",
          kategori: "",
          upbjj: "",
          lokasiRak: "",
          harga: 0,
          qty: 0,
          safety: 0,
          catatanHTML: ""
        }
      }
      this.setModal(true)
    },
    simpan() {
      if (this.modal.mode === 'tambah') {
        const data = this.modal.data
        for (key in data) {
          if (data[key].length === 0) {
            alert('Mohon isi semua field')
            return
          }
        }
        globalData.stok = [
          ...globalData.stok,
          {
            ...data
          }
        ]
        this.updateStok(globalFilter)
      }
      this.setModal(false)
    }
  },
  mounted() {
    this.stok = globalData.stok;
  },
  watch: {
    filter: {
      handler(newVal, oldVal) {
        this.updateStok(newVal)
      },
      deep: true
    }
  }
});

app.mount("#stok");