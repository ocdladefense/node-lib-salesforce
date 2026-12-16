


export default class SObject {

    #children = [];

    constructor() {
        this.#children = [];
    }


    putAll(partial) {
        Object.assign(this, partial);
    }
}
