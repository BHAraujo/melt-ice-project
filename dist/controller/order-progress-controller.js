import { ServiceApi } from "../service/serviceApi.js";
export class OrderProgressController {
    constructor(view, serviceApi) {
        this.view = view;
        this.serviceApi = serviceApi;
    }
    async synchronizeOrdersDataOnNeo4j() {
        this.view.startSynchronizeOrder().addEventListener('click', async (event) => {
            const allOrderOnNeo4jAsPaidCurrentDay = await JSON.parse(sessionStorage.getItem('allOrderOnNeo4jAsPaidCurrentDay'));
            console.log(allOrderOnNeo4jAsPaidCurrentDay);
            const orderAsDoneList = await allOrderOnNeo4jAsPaidCurrentDay.filter((order) => order.orderProgressStatus === 'Done');
            if (orderAsDoneList.lengh > 0) {
                console.log('Pedidos Sincronizados: 0');
                this.view.setStatusSyncLabel(`Pedidos Sincronizados: 0`);
            }
            else {
                const responses = await Promise.all(orderAsDoneList.map((order) => this.serviceApi.updateOrderProgressStatus(order.orderProgressId, order.orderProgressStatus)));
                sessionStorage.setItem('allOrderOnNeo4jAsPaidCurrentDay', JSON.stringify(responses));
                this.view.setStatusSyncLabel(`Pedidos Sincronizados: ${JSON.stringify(responses)}`);
            }
        });
    }
    async displayPrompt(message = 'Hello World!!!') {
        this.view.setOutputPrompt(message);
    }
    async getallOrdersAsPaid() {
        const responses = await this.serviceApi.getAllOrderAsPaidCurrentDay();
        return sessionStorage.setItem('allOrderOnNeo4jAsPaidCurrentDay', JSON.stringify(responses));
    }
}
//# sourceMappingURL=order-progress-controller.js.map