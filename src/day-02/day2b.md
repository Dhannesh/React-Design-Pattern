# Counter Example (Using State)

The simplest way to understand **React State** is by building a counter.

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  return (
    <>
      <h2>Count: {count}</h2>

      <button onClick={increment}>
        Increment
      </button>
    </>
  );
}
```

---

## What Happens Internally?

Initially,

```
count = 0
```

UI

```
Count : 0
```

User clicks **Increment**

↓

```
setCount(count + 1)
```

↓

React updates the state

↓

React schedules a re-render

↓

Component function executes again

↓

New UI

```
Count : 1
```

---

## React Rendering Cycle

```
Component Loads

        │
        ▼

 State Initialized

        │
        ▼

User Clicks Button

        │
        ▼

setState()

        │
        ▼

React Detects Change

        │
        ▼

Component Re-renders

        │
        ▼

Updated UI
```

---

# Why React Re-renders

React compares the **old state** with the **new state**.

If the state changes,

React runs the component again.

```
Old State

↓

New State

↓

Different?

↓

YES

↓

Re-render
```

---

# Why State is Reactive

The instructor repeatedly mentions one important concept.

> **State is Reactive.**

Reactive means

> Whenever the state changes,
> the UI automatically reflects the latest value.

Example

```jsx
const [username, setUsername] = useState("");
```

```
User Types

↓

State Changes

↓

React Re-renders

↓

Input Displays Latest Value
```

Everything remains synchronized.

---

# Auto Focus Example (Using Ref)

One of the biggest use cases of **useRef** is accessing DOM elements.

Suppose we want the cursor to automatically appear inside a textbox.

---

## Step 1

Create a reference.

```jsx
const inputRef = useRef(null);
```

Initially,

```
inputRef.current = null
```

because React has not yet rendered the textbox.

---

## Step 2

Attach the ref.

```jsx
<input ref={inputRef} />
```

After rendering,

```
inputRef.current

↓

HTMLInputElement
```

Now React gives us the actual DOM node.

---

## Step 3

Focus the textbox.

```jsx
useEffect(() => {
    inputRef.current.focus();
}, []);
```

---

## Complete Example

```jsx
import { useEffect, useRef } from "react";

function AutoFocusInput() {

    const inputRef = useRef(null);

    useEffect(() => {
        inputRef.current.focus();
    }, []);

    return (
        <input
            ref={inputRef}
            placeholder="Enter Name"
        />
    );
}
```

---

## How It Works

```
Component Mounts

        │
        ▼

Input Created

        │
        ▼

inputRef.current

        │
        ▼

HTML Input Element

        │
        ▼

focus()

        │
        ▼

Cursor Appears
```

---

# Why useRef?

Notice something important.

We never changed the UI.

We simply told the browser,

```
Focus this textbox.
```

That is a **DOM operation**, not a **React State operation**.

Therefore,

✔ useRef

NOT

❌ useState

---

# DOM vs State

| State | Ref |
|--------|-----|
| Stores UI Data | Stores DOM Reference |
| Causes Re-render | No Re-render |
| Reactive | Imperative |
| Used for Data | Used for DOM |

---

# Counter with Ref

Now the instructor demonstrates something very interesting.

Instead of State,

let's create another counter using Ref.

```jsx
const countRef = useRef(0);
```

Display

```jsx
<h2>{countRef.current}</h2>
```

Increment

```jsx
countRef.current++;
```

---

# What Do You Expect?

Many beginners think

```
countRef.current++

↓

UI updates
```

But...

Nothing happens.

---

# Why?

Because

```
Ref Changed

↓

React Doesn't Care

↓

No Re-render
```

React only watches

- Props
- State

It does **not** watch Ref values.

---

# Demonstration

Suppose

```
countRef.current = 0
```

Click

↓

```
countRef.current = 1
```

Click

↓

```
countRef.current = 2
```

Click

↓

```
countRef.current = 3
```

But UI still shows

```
0
```

because the component never re-rendered.

---

# The Interesting Twist

Suppose we also have State.

```jsx
const [count, setCount] = useState(0);

const countRef = useRef(0);
```

Now,

Increment Ref

```
countRef.current++

Current Value = 3
```

Still,

UI

```
0
```

---

Now click

```
setCount(count + 1)
```

React re-renders.

Suddenly,

```
Ref Count

↓

3
```

appears.

---

# Why?

Because

the Ref value was always updated.

It simply wasn't displayed until React rendered again.

```
Ref Changes

↓

Stored

↓

Stored

↓

Stored

↓

State Changes

↓

React Re-renders

↓

Latest Ref Appears
```

---

# Extremely Important Concept

The instructor emphasizes two fundamental properties of Ref.

## Property 1

Ref values persist across renders.

Example

```
Render 1

countRef = 2

↓

Render 2

countRef = 2
```

React never resets it.

---

## Property 2

Updating

```jsx
ref.current
```

never triggers

```
React Re-render
```

This is one of the most common React interview questions.

---

# State vs Ref Lifecycle

```
State

Change

↓

React Notices

↓

Render Again

↓

Updated UI
```

Whereas

```
Ref

Change

↓

React Ignores

↓

No Render

↓

Value Stored
```

---

# Interview Question

## What happens when `ref.current` changes?

Answer:

- The value changes immediately.
- The value persists.
- React does NOT re-render the component.

---

# Common Beginner Mistake

❌ Using Ref for UI Data

```jsx
const nameRef = useRef("");
```

Updating

```jsx
nameRef.current = "John";
```

and expecting

```
<h1>{nameRef.current}</h1>
```

to update automatically.

It won't.

---

# Correct Rule

If the value should appear on the screen,

✅ Use State

If you only need to remember something internally,

✅ Use Ref

---

# Key Takeaways

- `useRef()` is not reactive.
- Updating `ref.current` does not cause rendering.
- Ref values survive every render.
- Refs are perfect for DOM access.
- State is still the source of truth for UI.

---

# Summary

In this section, we learned:

- Counter using State
- Why State triggers rendering
- Auto Focus using Ref
- Counter using Ref
- Why Ref doesn't re-render
- How Ref persists values
- Difference between React-managed data and DOM manipulation