import productStore, { Filter } from '../store/products.store'
import html from './app.html?raw'
import { render } from './uses-caser.js/render'

// console.log(getProducts())
const Elements = {
    productUl: '#product-list',
    divBotones: '.botones-filtro'
}

productStore.initStore()

export const App = (elementId) => {

    const renderProduct = () => {
        const productList = productStore.getProducts()
        const element = document.querySelector(Elements.productUl)

        element.innerHTML = ''

        render(Elements.productUl, productList)

    }

    (() => {
        const app = document.createElement('div')
        app.innerHTML = html
        document.querySelector(elementId).append(app)
        renderProduct()
    })()

    //Referecia Html

    //Casos de uso para agg un producto
    const btnAddProducts = document.querySelector('#add-product-btn')
    const productList = document.querySelector(Elements.productUl)
    const btnFilter = document.querySelectorAll(Elements.divBotones)
    //Elementos de la Modal
    const modal = document.querySelector('.modal')
    const btnsModal = document.querySelectorAll('.buttons button')
    const inputName = document.querySelector('#product-name')
    const inputPrice = document.querySelector('#product-price')
    const inputType = document.querySelector('#product-cat')

    //Variables
    let nameProduct = ''
    let priceProduct = ''
    let typeProduct = ''



    btnAddProducts.addEventListener('click', (e) => {
        modal.classList.remove('hidden')
    })

    inputName.addEventListener('input', (e) => {
        nameProduct = e.target.value.trim()

        // console.log(nameProduct)
    })

    inputPrice.addEventListener('input', (e) => {
        priceProduct = e.target.value

        // console.log(priceProduct)
    })


    inputType.addEventListener('input', (e) => {
        typeProduct = e.target.value

        // console.log(typeProduct)
    })


    btnsModal.forEach(btn => {
        const text = btn.textContent.trim().toLocaleLowerCase()

        if (text.includes('agregar')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault()
                productStore.addNewProduct(nameProduct, priceProduct, typeProduct)
                renderProduct()
                inputName.value = ''
                inputPrice.value = ''
                inputPrice.value = ''


                console.log(productStore.getProducts())
                alert('Producto Creado')
                modal.classList.add('hidden')
            })
        } else {
            btn.addEventListener('click', () => {
                inputName.value = ''
                inputPrice.value = ''
                inputPrice.value = ''
                modal.classList.add('hidden')
            })
        }


    })

    productList.addEventListener('click', (e) => {
        if (!e.target.classList.contains('delete-btn')) return

        const element = e.target.closest('[data-id]');
        if (!element) return;

        const id = element.getAttribute('data-id');
        productStore.deleteProduct(id);
        renderProduct();
    })

    btnFilter.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const text = e.target.textContent.toLocaleLowerCase();

            switch (text) {
                case 'hogar':
                    productStore.changeFilter(Filter.Hogar);
                    break;
                case 'electronica':
                    productStore.changeFilter(Filter.Electronica);
                    break;
                case 'ropa':
                    productStore.changeFilter(Filter.Ropa);
                    break;
                default:
                    productStore.changeFilter(Filter.All);
                    break;
            }

            renderProduct();
        });
    });



}


