# React Design Patterns (Day 02)

# Controlled vs Uncontrolled Components

> **Source:** 15 Days of React Design Patterns – Day 02
>
> Topic: Controlled vs Uncontrolled Components
>
> Instructor: Tappas Adhikary

---

# Introduction

Forms are one of the most common features in every React application.

Examples include:

- Login Forms
- Registration Forms
- Contact Forms
- Search Bars
- Feedback Forms
- Checkout Forms

Although forms look simple, they become difficult when we need to implement:

- Validation
- Auto Focus
- Live Preview
- Dynamic Updates
- Error Messages
- Conditional Fields
- Reset Functionality

React provides two different ways to manage form data:

1. **Controlled Components**
2. **Uncontrolled Components**

Understanding when to use each approach is an essential React skill.

---

# Learning Objectives

After completing this lesson, you will understand:

- Difference between State and Ref
- Why React State is called the Source of Truth
- How React re-renders components
- How useRef works
- Controlled Components
- Uncontrolled Components
- When to use State
- When to use Ref
- Best Practices
- Common Anti-patterns

---

# Prerequisites

Before learning this topic, you should know:

- React Components
- JSX
- useState Hook
- useEffect Hook
- Basic HTML Forms
- Event Handling

---

# Understanding State

React applications are **data-driven**.

Whenever data changes, React updates the UI.

The place where React stores this dynamic data is called **State**.

```jsx
const [count, setCount] = useState(0);
```

Here,

- `count` → Current value
- `setCount()` → Updates value

Whenever `setCount()` changes the state,

React automatically re-renders the component.

---

# State Characteristics

State is:

- Reactive
- Dynamic
- Component Private
- Source of Truth
- Causes Re-render

Example:

```jsx
const [search, setSearch] = useState("");
```

Whenever the search value changes,

React automatically updates the UI.

---

# State is the Source of Truth

The instructor repeatedly emphasizes one important principle:

> **State should always be the single source of truth for UI data.**

That means:

Current UI

⬇

Current State

If someone asks,

"What is the current value?"

The answer should always come from **State**.

---

# Example

```jsx
const [username, setUsername] = useState("");
```

Input field:

```jsx
<input
    value={username}
    onChange={(e) => setUsername(e.target.value)}
/>
```

Whenever user types,

```
User Types

↓

State Updates

↓

React Re-renders

↓

UI Updates
```

Everything stays synchronized.

---

# Understanding Refs

State manages **data**.

Ref manages **references**.

React provides:

```jsx
const inputRef = useRef(null);
```

Unlike State,

changing a Ref **does not** re-render the component.

---

# What is useRef?

A Ref is simply an object.

```jsx
const ref = useRef(null);
```

React returns:

```javascript
{
    current: null
}
```

Everything is stored inside:

```javascript
ref.current
```

Example:

```jsx
ref.current = 100;
```

React stores the value.

But...

React **does not** re-render the component.

---

# Two Primary Uses of useRef

## 1. Access DOM Elements

Example:

```jsx
const inputRef = useRef(null);

<input ref={inputRef} />
```

Now,

```jsx
inputRef.current.focus();
```

focuses the textbox.

---

## 2. Persist Values

Unlike State,

Ref values survive across re-renders.

Example:

```jsx
const counterRef = useRef(0);

counterRef.current++;
```

The value changes.

But React does **not** re-render.

---

# State vs Ref

| Feature | State | Ref |
|----------|-------|-----|
| Stores Data | ✅ | ✅ |
| Causes Re-render | ✅ | ❌ |
| Source of Truth | ✅ | ❌ |
| DOM Access | ❌ | ✅ |
| Persistent Across Renders | ✅ | ✅ |
| Reactive | ✅ | ❌ |
| Hook | useState | useRef |

---

# Mental Model

Think like this:

```
State

↓

Changes

↓

React Notices

↓

Re-render

↓

UI Updates
```

Whereas

```
Ref

↓

Changes

↓

React Ignores

↓

No Re-render
```

---

# When Should You Use State?

Use State when:

- UI changes
- Data changes
- Validation
- Search
- Filtering
- Counters
- Forms
- Lists

Rule:

> **If the UI depends on it, it should probably be State.**

---

# When Should You Use Ref?

Use Ref for:

- Focus Input
- Scroll Position
- Video Player
- Canvas
- Timers
- Previous Values
- DOM Manipulation

Rule:

> **If only the DOM needs it, use Ref.**

---

# Key Takeaways

- State drives the UI.
- Ref accesses the DOM.
- State causes re-render.
- Ref does not.
- State is the source of truth.
- Ref is mainly for DOM interaction and persistent mutable values.

---

# Summary

In this section, we learned:

- What State is
- What Ref is
- How React re-renders
- Why State is called the Source of Truth
- Why Ref should not replace State
- When to use each Hook