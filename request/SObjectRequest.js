
import RequestBase from './RequestBase.js';


export default class SObjectsRequest extends RequestBase {



    #SObject = null;


    constructor(name) {
        super("POST", 'sobjects/' + name);
    }



    getSObject() {
        return this.#SObject;
    }

    setSObject(sObject) {
        this.#SObject = sObject;
    }


    getReferenceId() {
        return "refSObject1";
    }

    // This is where we format the attributes, etc.
    getBody() {
        return this.#SObject.toSObject();
    }

}
