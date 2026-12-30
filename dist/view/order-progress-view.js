export class OrderProgressPageView {
    constructor() {
        // this.form = document.querySelector<HTMLFormElement>('#orderForm')!;
        this.promptOutput = document.querySelector('#order-progress-output');
        this.synchronizePayments = document.querySelector('#synchronize-orders');
        this.statusSyncLabel = document.querySelector('#status-sync-label');
    }
    // onFormSubmit(handler: (event: SubmitEvent) => void) {
    //     this.form.addEventListener('submit', handler)
    // }
    setOutputPrompt(text) {
        this.promptOutput.textContent = text || '';
    }
    startSynchronizeOrder() {
        return this.synchronizePayments;
    }
    setStatusSyncLabel(text) {
        this.statusSyncLabel.textContent = text || '';
    }
}
//# sourceMappingURL=order-progress-view.js.map