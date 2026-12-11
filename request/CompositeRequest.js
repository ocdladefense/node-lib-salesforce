
import RequestBase from './RequestBase.js';

export default class CompositeRequest extends RequestBase {

    #method = "POST";

    #requests = [];






    constructor() {
        super("POST", 'composite');
    }




    addRequest(req) {
        this.#requests.push(req);
    }


    getBody() {
        return {
            allOrNone: true,
            compositeRequest: this.#requests.map(req => {
                return {
                    method: req.getMethod(),
                    url: req.getPath(),
                    referenceId: req.getReferenceId(),
                    body: req.getBody(),
                };
            })
        };
    }

}
