class Car {
    constructor(brand,price) {
        this.brand = brand
        this.price = price
    }
    elaveEt(){
        let btn = document.getElementById('btn')
        btn.innerHTML = `<button class="m-6 px-5 py-2 duration-300 ease-in rounded-md text-white text-sm font-medium tracking-wider border-none outline-none bg-blue-600 hover:bg-blue-700 cursor-pointer">Model: ${this.brand}, Qiymet: ${this.price} AZN</button>`
    }
}
const myCar = new Car('Bmw',24000)
