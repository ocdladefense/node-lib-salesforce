
import RequestBase from './RequestBase.js';

export default class QueryRequest extends RequestBase {

    #method = "GET";

    #path = 'query/';

    #query;



    constructor(query) {
        const rawSoql = query;
        const encodedQuery = encodeURIComponent(rawSoql).replace(/%40%7B([^%]+)%7D/g, '@{$1}');
        super("GET", "query?q=" + encodedQuery);
        this.#query = query;
    }


    getReferenceId() {
        return "refQuery1";
    }



}
