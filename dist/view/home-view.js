export class HomePageView {
    constructor() {
        this.form = document.querySelector('#orderForm');
        this.promptOutput = document.querySelector('#home-output');
        this.clientName = document.querySelector('#sumClient');
        this.clientGender = document.querySelector('#sumGender');
        this.amount = document.querySelector('#sumAmount');
        this.size = document.querySelector('#sumSize');
        this.paymentMethod = document.querySelector('#sumPayment');
        this.fruitName = document.querySelector('#sumFruit');
        this.totalPrice = document.querySelector('#sumTotal');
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
    redirectPaymentOrderPageButton() {
        return this.paymentOrderPage;
    }
    getFruitNameValue() {
        return this.fruitName.textContent?.trim() ?? '';
    }
    getTotalPriceValue() {
        return this.totalPrice.textContent?.trim() ?? '';
    }
}
//# sourceMappingURL=home-view.js.map