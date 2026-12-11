
const API_VERSION = 'v60.0';
/**
 * Represents the base Salesforce API endpoint used for http requests.
 * @static
 * */
const BASE_URL = '/services/data/' + API_VERSION + '/';

export { API_VERSION, BASE_URL };

export default class RequestBase {

    method;

    path;

    body;

    headers = {};

    static INSTANCE_URL;



    constructor(method, path) {
        this.method = method;
        this.path = BASE_URL + path;
    }

    getMethod() {
        return this.method;
    }

    setMethod(method) {
        this.method = method;
    }

    getEndpoint() {
        return this.path;
    }

    getPath() {
        return this.path;
    }

    getUrl() {
        return RequestBase.INSTANCE_URL + this.path;
    }

    setPath(path) {
        this.path = path;
    }

    getBody() {
        return this.body;
    }

    setBody(body) {
        this.body = body;
    }

    getHeaders() {
        return this.headers;
    }

    setHeaders(headers) {
        this.headers = { ...this.headers, ...headers };
    }
}
