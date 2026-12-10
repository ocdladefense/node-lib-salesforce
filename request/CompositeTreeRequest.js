
import RequestBase from './RequestBase.js';
import { BASE_URL } from './RequestBase.js';

export default class CompositeTreeRequest extends RequestBase {



    #sObject;


    constructor(sObject) {
        super("POST", 'composite/tree/' + sObject);
    }



    getSObject() {
        return this.#sObject;
    }

}
