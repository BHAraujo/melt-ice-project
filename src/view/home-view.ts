export class HomePageView {
    private form: HTMLFormElement
    private promptOutput: HTMLOutputElement;
    private clientName: HTMLSpanElement;
    private clientGender: HTMLSpanElement;
    private amount: HTMLSpanElement;
    private size: HTMLSpanElement;
    private paymentMethod: HTMLSpanElement;
    private fruitName: HTMLSpanElement;
    private totalPrice: HTMLSpanElement;
    private paymentOrderPage: HTMLButtonElement
         

    constructor() {
        this.form = document.querySelector<HTMLFormElement>('#orderForm')!;
        this.promptOutput = document.querySelector<HTMLOutputElement>('#home-output')!;
        this.clientName = document.querySelector<HTMLSpanElement>('#sumClient')!;
        this.clientGender = document.querySelector<HTMLSpanElement>('#sumGender')!;
        this.amount = document.querySelector<HTMLSpanElement>('#sumAmount')!;
        this.size = document.querySelector<HTMLSpanElement>('#sumSize')!;
        this.paymentMethod = document.querySelector<HTMLSpanElement>('#sumPayment')!;
        this.fruitName = document.querySelector<HTMLSpanElement>('#sumFruit')!;
        this.totalPrice = document.querySelector<HTMLSpanElement>('#sumTotal')!;
        this.paymentOrderPage = document.querySelector<HTMLButtonElement>('#paymentOrderPage')!;
 
    } 

    onFormSubmit(handler: (event: SubmitEvent) => void) {
        this.form.addEventListener('submit', handler)
    }
    
    setOutputPrompt(text: string) {
        this.promptOutput.textContent = text || '';
    }

    getClientNameValue(): string {
        return this.clientName.textContent?.trim() ?? '';
    }

    getClientGenderValue(): string {
        return this.clientGender.textContent?.trim() ?? '';
    }

    getAmountValue(): number {
        return parseInt(this.amount.textContent ?? '0', 10) || 0;
    } 

    getSizeValue(): string {
        return this.size.textContent?.trim() ?? '';
    }

    getPaymentMethodValue(): string {
        return this.paymentMethod.textContent?.trim() ?? '';
    }

    redirectPaymentOrderPageButton(): HTMLButtonElement {
        return this.paymentOrderPage;
    }

    getFruitNameValue(): string {
        return this.fruitName.textContent?.trim() ?? '';
    }

    getTotalPriceValue(): string {
        return this.totalPrice.textContent?.trim() ?? '';
    }

}


