import type { HomePageView } from "../view/home-view";
import type { PaymentOrderController } from "./payment-order-contoller";
export interface OrderItem {
    clientName: string;
    clientGender: string;
    amount: number;
    sizeOrder: string;
    paymentMethod: string;
    paymentStatus: string;
}
export declare class HomePageController {
    private view;
    private paymentOrderController;
    private paymentAsPendingList;
    constructor(view: HomePageView, paymentOrderController: PaymentOrderController);
    submitPrompt(): Promise<void>;
    paymentOrderPageRedirect(): Promise<void>;
    displayPrompt(message?: string): Promise<void>;
}
//# sourceMappingURL=home-contoller.d.ts.map