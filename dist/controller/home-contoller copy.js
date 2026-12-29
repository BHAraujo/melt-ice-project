export class HomePageController {
    constructor(view) {
        this.paymentAsPendingList = [];
        this.view = view;
    }
    async submitPrompt() {
        this.view.onFormSubmit(async (event) => {
            event.preventDefault();
            const clientName = this.view.getClientNameValue();
            const clientGender = this.view.getClientGenderValue();
            const amountOrder = this.view.getAmountValue();
            const sizeOrder = this.view.getSizeValue();
            const paymentMethodOrder = this.view.getPaymentMethodValue();
            const newOrder = { clientName: clientName,
                clientGender: clientGender,
                amountOrder: amountOrder,
                sizeOrder: sizeOrder,
                paymentMethodOrder: paymentMethodOrder,
                paymentStatusOrder: 'Pending'
            };
            this.paymentAsPendingList.push(newOrder);
            console.log(this.paymentAsPendingList);
            this.displayPrompt(JSON.stringify(this.paymentAsPendingList));
        });
    }
    async paymentOrderPageRedirect() {
        this.view.redirectPaymentOrderPage().addEventListener('click', () => {
            window.location.href = '../templates/payment-order.html';
        });
    }
    async displayPrompt(message = 'Hello World!!!') {
        this.view.setOutputPrompt(message);
    }
}
//# sourceMappingURL=home-contoller%20copy.js.map