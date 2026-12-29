export class PaymentOrderPageView {
    constructor() {
        // this.form = document.querySelector<HTMLFormElement>('#orderForm')!;
        this.promptOutput = document.querySelector('#payment-order-output');
        this.synchronizePayments = document.querySelector('#synchronize-payments');
        this.orderProgressPage = document.querySelector('#order-progress-page');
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
}
//# sourceMappingURL=payment-order-view.js.map