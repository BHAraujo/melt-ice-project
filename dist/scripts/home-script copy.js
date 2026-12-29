import { HomePageController } from "../controller/home-contoller.js";
import { HomePageView } from "../view/home-view.js";
(async () => {
    const homeView = new HomePageView();
    const homeController = new HomePageController(homeView);
    await homeController.submitPrompt();
    await homeController.displayPrompt();
    await homeController.paymentOrderPageRedirect();
})();
//# sourceMappingURL=home-script%20copy.js.map