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
export declare class PaymentOrderController {
    private view;
    private serviceApi;
    constructor(view: PaymentOrderPageView, serviceApi: ServiceApi);
    synchronizePaymentsDataOnNeo4j(): Promise<void>;
    orderProgressPageRedirect(): Promise<void>;
    displayPrompt(message?: string): Promise<void>;
}
//# sourceMappingURL=payment-order-contoller.d.ts.map