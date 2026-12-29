export class PaymentOrderPageView {
    constructor() {
        // this.form = document.querySelector<HTMLFormElement>('#orderForm')!;
        this.promptOutput = document.querySelector('#payment-order-output');
    }
    // onFormSubmit(handler: (event: SubmitEvent) => void) {
    //     this.form.addEventListener('submit', handler)
    // }
    setOutputPrompt(text) {
        this.promptOutput.textContent = text || '';
    }
}
//# sourceMappingURL=payment-order-view%20copy.js.map