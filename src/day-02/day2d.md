# When Should We Mix State and Ref?

One of the biggest misconceptions among beginners is:

> **"Never use State and Ref together."**

This is **not true**.

React applications often use **State** and **Ref** together, but **each should have a separate responsibility**.

The golden rule is:

> **Use State for Data.**
>
> **Use Ref for DOM interactions.**

---

# Correct Combination

Imagine a feedback form.

We need to store:

- Name
- Email
- Message

These are **data**, so they belong in **State**.

At the same time,

if validation fails,

we want the cursor to automatically move to the invalid field.

This is **DOM manipulation**, so it belongs to **Ref**.

```
State

↓

Stores Form Data

(Name, Email, Message)
```

```
Ref

↓

Accesses DOM

(Focus, Scroll, Selection)
```

---

# Example

```jsx
const [form, setForm] = useState({
  name: "",
  email: "",
  message: "",
});

const nameRef = useRef(null);
const emailRef = useRef(null);
const messageRef = useRef(null);
```

Now every input has

```jsx
<input ref={nameRef} value={form.name} onChange={handleChange} name="name" />
```

Notice

The **value** comes from **State**

The **DOM reference** comes from **Ref**

Each has only one responsibility.

---

# Validation Example

```jsx
function handleSubmit(e) {
  e.preventDefault();

  if (!form.name) {
    nameRef.current.focus();

    return;
  }

  if (!form.email.includes("@")) {
    emailRef.current.focus();

    return;
  }

  if (!form.message) {
    messageRef.current.focus();

    return;
  }

  console.log(form);
}
```

---

# Flow Diagram

```
Submit

↓

Check State

↓

Invalid?

↓

YES

↓

Focus using Ref

↓

User Corrects

↓

State Updates

↓

Submit Again
```

Notice carefully:

The **decision** comes from **State**.

The **action** (focus) comes from **Ref**.

---

# Responsibility Separation

```
State

↓

Validation

Submission

Business Logic

Rendering
```

```
Ref

↓

Focus

Scroll

DOM Access

Text Selection
```

This is considered the **best practice**.

---

# Uncontrolled Components

Controlled components are not the only way.

React also supports **Uncontrolled Components**.

---

## Definition

An **Uncontrolled Component** is a form element whose value is managed by the browser (DOM) instead of React State.

In this approach,

React does not track every keystroke.

The browser stores the value.

---

# Traditional HTML Example

```html
<form>
  <input name="username" />

  <button>Submit</button>
</form>
```

HTML has worked like this for decades.

React allows us to use the same approach.

---

# Uncontrolled Component Using Ref

One approach is:

```jsx
const nameRef = useRef(null);
```

```jsx
<input ref={nameRef} />
```

During submission

```jsx
const name = nameRef.current.value;
```

Instead of State,

the value is taken directly from the DOM.

---

# Flow

```
User Types

↓

Browser Stores Value

↓

Submit

↓

Read DOM

↓

Process Data
```

React State is never involved.

---

# Another Better Uncontrolled Pattern

The instructor recommends an even simpler approach.

Use **FormData**.

---

# FormData Example

```jsx
function handleSubmit(e) {
  e.preventDefault();

  const formData = new FormData(e.target);

  console.log(formData.get("name"));
}
```

No State.

No Ref.

Just HTML.

---

# Why FormData?

Browser already knows every field inside a form.

FormData simply collects them.

```
Form

↓

Browser

↓

FormData

↓

JavaScript Object
```

---

# When to Use FormData

Perfect for

- Newsletter
- Contact Button
- Search Form
- Login Prototype
- MVP
- Quick Demo

---

# Controlled vs Uncontrolled

| Feature         | Controlled  | Uncontrolled |
| --------------- | ----------- | ------------ |
| Source of Truth | React State | DOM          |
| Re-render       | Yes         | No           |
| Validation      | Easy        | Hard         |
| Reset           | Easy        | Hard         |
| Testing         | Easy        | Moderate     |
| Dynamic Forms   | Excellent   | Poor         |
| Live Preview    | Yes         | No           |
| Production Apps | Recommended | Limited      |

---

# Which One Should You Choose?

## Controlled

Choose when:

- Large forms
- Validation
- Conditional UI
- Dynamic fields
- Multi-step forms
- Redux
- Context API
- Production applications

---

## Uncontrolled

Choose when:

- Tiny forms
- Newsletter signup
- Simple contact form
- Internal tools
- Quick prototypes

---

# Best Practices

## 1. Keep One Source of Truth

Bad

```
State

+

Ref

↓

Both Store Data
```

Good

```
State

↓

Stores Data

Ref

↓

Stores DOM Reference
```

---

## 2. Group Related State

Bad

```jsx
const [name,setName]=...

const [email,setEmail]=...

const [message,setMessage]=...
```

Better

```jsx
const [form, setForm] = useState({
  name: "",

  email: "",

  message: "",
});
```

---

## 3. Use Generic handleChange()

Instead of

```
handleName()

handleEmail()

handleMessage()
```

Use

```
handleChange()
```

---

## 4. Never Store Form Values in Ref

Bad

```jsx
messageRef.current.value;
```

Good

```jsx
form.message;
```

---

## 5. Use Ref Only for DOM Operations

Examples

- focus()
- scrollIntoView()
- select()
- play()
- pause()

---

# Anti Patterns

## Mixing State and Ref

❌

```
Name

↓

State

Email

↓

Ref

Password

↓

State
```

This creates inconsistent behavior.

---

## Controlled Components for Tiny Forms

For a single newsletter field

```
Email

↓

Submit
```

Using multiple states is unnecessary.

Simple HTML + FormData is enough.

---

## Large Forms as Uncontrolled

Imagine

```
30 Input Fields

Validation

Conditional Rendering

Reset

Errors

Preview
```

Managing this with FormData becomes difficult.

Controlled Components are much easier.

---

# React 19 Improvements

The instructor briefly introduces two new React 19 hooks.

## useFormStatus()

Helps manage

- Pending state
- Disabled buttons
- Loading indicators

without writing extra state.

---

## useActionState()

Simplifies

- Form submission
- Async actions
- Server actions

Very useful in production React applications.

---

# Interview Questions

## What is a Controlled Component?

A component whose value is completely controlled by React State.

---

## What is an Uncontrolled Component?

A component whose value is managed by the DOM instead of React State.

---

## Why is State called the Source of Truth?

Because every UI update is derived from State.

---

## Why doesn't Ref trigger re-render?

Because React does not track changes to `ref.current`.

---

## When should you use Ref?

- Focus input
- Scroll
- Video player
- Canvas
- Timers
- Previous values

---

## Can State and Ref be used together?

Yes.

State should manage **data**.

Ref should manage **DOM interactions**.

---

## Which is preferred in production?

Controlled Components.

---

# Cheat Sheet

```
Need UI Update?

↓

YES

↓

State
```

```
Need DOM Access?

↓

YES

↓

Ref
```

```
Need Validation?

↓

Controlled
```

```
Need Prototype?

↓

Uncontrolled
```

```
Need Dynamic Forms?

↓

Controlled
```

```
Need Focus?

↓

Ref
```

---

# Key Takeaways

- React provides two ways to build forms:
  - Controlled
  - Uncontrolled

- State should be the single source of truth.

- Ref should only be used for DOM access.

- Controlled Components are recommended for most real-world applications.

- Uncontrolled Components are useful for small, simple forms.

- Never store UI data inside Ref unless absolutely necessary.

- React 19 introduces `useFormStatus()` and `useActionState()` to simplify form handling.

---

# Final Summary

## State

- Reactive
- Causes re-render
- Stores UI data
- Source of Truth

---

## Ref

- Persistent
- No re-render
- Stores DOM reference
- Used for focus and other DOM operations

---

## Controlled Components

- React manages values
- Best for production
- Easy validation
- Predictable
- Easy testing

---

## Uncontrolled Components

- Browser manages values
- Simpler
- Less code
- Good for small forms

---

# One-Line Summary

> **Use State when the UI depends on the data, use Ref when you need direct access to the DOM, and prefer Controlled Components for production-ready React applications because they provide predictable, maintainable, and testable forms.**
