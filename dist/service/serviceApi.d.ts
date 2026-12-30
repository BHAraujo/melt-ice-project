import type { Order } from '../controller/payment-order-contoller';
export declare class ServiceApi {
    private baseUrl;
    constructor(baseUrl: string);
    saveOrder(order: Order): Promise<string>;
    updateOrderProgressStatus(orderProgressId: string, orderProgressStatus: string): Promise<string>;
    getAllOrderAsPaidCurrentDay(): Promise<string>;
}
//# sourceMappingURL=serviceApi.d.ts.map