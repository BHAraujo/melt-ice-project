export class HomePageView {
    constructor() {
        this.form = document.querySelector('#create_recommendation_form');
        this.promptOutput = document.querySelector('#prompt-api-output');
        this.clientName = document.querySelector('#sumClient');
        this.clientGender = document.querySelector('#sumGender');
        this.amount = document.querySelector('#sumAmount');
        this.size = document.querySelector('#sumSize');
        this.paymentMethod = document.querySelector('#sumPayment');
    }
    onFormSubmit(handler) {
        this.form.addEventListener('submit', handler);
    }
    setOutputPrompt(text) {
        this.promptOutput.textContent = text;
    }
    getClientName() {
        return this.clientName.textContent?.trim() ?? '';
    }
    getClientGender() {
        return this.clientGender.textContent?.trim() ?? '';
    }
    getAmount() {
        return parseInt(this.amount.textContent ?? '0', 10) || 0;
    }
    getSize() {
        return this.size.textContent?.trim() ?? '';
    }
    getPaymentMethod() {
        return this.paymentMethod.textContent?.trim() ?? '';
    }
}
//# sourceMappingURL=home.js.map