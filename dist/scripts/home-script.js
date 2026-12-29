import { HomePageController } from "../controller/home-contoller.js";
import { PaymentOrderController } from "../controller/payment-order-contoller.js";
import { ServiceApi } from "../service/serviceApi.js";
import { HomePageView } from "../view/home-view.js";
import { PaymentOrderPageView } from "../view/payment-order-view.js";
const baseUrl = 'http://127.0.0.1:3000';
export const serviceApi = new ServiceApi(baseUrl);
export const paymentOrderView = new PaymentOrderPageView();
export const paymentOrderController = new PaymentOrderController(paymentOrderView, serviceApi);
(async () => {
    const homeView = new HomePageView();
    const homeController = new HomePageController(homeView, paymentOrderController);
    await homeController.submitPrompt();
    // await homeController.displayPrompt()
    await homeController.paymentOrderPageRedirect();
})();
//# sourceMappingURL=home-script.js.map