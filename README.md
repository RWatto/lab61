# lab61
lab 6.1
1. How does TypeScript enforce type safety in this object-oriented program? Types help catch wrong values and mistakes before the code runs.


2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
Both product types reuse Product’s fields.

3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
Access modifiers control who can use certain fields. These classes use public.

4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
Add SubscriptionProduct extending Product, then override the price method. The same loop can handle it.
