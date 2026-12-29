import { PaymentOrderController } from "../controller/payment-order-contoller.js";
import { PaymentOrderPageView } from "../view/payment-order-view.js";
import { paymentOrderController } from "./home-script.js";
(async () => {
    const getPaymentAsPendingList = sessionStorage.getItem('paymentAsPendingList');
    await paymentOrderController.displayPrompt(JSON.stringify(getPaymentAsPendingList));
    await paymentOrderController.synchronizePaymentsDataOnNeo4j();
    await paymentOrderController.orderProgressPageRedirect();
})();
//# sourceMappingURL=payment-order-script.js.map