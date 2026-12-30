export class PaymentOrderPageView {
    constructor() {
        // this.form = document.querySelector<HTMLFormElement>('#orderForm')!;
        this.promptOutput = document.querySelector('#payment-order-output');
        this.synchronizePayments = document.querySelector('#synchronize-payments');
        this.orderProgressPage = document.querySelector('#order-progress-page');
        this.statusSyncLabel = document.querySelector('#status-sync-label');
    }
    // onFormSubmit(handler: (event: SubmitEvent) => void) {
    //     this.form.addEventListener('submit', handler)
    // }
    setOutputPrompt(text) {
        this.promptOutput.textContent = text || '';
    }
    startSynchronizePayments() {
        return this.synchronizePayments;
    }
    redirectOrderProgressPageButton() {
        return this.orderProgressPage;
    }
    setStatusSyncLabel(text) {
        this.statusSyncLabel.textContent = text || '';
    }
}
//# sourceMappingURL=payment-order-view.js.map