import { ServiceApi } from "../service/serviceApi.js";
import type { OrderProgressPageView } from "../view/order-progress-view.js";
export declare class OrderProgressController {
    private view;
    private serviceApi;
    constructor(view: OrderProgressPageView, serviceApi: ServiceApi);
    synchronizeOrdersDataOnNeo4j(): Promise<void>;
    displayPrompt(message?: string): Promise<void>;
    getallOrdersAsPaid(): Promise<void>;
}
//# sourceMappingURL=order-progress-controller.d.ts.map