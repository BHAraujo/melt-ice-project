export declare class HomePageView {
    private form;
    private promptOutput;
    private clientName;
    private clientGender;
    private amount;
    private size;
    private paymentMethod;
    private fruitName;
    private totalPrice;
    private paymentOrderPage;
    constructor();
    onFormSubmit(handler: (event: SubmitEvent) => void): void;
    setOutputPrompt(text: string): void;
    getClientNameValue(): string;
    getClientGenderValue(): string;
    getAmountValue(): number;
    getSizeValue(): string;
    getPaymentMethodValue(): string;
    redirectPaymentOrderPageButton(): HTMLButtonElement;
    getFruitNameValue(): string;
    getTotalPriceValue(): string;
}
//# sourceMappingURL=home-view.d.ts.map