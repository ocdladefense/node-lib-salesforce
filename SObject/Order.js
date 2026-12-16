import SObject from './SObject.js';

const POSTING_ENTITY_INVOICE = "Invoice";
const POSTING_ENTITY_RECEIPT = "Receipt";
const DEFAULT_POSTING_ENTITY = POSTING_ENTITY_INVOICE;
const DEFAULT_ORDER_ORIGIN = "Test Order";
const PAYMENT_METHOD_INVOICE = "invoice";





export default class Order extends SObject {


    AccountId;

    Contact__c;

    OrderItems = [];

    PaymentMethodId = null;

    Pricebook2Id = null;

    Status = "Draft";

    Id;

    TotalAmount;

    BillToContact = {};




    constructor(accountId, contactId) {
        super();
        this.AccountId = accountId;
        this.Contact__c = contactId;
    }


    getId() {
        return this.Id;
    }

    refresh(orderInsert) {
        this.Id = orderInsert.Id;
        this.OrderNumber = orderInsert.OrderNumber;
        this.BillToContact = {
            Id: orderInsert.BillToContactId,
            FirstName: orderInsert.BillToContact.FirstName,
            LastName: orderInsert.BillToContact.LastName,
            Email: orderInsert.BillToContact.Email
        };
        this.TotalAmount = orderInsert.TotalAmount;
    }




    // Prepare the body of the composite request for INSERTING this object.
    toSObject() {

        const SObject = {
            AccountId: this.AccountId,
            EffectiveDate: new Date().toISOString().split('T')[0],
            Status: this.Status,
            Pricebook2Id: this.Pricebook2Id,
            BillToContactId: this.Contact__c,
            PostingEntity__c: DEFAULT_POSTING_ENTITY,
            Origin__c: DEFAULT_ORDER_ORIGIN,
        };

        return SObject;
    }

    toTree() {
        return { ...this.toSObject(), OrderItems: this.getOrderItems().map(item => item.toSObject()) }
    }

    getAttributes() {
        return { type: "Order" };
    }


    getStatus() {
        return this.Status;
    }



    setPaymentMethod(paymentMethodId) {
        this.PaymentMethodId = paymentMethodId;

        if (this.PaymentMethodId == PAYMENT_METHOD_INVOICE)
        {
            this.PostingEntity__c = POSTING_ENTITY_INVOICE;
        } else
        {
            this.PostingEntity__c = POSTING_ENTITY_RECEIPT;
        }
    }


    setPricebook2Id(standardPricebookId) {
        this.Pricebook2Id = standardPricebookId;
    }


    addLines(orderLines) {
        this.OrderItems.push(...orderLines);
    }

    getOrderItems() {
        return this.OrderItems || [];
    }





    getDescription() {
        const productQuantities = new Map();

        for (const line of this.getOrderItems())
        {
            const quantity = productQuantities.get(line.name) ?? 0;
            productQuantities.set(line.name, quantity + line.quantity);
        }

        const description = [...productQuantities]
            .map(([name, quantity]) => `${quantity} x ${name}`)
            .join(", ")
            .slice(0, 255);

        return description;
    }






    extract(prop) {

        let vals = [];

        for (let orderLine of this.OrderItems)
        {
            vals.push(orderLine[prop]);
        }
        return vals;
    }




    isCreditCard() {
        return Order.isCreditCardOrder(this.PaymentMethodId);
    }


    static toAuthNetLineItems(orderLines, APIContracts) {
        const itemList = orderLines.map(line => {
            const item = new APIContracts.LineItemType();

            item.setItemId(line.Id);
            item.setName(line.Name.slice(0, 31));
            item.setDescription((line.Description ?? "").slice(0, 255));
            item.setQuantity(line.Quantity);
            item.setUnitPrice(line.UnitPrice);

            return item;
        });

        return itemList;
    }


    static isCreditCardOrder(paymentMethodId) {
        return paymentMethodId !== PAYMENT_METHOD_INVOICE;
    }


}








export function hashContactIds(arr) {
    // Join array with a separator to preserve string boundaries
    const combinedString = arr.join('|');
    let hash = 0;

    for (let i = 0; i < combinedString.length; i++)
    {
        const char = combinedString.charCodeAt(i);
        // Bitwise operations to generate the 32-bit integer hash
        hash = ((hash << 5) - hash) + char;
        hash |= 0; // Convert to a 32-bit integer
    }

    // Return an unsigned 32-bit integer string in base 36 (alphanumeric)
    return (hash >>> 0).toString(36).padStart(7, '0');
}



export function getOrderTotal(orderLines) {
    return Object.values(orderLines).reduce(
        (sum, item) => sum + item.UnitPrice,
        0
    );
}






