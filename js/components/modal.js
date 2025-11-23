export const Modal = {
    props: ["show"],
    emits: ["close"],
    template: `
        <div
            v-if="show"
            class="fixed w-full h-full bg-slate-500/5 flex justify-center items-center"
            @keyup.esc="emitClose"
            tabindex="0"
        >
            <div class="p-4 rounded-xl bg-white shadow-xl border border-slate-300 w-fit min-w-1/3">
                <slot></slot>
            </div>
        </div>
    `,
    methods: {
        emitClose() {
            this.$emit("close");
        }
    }
};