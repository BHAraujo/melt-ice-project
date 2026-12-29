import { ServiceApi } from "../service/serviceApi.js";
import type { OrderProgressPageView } from "../view/order-progress-view.js";



export class OrderProgressController {
    private view: OrderProgressPageView
    private serviceApi: ServiceApi

    constructor(view: OrderProgressPageView, serviceApi: ServiceApi) {
        this.view = view
        this.serviceApi = serviceApi
    
    }

     async synchronizeOrdersDataOnNeo4j() {
      
        
        this.view.startSynchronizeOrder().addEventListener('click', async (event) => {
        const ordersList = JSON.parse(sessionStorage.getItem('paymentAsPaidList')!)
        console.log('clicou!', event.currentTarget); 
        console.log(ordersList)

        const orderAsDoneList = ordersList.filter((order: any) => order.orderProgressStatus === 'Done');


         const responses = await Promise.all(
                    orderAsDoneList.map((order:any) =>
                    this.serviceApi.updateOrderProgressStatus(order.orderProgressId, order.orderProgressStatus)
                )
            )
            sessionStorage.setItem('paymentAsPaidList', JSON.stringify(responses)) 

        });
    }

    async displayPrompt(message: string = 'Hello World!!!'){
        
        this.view.setOutputPrompt(message)
    }
}