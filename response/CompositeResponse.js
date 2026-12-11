

export default class CompositeResponse {
    #response;

    #body;

    constructor(response) {
        this.#response = response;
    }

    async deserialize() {
        this.#body = await this.#response.json();
        return this.#body;
    }


    static fromResponse(response) {
        return new CompositeResponse(response);
    }


    async getResponse(name) {
        const body = this.#body || await this.deserialize();
        this.#body = body;
        return body.compositeResponse.find(r => r.referenceId === name);
    }
}
