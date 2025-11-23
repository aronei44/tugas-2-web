export const Stok = (async () => {
    const html = await fetch("/templates/stok.html").then(r => r.text());

    return {
        template: html,

        data() {
            return {
                upbjjList: globalData.upbjjList,
                kategoriList: globalData.kategoriList,
                stok: [],
                paketList: globalData.paket,
                statusList: [
                    { label: 'Kosong', value: '0' },
                    { label: 'Menipis', value: '1' },
                    { label: 'Aman', value: '2' },
                ],
                sortList: [
                    { label: 'Judul', value: 'judul' },
                    { label: 'Stok', value: 'qty' },
                    { label: 'Harga', value: 'harga' },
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
                },
                modalDelete: {
                    show: false,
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
            rupiah(nilai) {
                return Intl.NumberFormat('id-ID',{ currency:'IDR', style:'currency' }).format(nilai);
            },
            resetFilter() {
                for (let key in this.filter) {
                    this.filter[key] = globalFilter[key];
                }
                this.updateStok(globalFilter);
            },

            updateStok(newVal) {
                let newStok = [...globalData.stok];

                if (newVal.upbjj) newStok = newStok.filter(s => s.upbjj === newVal.upbjj);
                if (newVal.kategori) newStok = newStok.filter(s => s.kategori === newVal.kategori);

                if (newVal.paket) {
                    const paket = this.paketList.find(p => p.kode === newVal.paket);
                    if (paket) newStok = newStok.filter(s => (paket.isi || []).includes(s.kode));
                }

                if (newVal.status === '0') newStok = newStok.filter(s => s.qty === 0);
                if (newVal.status === '1') newStok = newStok.filter(s => s.qty < s.safety);
                if (newVal.status === '2') newStok = newStok.filter(s => s.qty >= s.safety);

                if (newVal.sort) {
                    newStok.sort((a, b) => {
                        if (newVal.direction === 'asc') return a[newVal.sort] < b[newVal.sort] ? -1 : 1;
                        return a[newVal.sort] > b[newVal.sort] ? -1 : 1;
                    });
                }

                this.stok = newStok;
            },

            setModal(show) {
                this.modal.show = show;
            },
            hideHapus() {
                this.modalDelete.show = false;
            },

            setData(data) {
                this.modal = {
                    ...this.modal,
                    mode: 'edit',
                    data
                };
                this.setModal(true);
            },
            deleteData(data) {
                this.modalDelete = {
                    ...this.modal,
                    data,
                    show: true
                };
            },

            setModalAdd() {
                this.modal.mode = "tambah";
                this.modal.data = {
                    kode: "",
                    judul: "",
                    kategori: "",
                    upbjj: "",
                    lokasiRak: "",
                    harga: 0,
                    qty: 0,
                    safety: 0,
                    catatanHTML: ""
                };
                this.setModal(true);
            },

            simpan() {
                if (this.modal.mode === "tambah") {
                    const data = this.modal.data;

                    for (const key in data) {
                        if (String(data[key]).length === 0) {
                            alert("Mohon isi semua field");
                            return;
                        }
                    }

                    globalData.stok = [...globalData.stok, { ...data }];
                    this.updateStok(globalFilter);
                }

                this.setModal(false);
            },
            hapusBuku() {
              const data = this.modalDelete.data;

              globalData.stok = globalData.stok.filter(buku => buku.kode !== data.kode)
              this.updateStok(globalFilter);
              this.modalDelete.show = false;
            }
        },

        mounted() {
            this.stok = globalData.stok;
        },

        watch: {
            filter: {
                handler(newVal) {
                    this.updateStok(newVal);
                },
                deep: true
            }
        }
    };
})()