
import type { Order } from '../controller/payment-order-contoller';

export class ServiceApi {
    private baseUrl:string = ''

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl
    }
    
   async saveOrder(order: Order) {
    
        const response = await fetch(`${this.baseUrl}/create-new-order`,
                                   {
                                    method: 'POST',
                                    body: JSON.stringify(order),
                                    headers: { 'Content-Type': 'application/json' }
                                });
        const data =   await response.text(); 
     
        return data
    }


    async updateOrderProgressStatus(orderProgressId: string, orderProgressStatus: string) {
    
        const response = await fetch(`${this.baseUrl}/update-order-progress-status`,
                                   {
                                    method: 'PUT',
                                    body: JSON.stringify({orderProgressId: orderProgressId, orderProgressStatus: orderProgressStatus}),
                                    headers: { 'Content-Type': 'application/json' }
                                });
        const data = await response.text(); 
     
        return data
    }

     async getAllOrderAsPaidCurrentDay() {
    
        const response = await fetch(`${this.baseUrl}/get-all-order-by-current-date-as-paid`,
                                   {
                                    method: 'GET',                        
                                    headers: { 'Content-Type': 'application/json' }
                                });
        const data = await response.text(); 
     
        return data
    }

}



