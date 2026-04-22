const laptops = [
  { brand: "MSI", model: " Katana", cpu: "i7 ", year: 2022, price: 700 },
  { brand: "Acer", model: " Extensa", cpu: "i5 ", year: 2023, price: 400 },
  { brand: "Lenovo", model:  " Legion", cpu: "i5 ", year: 2022, price: 550 },
  { brand: "Asus", model: " Vi vobook", cpu: "i5 ", year: 2023, price: 500 },
  { brand: "Dell", model: " Vostro", cpu: "i3 ", year: 2023, price: 320 },
  { brand: "HP", model: " ProBook", cpu: "i5 ", year: 2022, price: 500 },
  { brand: "Apple", model: " MacBook Pro", cpu: "i7 ", year: 2022, price: 700 },
  { brand: "Razer", model: " Blade", cpu: "i9 ", year: 2021, price: 900 },
  { brand: "Asus", model: " ZenBook", cpu: "i7 ", year: 2023, price: 550 },
  { brand: "Huawei", model: " Matebook", cpu: "i7 ", year: 2024, price: 750 },
]

const elForm = document.querySelector('.form')
const elInput = document.querySelector('.input')
const elBig = document.querySelector('.big')

const show = (product) => {
    elBig.innerHTML = product.map(pro => `<div class="box">💻
        <h2 class="title">${pro.brand} ${pro.model}</h2>
        <p class="text">${pro.cpu} ${pro.year}</p>
        <p class="price">$${pro.price}</p>        
    </div>`).join('')
}

show(laptops)

elForm.addEventListener('submit', e => {
    e.preventDefault()

    let t = elInput.value.trim()

    const expensive = laptops.filter(pro => pro.price >= 600)
    const chip = laptops.filter(pro => pro.price <= 600)

    if(t >= 600) {
        show(expensive)
    } else {
        show(chip)
    }
})