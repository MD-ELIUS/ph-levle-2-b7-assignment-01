// Problem 1

type NumberArray = number[] ;

const filterEvenNumbers = (numbers : NumberArray) : NumberArray => {
    const evenNumbers = numbers.filter(num => num % 2 === 0) ;
    return evenNumbers ;
    
 }




//Problem 2


const reverseString = (str : string) : string => {
    const reversedStr = str.split('').reverse().join('') ;
    return reversedStr
}




// Problem 3 

type StringOrNumber = string | number ;

const checkType = (value : StringOrNumber) : "String" | "Number" => {
   if (typeof value === "string") {
        return "String";
    }
    return "Number";
    
}



// Problem 4

const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
    return obj[key] ;
}




// Problem 5 

interface Book {
    title : string ;
    author: string ;
    publishedYear: number ;
}

const toggleReadStatus = (book: Book ): Book &  { isRead: boolean } => {
   return { ...book,   isRead: true } ;
    
}



// Problem 6

class Person {
    name: string;
    age: number;
    constructor (  name: string, age: number ) {
        this.name = name ;
        this.age = age ;
}
}

class Student extends Person {
    grade: string ;
    constructor ( name: string, age: number,  grade: string ) {
        super(name, age);
        this.grade = grade ;
    }
    getDetails() : string {
        const details = `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}` ;
        return details ;
    }
}


// Problem 7

function getIntersection (arr1: number[], arr2: number[]) : number[] {
    let intersection : number[] = [] ;
    for (let num of arr1) {
        if (arr2.includes(num) && !intersection.includes(num)) {
            intersection.push(num) ;
        }
    }
    return intersection ;
}

