export const createHtml = ({id, name, price, type}) => {
    const template = `<li class="product-card" data-id="${id}">
                            <h3 class="product-name">${name}</h3>
                            <p class="product-price">$${price}</p>
                            <p class="product-category">${type}</p>
                            <button class="delete-btn">Eliminar</button>
                        </li>`

    return template
}