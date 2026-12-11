
import RequestBase from './RequestBase.js';


export default class SObjectsRequest extends RequestBase {



    #SObjects = [];


    constructor(sObject) {
        super("POST", 'composite/sobjects');
    }



    getSObjects() {
        return this.#SObjects;
    }

    setSObjects(sObjects) {
        this.#SObjects = sObjects;
    }


    getReferenceId() {
        return "refSObjects1";
    }

    // This is where we format the attributes, etc.
    getBody(fn) {
        fn = line => line.OrderId = "@{refSObject1.id}";
        if (fn)
        {
            this.#SObjects.forEach(fn);
        }
        let records = this.#SObjects.map(item => item.toSObject(true)).map(item => {
            delete item.Id;
            delete item.Name;
            return item;
        });
        return { allOrNone: true, records };
    }

}
