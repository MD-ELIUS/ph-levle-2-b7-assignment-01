## Level-2 B7 Assignment-01

### 1.  Why is `any` labeled a "type safety hole," and why is `unknown` the safer choice for handling unpredictable data? Explain the concept of type narrowing.

#### Introduction

We know `typescript` is designed to handle runtime error and ensures safe type. But the `any` type breaks this safety. It can not handle the runtime error. On the other hand `unknown` is safer because it forces check types before usage.

#### description

`any` type instructs the `typescript` compiler to ignore type checking for that specific variable. Which create a hole and allow to access all incorrect data types and does not show runtime error.

```
let myData: any = "Hello World";  

myData.map((item: any) => console.log(item));

// This will not show an error initially when typing. though string don,t support .map () and it will crash at run-time.

```

`unknown` type also holds any type of variable but prevent to do an operation until you define the type of that variable. This ensures a safety check and prevent to run incorrect data types. which prevent run-time error. So that if we want to store data into an `unknown` type first we need to narrow its type by checking it using type guard like `typeof`. This process is called `type narrowing`.

```
let myData: unknown = "Hello World";
myData.toUpperCase();

// This will show an error immediately that myData type is unknown.

if (typeof myData === "string") {
    console.log(myData.toUpperCase()); 
}

// This will work perfectly inside this block because here myData type is declared.


```

#### Conclusion

So finally we understand that `any` type allows to hold any type of data and does not show any error during type a operation with this variable but `unknown` type also allows to hold any type of data but show error during type a operation with this variable until the type is declared.
