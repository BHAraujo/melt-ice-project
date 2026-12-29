import type { ServiceApi } from "../service/serviceApi.js";
import type { PaymentOrderPageView } from "../view/payment-order-view.js";


export interface Order {
  clientName: string;
  clientGender: string;
  fruitName: string;
  amount: number;
  paymentMethod: string;
  paymentStatus: string;
  orderProgressStatus: string;
  createdDate: string;
  sizeOrder: string;
}

function brToISO(text: string): string {
  const [date, time] = text.split(', ');
  const [day, month, year] = date!.split('/');
  return `${year}-${month}-${day}T${time}-03:00`;
}

export class PaymentOrderController {
    private view: PaymentOrderPageView
    private serviceApi: ServiceApi
     

    constructor(view: PaymentOrderPageView, serviceApi: ServiceApi) {
        this.view = view
        this.serviceApi = serviceApi
    
    }

    async synchronizePaymentsDataOnNeo4j() {
           
        this.view.startSynchronizePayments().addEventListener('click', async (event: any) => {
            // Save all date into Neo4j
            const getPaymentsAsPending:Order[] = JSON.parse(sessionStorage.getItem('paymentAsPendingList')!)
            const paidOrders = getPaymentsAsPending.filter(order => order.paymentStatus === 'Paid');
                
            const responses = await Promise.all(
                    paidOrders.map(order =>
                    this.serviceApi.saveOrder({
                        clientName: order.clientName,
                        clientGender: order.clientGender,
                        fruitName: order.fruitName,
                        amount: order.amount,
                        paymentMethod: order.paymentMethod,
                        paymentStatus: order.paymentStatus,
                        orderProgressStatus: order.orderProgressStatus,
                        createdDate: brToISO(order.createdDate),
                        sizeOrder: order.sizeOrder
                    })
                )
            )
            sessionStorage.setItem('paymentAsPaidList', JSON.stringify(responses)) 
            // console.log(responses)
        })

    }
 
    async orderProgressPageRedirect() {
        const button = this.view.redirectOrderProgressPageButton();
        if (!button) return;   
        
        button.addEventListener('click', () => {    
            window.location.href = '../templates/order-progress.html';
            
        });
     }

    async displayPrompt(message: string = 'Hello World!!!'){
        
        this.view.setOutputPrompt(message)
    }
}