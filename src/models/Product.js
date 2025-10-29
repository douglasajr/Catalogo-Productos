import { v6 as uuid } from "uuid";


export class Product {
    /**
     * 
     * @param {String} name 
     * @param {Number} price 
     * @param {String} type 
     */
    constructor(name, price, type) {
        this.id = uuid()
        this.name = name
        this.price = price
        this.type = type
    }
}