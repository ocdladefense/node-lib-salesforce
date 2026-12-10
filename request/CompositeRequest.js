
import RequestBase from './RequestBase.js';

export default class CompositeRequest extends RequestBase {

    #method = "POST";


    #path = SalesforceRestApi.BASE_URL + 'composite/';




    constructor() {
        super("POST", SalesforceRestApi.BASE_URL + 'composite/');
    }




    addSubRequest(req) {


    }

}
