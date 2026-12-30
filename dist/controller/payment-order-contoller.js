function brToISO(text) {
    const [date, time] = text.split(', ');
    const [day, month, year] = date.split('/');
    return `${year}-${month}-${day}T${time}-03:00`;
}
export class PaymentOrderController {
    constructor(view, serviceApi) {
        this.view = view;
        this.serviceApi = serviceApi;
    }
    async synchronizePaymentsDataOnNeo4j() {
        this.view.startSynchronizePayments().addEventListener('click', async (event) => {
            // Save all date into Neo4j
            const getPaymentsAsPending = JSON.parse(sessionStorage.getItem('paymentAsPendingList'));
            const paidOrders = getPaymentsAsPending.filter(order => order.paymentStatus === 'Paid');
            const pendingOrder = paidOrders.filter(order => order.paymentStatus === 'Pending');
            const responses = await Promise.all(paidOrders.map(order => this.serviceApi.saveOrder({
                clientName: order.clientName,
                clientGender: order.clientGender,
                fruitName: order.fruitName,
                amount: order.amount,
                paymentMethod: order.paymentMethod,
                paymentStatus: order.paymentStatus,
                orderProgressStatus: order.orderProgressStatus,
                createdDate: brToISO(order.createdDate),
                sizeOrder: order.sizeOrder
            })));
            this.view.setOutputPrompt(JSON.stringify(responses));
            this.view.setStatusSyncLabel(`Pagamentos Sincronizados: ${JSON.stringify(responses)}`);
            sessionStorage.setItem('paymentAsPendingList', JSON.stringify(pendingOrder));
            //Get all data current day on Neo4j
            const allOrderOnNeo4jAsPaidCurrentDay = await this.serviceApi.getAllOrderAsPaidCurrentDay();
            sessionStorage.setItem('allOrderOnNeo4jAsPaidCurrentDay', JSON.stringify(allOrderOnNeo4jAsPaidCurrentDay));
        });
    }
    async orderProgressPageRedirect() {
        const button = this.view.redirectOrderProgressPageButton();
        if (!button)
            return;
        button.addEventListener('click', () => {
            window.location.href = '../templates/order-progress.html';
        });
    }
    async displayPrompt(message = 'Hello World!!!') {
        this.view.setOutputPrompt(message);
    }
}
//# sourceMappingURL=payment-order-contoller.js.map