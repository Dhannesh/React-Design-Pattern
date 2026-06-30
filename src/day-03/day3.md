# React Compound Components Design Pattern

# What is the Compound Components Pattern?

The **Compound Components Pattern** is a React design pattern where:

- A parent component works together with its child components.
- The parent manages the behavior and shared state.
- Child components define the UI structure.
- Instead of passing many props, developers compose the UI using nested components.

Example:

```jsx
<Modal>
  <Modal.Header />
  <Modal.Body />
  <Modal.Footer />
</Modal>
```

Similar to HTML:

```html
<select>
  <option>Option 1</option>
</select>

<table>
  <thead></thead>
  <tbody></tbody>
</table>
```

---

# Why Do We Need This Pattern?

A beginner often creates a component like this:

```jsx
<Modal
  title="Delete Account"
  body="Are you sure?"
  primaryButton={<Button />}
  secondaryButton={<Button />}
/>
```

Initially, this works well.

As requirements grow, more props are added:

- subtitle
- image
- icon
- checkbox
- multiple buttons
- forms
- custom layouts

Eventually, it becomes:

```jsx
<Modal
  title=""
  subtitle=""
  body=""
  image=""
  icon=""
  footer=""
  showCloseButton
  showDivider
  showHeader
/>
```

This situation is known as **Prop Soup**.

Problems:

- Difficult to understand
- Hard to maintain
- Difficult to extend
- Complex to test

---

# Problems with Traditional Components

## 1. Fixed Layout

The component decides the structure.

```
Title
Body
Footer
```

If tomorrow you need:

```
Title
Image
Video
Form
Buttons
```

You must modify the component itself.

---

## 2. Too Many Responsibilities

The component manages:

- Layout
- Content
- Styling
- Business Logic

Everything becomes tightly coupled.

---

## 3. Poor Reusability

Instead of one reusable component, developers create multiple versions:

- DeleteModal
- WarningModal
- SuccessModal
- ImageModal
- FormModal

---

## 4. Difficult Scalability

As applications grow, component variations increase rapidly.

Maintenance becomes difficult.

---

## 5. Difficult Testing

Testing every combination of props becomes nearly impossible.

---

# Compound Components Solution

Instead of:

```jsx
<Modal title="" body="" footer="" />
```

Write:

```jsx
<Modal>
  <Modal.Header>
    <h2>Delete Account</h2>
  </Modal.Header>

  <Modal.Body>Are you sure you want to delete this account?</Modal.Body>

  <Modal.Footer>
    <Button>Delete</Button>
  </Modal.Footer>
</Modal>
```

Now the developer controls the layout instead of the component.

---

# LEGO Analogy

Think of LEGO blocks.

```
Modal
│
├── Header
├── Body
└── Footer
```

The parent provides the container.

The children build the structure.

Exactly like assembling LEGO pieces.

---

# Parent Component

```jsx
function Modal({ children }) {
  return <div className="modal">{children}</div>;
}
```

Notice that it accepts **children** instead of many props.

---

# Child Components

## Header

```jsx
function ModalHeader({ children }) {
  return <div className="modal-header">{children}</div>;
}
```

## Body

```jsx
function ModalBody({ children }) {
  return <div className="modal-body">{children}</div>;
}
```

## Footer

```jsx
function ModalFooter({ children }) {
  return <div className="modal-footer">{children}</div>;
}
```

---

# Attaching Child Components

Attach the child components as static properties.

```jsx
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
```

Now they can be used like:

```jsx
<Modal.Header />
<Modal.Body />
<Modal.Footer />
```

---

# Why Use `children`?

The `children` prop can render:

- Text
- JSX
- HTML
- Images
- Forms
- Tables
- Videos
- Other React components

This makes the component extremely flexible.

---

# Parent Controls Behaviour

The parent still manages state.

```jsx
const [isOpen, setIsOpen] = useState(false);
```

Usage:

```jsx
<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
  ...
</Modal>
```

Responsibilities:

**Parent**

- Open modal
- Close modal
- Manage state

**Children**

- Render content

---

# Benefits

## Flexible

Any layout can be created.

---

## Reusable

One component supports many use cases.

---

## Scalable

Future changes usually require no modifications to the parent component.

---

## Cleaner Code

No prop soup.

---

## Easier Testing

Each child component can be tested independently.

---

# Accordion Example

The same pattern works with an Accordion.

```jsx
<Accordion>
  <Accordion.Item />
  <Accordion.Item />
  <Accordion.Item />
</Accordion>
```

Each item maintains its own state.

```
Accordion
│
├── Item
│   ├── Title
│   └── Content
│
├── Item
│
└── Item
```

Each item:

```jsx
const [isOpen, setIsOpen] = useState(false);
```

Click

↓

Toggle state

↓

Show or hide content

---

# Nested Composition

The Accordion can be placed inside the Modal.

```jsx
<Modal>
  <Modal.Body>
    <Accordion />
  </Modal.Body>
</Modal>
```

No changes to the Modal component are required.

This demonstrates the power of composition.

---

# Real-world Examples

## Tabs

```jsx
<Tabs>
  <Tabs.List />
  <Tabs.Trigger />
  <Tabs.Content />
</Tabs>
```

---

## Dropdown

```jsx
<Dropdown>
  <Dropdown.Trigger />
  <Dropdown.Content />
</Dropdown>
```

---

## Menu

```jsx
<Menu>
  <Menu.Button />
  <Menu.Items />
</Menu>
```

---

## Card

```jsx
<Card>
  <Card.Header />
  <Card.Content />
  <Card.Footer />
</Card>
```

---

## Table

```jsx
<Table>
  <Table.Head />
  <Table.Body />
  <Table.Row />
</Table>
```

---

## Stepper

```jsx
<Stepper>
  <Stepper.Step />
</Stepper>
```

---

# Libraries Using Compound Components

- Material UI
- Radix UI
- shadcn/ui
- Headless UI

---

# Best Practices

✅ Use when multiple child sections naturally belong together.

✅ Keep shared state inside the parent.

✅ Let child components focus only on rendering.

✅ Use `children` instead of excessive props.

✅ Attach child components as static properties.

```jsx
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
```

---

# Avoid

❌ Importing child components directly.

Bad:

```jsx
import ModalHeader from "./ModalHeader";
```

Good:

```jsx
<Modal.Header />
```

---

❌ Using Compound Components for every component.

Only use this pattern when:

- The layout needs flexibility.
- Components naturally belong together.
- Multiple sections share common state.

---

# Interview Questions

## 1. What problem does the Compound Components Pattern solve?

It eliminates prop soup and creates flexible, composable components.

---

## 2. Who manages the state?

The parent component.

---

## 3. Who controls the layout?

The consumer of the component.

---

## 4. Which React feature makes this pattern possible?

The `children` prop.

---

## 5. How are child components attached?

```jsx
Modal.Header = ModalHeader;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
```

---

## 6. Give some examples of Compound Components.

- Modal
- Accordion
- Tabs
- Menu
- Dropdown
- Card
- Table
- Stepper

---

# Advantages

- Clean API
- Flexible layout
- Better code organization
- High reusability
- Easy maintenance
- Easier testing
- Scalable architecture

---

# Key Takeaways

- Compound Components use **composition instead of configuration**.
- Parent components manage behavior and state.
- Child components define the structure.
- The `children` prop enables flexible layouts.
- This pattern removes the need for excessive props.
- It is widely used in modern React UI libraries.

---

# One-Line Summary

> **Compound Components allow a parent component to manage shared behavior while child components define a flexible, composable UI structure, making React applications cleaner, more reusable, and easier to maintain.**
