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

let cakes = [
    new Cake(3, "bruin", "chocolade"),
    new Cake(1, "roze", "aardbei"),
    new Cake(2, "wit", "slagroom"),
    new Cake(5, "rood", "chocolade"),
    new Cake(5, "blauw", "slagroom")
];
