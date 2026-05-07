# Level-2 B7 Assignment-01

### 3.  How do `Generics` allow you to build reusable components and functions that stay strictly typed regardless of the data structures passed in?

#### Introduction

In typescripts `Generics` are one of the most powerful features which allows reusable type safe code. It allows to use different types of data within object, class and function with strict type-checking.

#### description

Mainly `Generics` provide a way to create reusable code which allow different data types within same code.While it ensures type safety properly. It prevent to write same function for different data types.

A `Generics` types represent using angle bracket `<T>`. This `T` stands for types. When data is passed into the function the `T` is replaced by the orginal types of that data. 

```

const identity = <T> (value: T): T => { return value; };

// In this function `T` is a generics type parameter for the function. 

const num = identity(10); // number 
const text = identity("Hello"); // string

// When a data type number is passed into the function. The T is replaced by number data type.
// When a data type string is passed into the function. The T is replaced by string data type.

```

#### Conclusion

So we finally understand that `Generics` allow to use different types of data with strict type accuracy within same function, class and components.