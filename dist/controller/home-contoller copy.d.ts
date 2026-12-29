import type { HomePageView } from "../view/home-view";
export interface OrderItem {
    clientName: string;
    clientGender: string;
    amountOrder: number;
    sizeOrder: string;
    paymentMethodOrder: string;
    paymentStatusOrder: string;
}
export declare class HomePageController {
    private view;
    private paymentAsPendingList;
    constructor(view: HomePageView);
    submitPrompt(): Promise<void>;
    paymentOrderPageRedirect(): Promise<void>;
    displayPrompt(message?: string): Promise<void>;
}
//# sourceMappingURL=home-contoller%20copy.d.ts.map