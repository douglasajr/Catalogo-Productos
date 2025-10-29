import { Product } from "../models/Product";

export const Filter = {
    All: 'all',
    Hogar: 'hogar',
    Electronica: 'electronica',
    Ropa: 'ropa'
}

const state = {
    products: [
        new Product('Laptop', 25.00, 'Electronica'),
        new Product('Lavadora', 200.00, 'Hogar'),
        new Product('Camiseta Gymshark', 90.00, 'Ropa')],

    filter: Filter.All
}

const getProducts = (filter = state.filter) => {
    // console.log(filter)
    switch (filter) {
        case Filter.All:
            return [...state.products]
        case Filter.Electronica:
            return state.products.filter(p => p.type.toLocaleLowerCase() === filter)
        case Filter.Hogar:
            return state.products.filter(p => p.type.toLocaleLowerCase() === filter)
        case Filter.Ropa:
            return state.products.filter(p => p.type.toLocaleLowerCase() === filter)

    }
}

const initStore = () => {
    loadStore()
    console.log('🦇')
}


const loadStore = () => {
    const saved = localStorage.getItem('products')
    if (!saved) return

    const { products = [], filter = Filter.All } = JSON.parse(saved)

    state.products = products
    state.filter = filter
}


const savedLocalStorage = () => {
    localStorage.setItem('products', JSON.stringify(state))
}

/**
 * 
 * @param {String} name 
 * @param {Number} price 
 * @param {String} type 
 */
const addNewProduct = (name, price, type) => {
    if (name.trim().length === 0 || !price === '' || type.trim().length === 0) throw new Error('No pueden ir campos vacios')

    const newProduct = new Product(name, price, type)
    state.products.push(newProduct)
    savedLocalStorage()
    console.log('Producto Creado')
}
const deleteProduct = (id) => {
    state.products = state.products.filter(p => p.id !== id)
    savedLocalStorage()
    return state.products
}

const changeFilter = (newFilter = Filter.All) => {
    state.filter = newFilter
}

const getCurrentFilter = () => {
    return state.filter
}


// console.log(getProducts())



export default {
    initStore,
    getProducts,
    addNewProduct,
    deleteProduct,
    changeFilter,
}
