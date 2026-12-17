class Cake {
    #lagen;
    #kleur;
    #smaak;
    constructor(lagen, kleur, smaak) {
        this.#lagen = lagen;
        this.#kleur = kleur;
        this.#smaak = smaak;
    }
    laag() {
        return this.#lagen;
    }
    kleur() {
        return this.#kleur;
    }
    smaak() {
        return this.#smaak;
    }
    changelaag() {
        this.#lagen = newlagen;
    }
    changekleur() {
        this.#kleur = newkleur;
    }
    changesmaak() {
        this.#smaak = newsmaak;
    }
}

const cake1 = new Cake(3, "bruin", "chocolade");
const cake2 = new Cake(1, "roze", "aardbei");
const cake3 = new Cake(2, "wit", "slagroom");
const cake4 = new Cake(5, "rood", "chocolade");
const cake5 = new Cake(5, "blauw", "slagroom");

let cakes = [cake1, cake2, cake3, cake4, cake5];
