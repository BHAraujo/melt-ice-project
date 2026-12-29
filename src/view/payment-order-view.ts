export class PaymentOrderPageView {
    // private form: HTMLFormElement
    private promptOutput: HTMLOutputElement;
    private synchronizePayments: HTMLButtonElement
    private orderProgressPage: HTMLButtonElement

     

    constructor() {
        // this.form = document.querySelector<HTMLFormElement>('#orderForm')!;
        this.promptOutput = document.querySelector<HTMLOutputElement>('#payment-order-output')!;
        this.synchronizePayments = document.querySelector<HTMLButtonElement>('#synchronize-payments')!;
        this.orderProgressPage = document.querySelector<HTMLButtonElement>('#order-progress-page')!;


       
    }

    // onFormSubmit(handler: (event: SubmitEvent) => void) {
    //     this.form.addEventListener('submit', handler)
    // }
    
    setOutputPrompt(text: string) {
        this.promptOutput.textContent = text || '';
    }

    startSynchronizePayments() {
        return this.synchronizePayments 
    }

    redirectOrderProgressPageButton(): HTMLButtonElement {
    return this.orderProgressPage;
    }


} 


