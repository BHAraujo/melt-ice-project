function toBrazilISO(date) {
    const local = date.toLocaleString('sv-SE', { timeZone: 'America/Sao_Paulo' });
    return local.replace(' ', 'T') + '-03:00';
}
export class HomePageController {
    constructor(view, paymentOrderController) {
        this.paymentAsPendingList = [];
        this.view = view;
        this.paymentOrderController = paymentOrderController;
    }
    async submitPrompt() {
        this.view.onFormSubmit(async (event) => {
            event.preventDefault();
            const createdDate = toBrazilISO(new Date());
            const clientName = this.view.getClientNameValue();
            const clientGender = this.view.getClientGenderValue();
            const amount = this.view.getAmountValue();
            const sizeOrder = this.view.getSizeValue();
            const paymentMethodOrder = this.view.getPaymentMethodValue();
            const fruitName = this.view.getFruitNameValue();
            const totalPrice = this.view.getTotalPriceValue();
            console.log(createdDate);
            const newOrder = { clientName: clientName,
                clientGender: clientGender,
                amount: amount,
                sizeOrder: sizeOrder == 'P · Pequeno' ? 'P' : 'M',
                paymentMethod: paymentMethodOrder,
                paymentStatus: 'Pending',
                createdDate: new Date(createdDate).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' }),
                orderProgressStatus: "Wait",
                fruitName: fruitName,
                totalPrice: totalPrice
            };
            console.log(newOrder);
            this.paymentAsPendingList.push(newOrder);
            //Save all date on session Storage
            sessionStorage.setItem('paymentAsPendingList', JSON.stringify(this.paymentAsPendingList));
            console.log(this.paymentAsPendingList);
            this.displayPrompt(JSON.stringify(this.paymentAsPendingList));
        });
    }
    async paymentOrderPageRedirect() {
        const button = this.view.redirectPaymentOrderPageButton();
        if (!button)
            return;
        button.addEventListener('click', () => {
            window.location.href = '../templates/payment-order.html';
        });
    }
    async displayPrompt(message = 'Hello World!!!') {
        this.view.setOutputPrompt(message);
    }
}
//# sourceMappingURL=home-contoller.js.map