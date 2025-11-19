const formatValue = (value: string | number | boolean) => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
};


const getLength = (value : string | any[] ) => {
    if (typeof value === 'string'){
        return value.length;
    }else {
        return value.length;
    }
}


class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}
const person1 = new Person('john Doe', 30);
const Person2 = new Person('Alice', 25);



const filterByRating = (books:{title: string, rating: number}[]) => {
    return books.filter(book => book.rating >= 4);
}
const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];


const filterActiveUsers = (users:{id: number, name: string, email: string, isActive: boolean}[]) => {
    return users.filter(user => user.isActive === true);
}
const users = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];


interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (myBook: Book) => {
    return `Title: ${myBook.title}, Author ${myBook.author}, publishedYear: ${myBook.publishedYear}, Available: ${myBook.isAvailable}`;
};
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};
printBookDetails(myBook);


const getUniqueValues = (array1:(number | string)[], array2:(number | string)[]): (number | string)[] => {
    let mergedArray = [];
    let index = 0;
    for (let i = 0; i < array1.length; i++){
      mergedArray[index] = array1[i];
      index++;
    }
    for (let j = 0; j < array2.length; j++){  
      mergedArray[index] = array2[j];
      index++;
    }
    let seen: {[key: string]: boolean} = {}
    let output = [];
    let outputIndex = 0;
    for (let i = 0; i < mergedArray.length; i++) {
      let value = mergedArray[i];
      if (value !== undefined && seen[value] !== true) {
        seen[value] = true;
        output[outputIndex] = value;
        outputIndex++;
      }
    }
    return output;
};


const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];
getUniqueValues(array1, array2);



type Product = {
    name:string,
    price:number,
    quantity:number,
    discount?:number
}
const calculateTotalPrice  = (products:Product[]):number=>{
    const totalDiscount =products.reduce((acc,curr)=>{
        return (acc + (curr.price * curr.quantity * (curr.discount || 0))/100)
    },0)
 const totalPrice = products.reduce((acc,curr)=>{
    return acc + curr.price * curr.quantity
 },0)
 return  totalPrice - totalDiscount
}
const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];
calculateTotalPrice(products);




