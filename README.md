## How you implemented TypeScript features and OOP principles.
classes and encapsulation OOPs conceptas i have used in the project which helps in hiding the details of the implementation and product details from the rest of the code where those values are actually used. 

## The challenges you encountered and how you overcame them.
Compiler error were found while API is fetching optional properties. to resolve those cases I had to use undefined fields.
to run the app had to use the .js file instead of .ts file which leads to the requirement of compiling first.

## How you handled asynchronous operations and error management.
I used async/await and Promise<T> to fetch product data from the DummyJSON API without blocking execution, pairing try/catch blocks with custom APIError and ValidationError classes to handle HTTP failures and invalid inputs gracefully.
