import { ServiceApi } from "../service/serviceApi.js";
export class OrderProgressController {
    constructor(view, serviceApi) {
        this.view = view;
        this.serviceApi = serviceApi;
    }
    async synchronizeOrdersDataOnNeo4j() {
        this.view.startSynchronizeOrder().addEventListener('click', async (event) => {
            const ordersList = JSON.parse(sessionStorage.getItem('paymentAsPaidList'));
            console.log('clicou!', event.currentTarget);
            console.log(ordersList);
            const orderAsDoneList = ordersList.filter((order) => order.orderProgressStatus === 'Done');
            const responses = await Promise.all(orderAsDoneList.map((order) => this.serviceApi.updateOrderProgressStatus(order.orderProgressId, order.orderProgressStatus)));
            sessionStorage.setItem('paymentAsPaidList', JSON.stringify(responses));
        });
    }
    async displayPrompt(message = 'Hello World!!!') {
        this.view.setOutputPrompt(message);
    }
}
//# sourceMappingURL=order-progress-controller.js.map