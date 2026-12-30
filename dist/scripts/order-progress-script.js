import { OrderProgressController } from "../controller/order-progress-controller.js";
import { PaymentOrderController } from "../controller/payment-order-contoller.js";
import { OrderProgressPageView } from "../view/order-progress-view.js";
import { PaymentOrderPageView } from "../view/payment-order-view.js";
import { paymentOrderController, serviceApi } from "./home-script.js";
(async () => {
    const orderProgressView = new OrderProgressPageView();
    const orderProgressController = new OrderProgressController(orderProgressView, serviceApi);
    await orderProgressController.getallOrdersAsPaid();
    await orderProgressController.displayPrompt(JSON.stringify(sessionStorage.getItem('allOrderOnNeo4jAsPaidCurrentDay')));
    await orderProgressController.synchronizeOrdersDataOnNeo4j();
})();
//# sourceMappingURL=order-progress-script.js.map