class AA{
    #private = 5;
    _protect = 10;
    age = 10;

    constructor(){
        
        console.log(this.#private , this._protect , this.age);
    }
}


const ele = new AA();