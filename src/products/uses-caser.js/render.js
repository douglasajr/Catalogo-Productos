import { createHtml } from "./createHTML"

export const render = (elementId, products) => {
    const element = document.querySelector(elementId)

    if(!element) throw new Error('Elemento Html no exist')

    products.forEach(product => {
        element.innerHTML += createHtml(product)
    });

}