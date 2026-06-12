## State

- State is React's way of managing dynamic data that drives rendering
- Think of state s the "source of truth" for your UI.
- When state changes, the component re-renders
- managed via the useState Hook in functional components

## Refs

- Refs let you access and manipulate DOM elements
- It also allows you to access persistent values without triggering re-renders

## Controlled component

React controls the form element using state(useState). The vlaue is stored in React state and updated through onChang.

Use controlled components for most react application

## Uncontrolled Component

The DOM controls the form element. React accesses the value using useRef when needed.

Use Uncontrolled components when working with simple forms, file inputs, or third-party DOM libraries.

### Rule of thumb

if react needs to know the value while the user is typing, use a controlled component. if React only need the value at submission time, an uncontrolled component can be sufficient

## ![Comparision](../assets/controlledVsUncontrolled.jpg)
