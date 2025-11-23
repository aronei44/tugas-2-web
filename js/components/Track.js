export const Track = (async () => {
    const template = await fetch('/templates/track.html').then(r => r.text());

    return {
        template,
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
                },
                modalTrack: {
                    show: false,
                    data: null
                },
            };
        },
        methods: {
            rupiah(value) {
                return Intl.NumberFormat('id-ID', {
                    style: 'currency',
                    currency: 'IDR'
                }).format(value);
            },
            cari() {
                if (!this.nomorDO) return alert("Mohon isi Nomor DO");

                const data = this.trackingList[this.nomorDO];
                if (!data) return alert("DO tidak ditemukan");

                this.selected = data;
            },
            setModalAdd() {
                const keys = Object.keys(this.trackingList);
                const lastNum = parseInt(keys[keys.length - 1].split('-')[1]) + 1;

                this.modal = {
                    show: true,
                    data: {
                        nim: '',
                        nama: '',
                        ekspedisi: '',
                        paket: '',
                        total: '',
                        nomorDO: `DO${new Date().getFullYear()}-${String(lastNum).padStart(4, '0')}`,
                        stok: []
                    }
                };
            },
            closeModal() {
                this.modal = { show: false, data: null };
            },
            closeModalTrack() {
                this.modalTrack = { show: false, data: null };
            },
            tambahTrack() {
                this.modalTrack = { show: true, data: {
                    keterangan: ""
                } };
            },
            simpan() {
                const data = this.modal.data;

                for (let k in data) {
                    if (data[k].length === 0) {
                        alert('Mohon isi semua field');
                        return;
                    }
                }

                const now = new Date();

                this.trackingList[data.nomorDO] = {
                    ...data,
                    status: 'Dalam Perjalanan',
                    tanggalKirim: `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`,
                    perjalanan: [
                        {
                            waktu: `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`,
                            keterangan: "Order Dibuat"
                        }
                    ]
                };

                this.closeModal();
            },
            simpanTrack() {
                const data = this.modalTrack.data;

                const now = new Date();
                const dataFull = this.trackingList[this.selected.nomorDO]
                dataFull.perjalanan = [
                    ...dataFull.perjalanan,
                    {
                        waktu: `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`,
                        keterangan: data.keterangan || 'update track'
                    }
                ]
                this.selected = dataFull

                this.trackingList[dataFull.nomorDO] = dataFull

                this.modalTrack.show = false
            }
        },
        watch: {
            "modal.data.paket"(newVal) {
                if (!newVal) return;

                const pkt = this.paketList.find(p => p.kode === newVal);
                if (!pkt) return;

                this.modal.data.total = pkt.harga;
                this.modal.data.stok = this.stokList.filter(s => pkt.isi.includes(s.kode));
            }
        }
    };
})();
