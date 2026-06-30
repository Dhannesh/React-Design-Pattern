# A Messy Feedback Form

Now that we understand **State** and **Ref**, let's build a real-world example.

Suppose we want to create a **Feedback Form**.

The form contains:

- Name
- Email
- Message
- Submit Button

A beginner might build it like this:

```jsx
function FeedbackForm() {

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const messageRef = useRef(null);

    function handleSubmit(e) {
        e.preventDefault();

        if (!name) {
            alert("Name is required");
            return;
        }

        if (!email.includes("@")) {
            alert("Invalid Email");
            return;
        }

        if (!messageRef.current.value) {
            messageRef.current.focus();
            return;
        }

        console.log({
            name,
            email,
            message: messageRef.current.value
        });
    }

    return (
        <form onSubmit={handleSubmit}>

            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <textarea ref={messageRef} />

            <button>Submit</button>

        </form>
    );
}
```

---

# Why is this a Problem?

At first glance,

everything works correctly.

But look carefully.

```
Name

↓

State
```

```
Email

↓

State
```

```
Message

↓

Ref
```

Two different techniques are being used to manage the same form.

This breaks consistency.

---

# Problems with this Approach

## Problem 1

No Single Source of Truth

```
Name

↓

State
```

```
Email

↓

State
```

```
Message

↓

Ref
```

The application now has **two different places** to look for data.

---

## Problem 2

Validation Becomes Hard

Imagine checking

```
Is form valid?
```

Now you must check

```
State

AND

Ref
```

instead of

```
State Only
```

---

## Problem 3

Resetting Form

Normally,

```
setForm({
    name:"",
    email:"",
    message:""
})
```

would reset everything.

But now,

```
messageRef.current.value=""
```

must also be written separately.

---

## Problem 4

Testing

Testing frameworks like

- React Testing Library
- Cypress

prefer predictable State.

Mixing Ref makes tests more complicated.

---

# Design Principle

> **One Form → One Source of Truth**

That source should usually be **React State**.

---

# Controlled Components

React solves this problem using the **Controlled Component Pattern**.

---

## Definition

A Controlled Component is

> A form element whose value is completely controlled by React State.

Instead of allowing the browser to manage the value,

React manages it.

---

# How Controlled Components Work

```
User Types

↓

onChange()

↓

State Updates

↓

React Re-renders

↓

Input Displays Updated Value
```

Notice

The browser never becomes the source of truth.

React State always is.

---

# Controlled Input Example

```jsx
const [name, setName] = useState("");
```

```jsx
<input

    value={name}

    onChange={(e)=>setName(e.target.value)}

 />
```

Two things are mandatory.

```
value

+

onChange
```

Without both,

it is not a proper controlled component.

---

# Controlled Form Pattern

Instead of multiple states,

the instructor recommends

using **one object**.

Instead of this:

```jsx
const [name,setName]=useState("");
const [email,setEmail]=useState("");
const [message,setMessage]=useState("");
```

Create

```jsx
const [form,setForm]=useState({

    name:"",

    email:"",

    message:""

});
```

---

# Why One Object?

Because

```
Name

Email

Message

```

all belong to

```
Feedback Form
```

They naturally belong together.

---

# Benefits

Instead of

```
setName()

setEmail()

setMessage()
```

we only need

```
setForm()
```

---

# Reading Values

```
form.name
```

```
form.email
```

```
form.message
```

Everything comes from one place.

---

# Generic handleChange Pattern

Instead of creating

```
handleNameChange()

handleEmailChange()

handleMessageChange()
```

we create only one function.

```jsx
function handleChange(e){

    const {name,value}=e.target;

    setForm({

        ...form,

        [name]:value

    });

}
```

---

# Understanding the Magic

Suppose

```jsx
<input

name="email"

/>
```

User types

```
abc@gmail.com
```

React receives

```
name="email"

value="abc@gmail.com"
```

Now

```jsx
[name]:value
```

becomes

```jsx
email:"abc@gmail.com"
```

Automatically.

---

# Complete Flow

```
User Types

↓

onChange

↓

handleChange()

↓

setForm()

↓

State Updated

↓

React Re-renders

↓

Latest Value Displayed
```

---

# Why Name Attribute is Important

Every input must contain

```jsx
name="name"
```

```jsx
name="email"
```

```jsx
name="message"
```

because

```jsx
const {name,value}=e.target;
```

depends on it.

Without

```
name=""
```

the generic handler cannot know

which property should be updated.

---

# Controlled Form Example

```jsx
const [form,setForm]=useState({

    name:"",

    email:"",

    message:""

});
```

```jsx
<input

    name="name"

    value={form.name}

    onChange={handleChange}

/>
```

```jsx
<input

    name="email"

    value={form.email}

    onChange={handleChange}

/>
```

```jsx
<textarea

    name="message"

    value={form.message}

    onChange={handleChange}

/>
```

---

# Updating State

```jsx
setForm({

    ...form,

    [name]:value

});
```

### Step 1

Copy old object

```jsx
...form
```

↓

```
{

name,

email,

message

}
```

---

### Step 2

Overwrite only one property

```
[name]

↓

email
```

↓

```
email:"new@email.com"
```

Everything else stays unchanged.

---

# Why Spread Operator?

Without

```jsx
...form
```

you would lose the existing fields.

Wrong

```jsx
setForm({

    email:value

});
```

Result

```
{

email:"abc@gmail.com"

}
```

Name and Message disappear.

Correct

```jsx
setForm({

...form,

email:value

});
```

---

# Single Source of Truth

Now every value lives here.

```
form

│

├── name

├── email

└── message
```

Validation

↓

Reset

↓

Submission

↓

Rendering

Everything uses the same object.

---

# Why This Pattern is Industry Standard

Libraries like

- Formik
- React Hook Form
- Mantine Forms
- Ant Design Forms

all rely on the same principle.

```
One Form

↓

One State Object

↓

Predictable UI
```

---

# Advantages of Controlled Components

✅ Predictable

✅ Easy Validation

✅ Easy Reset

✅ Easy Testing

✅ Live Preview

✅ Conditional Rendering

✅ Dynamic Forms

✅ Better Debugging

---

# Interview Questions

### Why use one state object instead of multiple states?

Because all fields belong to the same form and can be managed together, making updates, validation, reset, and submission easier.

---

### Why is `name` attribute important?

Because the generic `handleChange()` function uses it to determine which property in the state object should be updated.

---

### What is the source of truth in a controlled component?

**React State.**

---

# Key Takeaways

- Never mix State and Ref for storing form values.
- Keep all form values inside one State object.
- Use one generic `handleChange()`.
- Every controlled input must have:
  - `value`
  - `onChange`
  - `name`
- Controlled Components are the preferred approach for production React applications.