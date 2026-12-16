import SObject from './SObject.js';
import Order from './Order.js';


const DEFAULT_QUANTITY = 1;

export default class OrderItem extends SObject {



    static index = 0;

    Id;

    Name;

    PricebookEntryId;

    Product2Id;

    UnitPrice;

    Contact__c;

    Description;

    Quantity;




    constructor() {
        super();
    }







    toSObject(withResourceMetadata = false) {

        // url can also be in attributes.
        const attributes = { type: "OrderItem" };
        //  const attributes = { type: "OrderItem", referenceId: "refItem" + (++OrderItem.index) };


        return { attributes, ...this };
    }


    getAttributes() {
        return { type: "OrderItem" };
    }



}
