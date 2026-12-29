export class HomePageView {
    constructor() {
        this.form = document.querySelector('#orderForm');
        this.promptOutput = document.querySelector('#prompt-api-output');
        this.clientName = document.querySelector('#sumClient');
        this.clientGender = document.querySelector('#sumGender');
        this.amount = document.querySelector('#sumAmount');
        this.size = document.querySelector('#sumSize');
        this.paymentMethod = document.querySelector('#sumPayment');
        this.paymentOrderPage = document.querySelector('#paymentOrderPage');
    }
    onFormSubmit(handler) {
        this.form.addEventListener('submit', handler);
    }
    setOutputPrompt(text) {
        this.promptOutput.textContent = text || '';
    }
    getClientNameValue() {
        return this.clientName.textContent?.trim() ?? '';
    }
    getClientGenderValue() {
        return this.clientGender.textContent?.trim() ?? '';
    }
    getAmountValue() {
        return parseInt(this.amount.textContent ?? '0', 10) || 0;
    }
    getSizeValue() {
        return this.size.textContent?.trim() ?? '';
    }
    getPaymentMethodValue() {
        return this.paymentMethod.textContent?.trim() ?? '';
    }
    redirectPaymentOrderPage() {
        return this.paymentOrderPage;
    }
}
//# sourceMappingURL=home-view%20copy.js.map