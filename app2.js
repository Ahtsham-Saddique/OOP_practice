class Car
{
    start(name)
    {
        this.name=this.name;
        console.log(name +" started!")
    }
    stop(name)
    { this.name=name;
        console.log(name +" stopped!")
    }
}

let mehran = new Car("Mehran");
let XE = new Car("XE");
let start= mehran.start();
console.log(start);

let stop= mehran.stop();
console.log(stop);

let start1= mehran.start("XE");
console.log(start1);

let stop1= mehran.stop("XE");
console.log(stop1);



 
