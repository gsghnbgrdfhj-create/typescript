"use strict";
// class Car {
//     public brand: string;
//     private color: string;
//     protected speed?: number;
Object.defineProperty(exports, "__esModule", { value: true });
//     constructor(brand: string, color: string) {
//         this.brand = brand;
//         this.color = color;
//     }
//     drive(): void {
//         console.log("car is moving");
//     }
// }
// const car = new Car("X6", "white")
// console.log(car.brand);
// class Admin extends Car{
//     hello():void{
//         console.log(this.speed);
//     }
// }
class user {
    name;
    constructor(name) {
        this.name = name;
    }
    sayhello() {
        console.log("hello user");
    }
}
class techer extends user {
    sayhello() {
        console.log(`hello teacher${this.name}`);
    }
}
class student extends user {
    sayhello() {
        console.log(`hello student${this.name}`);
    }
}
const users = new user("ali");
const techers = new techer("Ahmed");
const students = new student("mohsen");
users.sayhello();
techers.sayhello();
students.sayhello();
