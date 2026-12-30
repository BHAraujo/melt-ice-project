export class ServiceApi {
    constructor(baseUrl) {
        this.baseUrl = '';
        this.baseUrl = baseUrl;
    }
    async saveOrder(order) {
        const response = await fetch(`${this.baseUrl}/create-new-order`, {
            method: 'POST',
            body: JSON.stringify(order),
            headers: { 'Content-Type': 'application/json' }
        });
        const data = await response.text();
        return data;
    }
    async updateOrderProgressStatus(orderProgressId, orderProgressStatus) {
        const response = await fetch(`${this.baseUrl}/update-order-progress-status`, {
            method: 'PUT',
            body: JSON.stringify({ orderProgressId: orderProgressId, orderProgressStatus: orderProgressStatus }),
            headers: { 'Content-Type': 'application/json' }
        });
        const data = await response.text();
        return data;
    }
    async getAllOrderAsPaidCurrentDay() {
        const response = await fetch(`${this.baseUrl}/get-all-order-by-current-date-as-paid`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' }
        });
        const data = await response.text();
        return data;
    }
}
//# sourceMappingURL=serviceApi.js.map