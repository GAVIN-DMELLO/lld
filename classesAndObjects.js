class Car{
  constructor(name , model){
    this.name = name ;
    this.model = model;
  }

  greet(){
    console.log(this.name)
  }
}


const car = new Car("toyota" , "corolla");

car.greet();