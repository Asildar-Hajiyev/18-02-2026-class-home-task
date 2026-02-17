let sinif = document.getElementById('sinif')

class Sinif {
    constructor(ad,yas,kurs) {
        this.ad = ad;
        this.yas = yas;
        this.kurs = kurs
    }

    yoxla(){
         sinif.innerHTML += 
           `
            <li>${this.ad}(${this.yas} yas) - Kurs: ${this.kurs} </li>
           `
        }
}

const MenimSinifim1 = new Sinif('Rafael', 20 , 'Matematika')
const MenimSinifim2 = new Sinif('Ilkin', 19 , 'Komputer muhendisliyi')
const MenimSinifim3 = new Sinif('Hesen', 22 , 'Informasiya texnologiyalari')

MenimSinifim1.yoxla()
MenimSinifim2.yoxla()
MenimSinifim3.yoxla()
