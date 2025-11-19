

## ১) Interface আর Type এর মধ্যে পার্থক্য 
TypeScript-এ **interface** আর **type**—দুটোই কোনো object কেমন দেখাবে সেটা ঠিক করে দেয়। পার্থক্য

### **Interface (কোথায় ব্যবহার করব?)**
- সাধারণত object-এর গঠন (shape) ডিফাইন করতে ব্যবহার হয়।
- `extends` দিয়ে অন্য interface থেকে বাড়ানো যায়।
- একই interface আবার লিখলে এটি merge হয়ে যায়। (এটা type পারে না)

```ts
interface User {
  name: string;
  age: number;
}

interface User {
  email: string;
}
// এই দুইটা merge হয়ে যাবে
```

### **Type**
- শুধু object নয়—primitive, union, tuple সবকিছুতেই type ব্যবহার করা যায়।
- Merge হয় না, but intersection দিয়ে combine করা যায়।

```ts
type User = {
  name: string;
  age: number;
};

type Admin = User & {
  role: string;
};
```

নতুন কোনো প্রজেক্টে object structure-এর জন্য সাধারণত **interface** বেশি prefer করা হয়; mixed টাইপের জন্য **type**।

---

## ২) `keyof` কী কাজে লাগে?
`keyof` basically কোনো object-এর সমস্ত key-গুলোকে নিয়ে একটা **union type** বানিয়ে দেয়। মানে object-এর property নামগুলোই তখন type হয়ে যায়।

### উদাহরণ
```ts
type User = {
  name: string;
  age: number;
  email: string;
};

// এখানে keyof User হবে "name" | "age" | "email"
type UserKeys = keyof User;

function getValue(obj: User, key: UserKeys) {
  return obj[key];
}
```

### **কেন দরকার?**
- ভুল key পাস করলে TypeScript error দেবে।
- Dynamic key ব্যবহার করতে হলে safe way দেয়।
- API response / form field / object validation এ ভীষণ useful।

---
