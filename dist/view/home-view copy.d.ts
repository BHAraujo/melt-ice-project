export declare class HomePageView {
    private form;
    private promptOutput;
    private clientName;
    private clientGender;
    private amount;
    private size;
    private paymentMethod;
    private paymentOrderPage;
    constructor();
    onFormSubmit(handler: (event: SubmitEvent) => void): void;
    setOutputPrompt(text: string): void;
    getClientNameValue(): string;
    getClientGenderValue(): string;
    getAmountValue(): number;
    getSizeValue(): string;
    getPaymentMethodValue(): string;
    redirectPaymentOrderPage(): HTMLButtonElement;
}
//# sourceMappingURL=home-view%20copy.d.ts.map