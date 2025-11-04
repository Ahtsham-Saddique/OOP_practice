class user
{
    constructor(name,email)
    {
        this.name=name;
        this.email=email;
    }

    viewData()
    {
        console.log("User can  view the data here ! ")
    }
}
class B{
    constructor()
    {
        this.Ahtsham = new user('Ahtsham',
    'ahtsham@55gmail.com');


    console.log(this.Ahtsham.name);
    console.log(this.Ahtsham.email);
    console.log(this.Ahtsham.viewData());

    
}

}

    let obj = new B();


class Admin extends  user{
    editData()
    {
        console.log("User can edit data!")
    }
}

let Admi = new Admin();
console.log(Admi.editData());
console.log(Admi.viewData());
