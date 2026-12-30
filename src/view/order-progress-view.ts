export class OrderProgressPageView {
    // private form: HTMLFormElement
    private promptOutput: HTMLOutputElement;
    private synchronizePayments: HTMLButtonElement
    private statusSyncLabel: HTMLSpanElement
    


    constructor() {
        // this.form = document.querySelector<HTMLFormElement>('#orderForm')!;
        this.promptOutput = document.querySelector<HTMLOutputElement>('#order-progress-output')!;
        this.synchronizePayments = document.querySelector<HTMLButtonElement>('#synchronize-orders')!;
        this.statusSyncLabel = document.querySelector<HTMLSpanElement>('#status-sync-label')!;
       
    }

    // onFormSubmit(handler: (event: SubmitEvent) => void) {
    //     this.form.addEventListener('submit', handler)
    // }
    
    setOutputPrompt(text: string) {
        this.promptOutput.textContent = text || '';
    }

    startSynchronizeOrder() {
        return this.synchronizePayments 
    }

    setStatusSyncLabel(text: string) {
        this.statusSyncLabel.textContent = text || '';
    }

}






