
import RequestBase from './RequestBase.js';


export default class CompositeTreeRequest extends RequestBase {



    #SObject;


    constructor(sObject) {
        super("POST", 'composite/tree/' + sObject);
    }



    getSObject() {
        return this.#SObject;
    }

    setSObject(sObject) {
        this.#SObject = sObject;
    }


    getReferenceId() {
        return "refOrder1";
    }

    // This is where we format the attributes, etc.
    getBody() {


        const proxy = this.#SObject;
        let order = proxy.toSObject(true);

        const lines = proxy.getOrderItems().map(item => item.toSObject(true));


        return {
            records: [{ attributes: { type: "Order", referenceId: "refOrder1" }, ...order, OrderItems: lines }]
        };
    }

}
