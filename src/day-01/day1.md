# React Design Patterns (Day 01)

# Container-Presenter Pattern

# Table of Contents

1. Introduction
2. Learning Objectives
3. Prerequisites
4. What is a Code Smell?
5. The Problem with Monster Components
6. Single Responsibility Principle (SRP)
7. Why We Need the Container-Presenter Pattern
8. Understanding Container Components
9. Understanding Presenter Components
10. Smart vs Dumb Components
11. Architecture Diagram
12. Summary

---

# Introduction

As React applications grow, components often become **large, difficult to maintain, and difficult to test**.

A single component starts handling:

- API Calls
- State Management
- Business Logic
- Rendering
- Validation
- Event Handling

Eventually, the component becomes a **Monster Component**.

The **Container-Presenter Pattern** solves this problem by separating responsibilities into multiple smaller components.

---

# Learning Objectives

After completing this lesson, you will understand:

- What is a Code Smell
- Single Responsibility Principle (SRP)
- Why large React components are problematic
- Container Components
- Presenter Components
- Data Flow
- Component Separation
- Benefits of this architecture
- Best Practices
- Anti-patterns

---

# Prerequisites

Before learning this pattern, you should understand:

- JSX
- React Components
- Props
- useState()
- useEffect()
- Basic API Calls

---

# What is a Code Smell?

A **Code Smell** is not necessarily a bug.

Instead,

it is an indication that the code may become difficult to:

- Maintain
- Read
- Extend
- Test

A code smell suggests that the current design could be improved.

---

# Example of a Code Smell

Imagine a single component responsible for:

```text
Fetching User

↓

Fetching Posts

↓

Showing Loading

↓

Showing Errors

↓

Rendering Profile

↓

Editing Profile

↓

Saving Profile
```

Everything happens inside one file.

This is a classic code smell.

---

# Monster Components

Many beginners create components like this:

```jsx
function UserProfile() {
  // States
  // API Calls
  // Validation
  // Event Handlers
  // Business Logic
  // Rendering
}
```

Initially,

this feels convenient.

However,

as features increase,

the component becomes larger and larger.

---

# Typical Responsibilities

A monster component often performs:

- Fetching Data
- Updating Data
- Managing State
- Rendering JSX
- Showing Errors
- Showing Loading Indicators
- Handling Forms
- Handling Button Clicks
- Validation
- Business Logic

One file does everything.

---

# Why is This Bad?

Imagine another page also needs:

- Loading Spinner
- Error Component
- User Card

Since everything is tightly coupled,

nothing can be reused.

---

# Single Responsibility Principle (SRP)

One of the most important software engineering principles is:

> **A component should have one responsibility and do it well.**

Instead of doing everything,

each component should focus on one job.

---

# Violating SRP

Suppose a component:

- Fetches Users
- Fetches Posts
- Shows UI
- Handles Forms
- Updates Database

How many responsibilities does it have?

Answer:

**Five.**

That violates SRP.

---

# Ideal Component

An ideal component should do only one thing.

Example:

```
LoadingSpinner

↓

Shows Loading
```

```
ErrorMessage

↓

Shows Errors
```

```
UserCard

↓

Displays User
```

```
UserContainer

↓

Fetches User Data
```

Each component has one responsibility.

---

# Problems with Large Components

## 1. Difficult to Read

Instead of

```
100 lines
```

you now have

```
700+ lines
```

Finding code becomes difficult.

---

## 2. Difficult to Test

Testing requires:

- Mock APIs
- Mock State
- Mock Events
- Mock User Actions

Testing becomes expensive.

---

## 3. Difficult to Maintain

Adding one feature may accidentally break another feature.

Example:

Adding

```
Change Profile Picture
```

requires editing the same huge file.

---

## 4. Poor Reusability

Need a loading spinner somewhere else?

You cannot easily reuse it because it is buried inside another component.

---

## 5. High Coupling

Everything depends on everything else.

```
API

↓

State

↓

Rendering

↓

Validation

↓

Forms
```

Nothing is isolated.

---

# Solution

The Container-Presenter Pattern separates

```
Data

AND

Presentation
```

into different components.

Instead of

```
One Huge Component
```

we create

```
Container

↓

Presenter

↓

Small Components
```

---

# What is the Container-Presenter Pattern?

The pattern divides a component into two parts.

## Container

Responsible for

- Fetching Data
- Managing State
- Business Logic
- API Calls

---

## Presenter

Responsible for

- Rendering UI
- Receiving Props
- Displaying Data

It does **not** fetch data.

---

# Smart vs Dumb Components

Some developers call them:

```
Smart Components

↓

Container
```

```
Dumb Components

↓

Presenter
```

However,

the instructor prefers **Container** and **Presenter** because:

> A Presenter Component is **not dumb**.

It still performs an important responsibility—

presenting the UI.

---

# Responsibilities

## Container

```
API

↓

State

↓

Business Logic

↓

Pass Props
```

---

## Presenter

```
Props

↓

Render JSX

↓

Display UI
```

---

# Data Flow

```text
API

        │

        ▼

Container Component

        │

        ▼

Fetch Data

        │

        ▼

Store in State

        │

        ▼

Pass Props

        │

        ▼

Presenter Component

        │

        ▼

Render UI
```

---

# Architecture Diagram

```text
                API

                 │

                 ▼

        ┌─────────────────┐
        │                 │
        │   Container     │
        │                 │
        └─────────────────┘

                 │
          Props  │

                 ▼

        ┌─────────────────┐
        │                 │
        │   Presenter     │
        │                 │
        └─────────────────┘

                 │

                 ▼

                UI
```

---

# Mental Model

Think like this:

```
Container

↓

Knows HOW

↓

Presenter

↓

Knows WHAT
```

Container knows **how to fetch data**.

Presenter knows **how to display data**.

---

# Advantages

- Better Separation of Concerns
- Easier Testing
- Better Reusability
- Smaller Components
- Cleaner Folder Structure
- Easier Maintenance
- Better Readability

---

# Key Takeaways

- Large components become difficult to maintain.
- Violating SRP leads to code smells.
- Container Components manage data.
- Presenter Components manage UI.
- Data always flows from Container to Presenter using Props.

---

# Summary

In this section, we learned:

- What a Code Smell is
- Why Monster Components are problematic
- Single Responsibility Principle (SRP)
- Introduction to the Container-Presenter Pattern
- Container vs Presenter responsibilities
- High-level architecture of the pattern

# Understanding the Existing UserProfile Component

Before introducing the Container-Presenter Pattern, the instructor first analyzes an existing React component.

The component displays:

- User Profile
- User Image
- Name
- Email
- Bio
- Edit Profile
- Recent Posts

It fetches all data from an API.

---

# User Interface

```
+------------------------------------------------------+

                User Profile

      👤 User Image

      Name

      Email

      Bio

      [ Edit Profile ]

-------------------------------------------------------

Recent Posts

---------------------------------
Post 1
Summary...
Published Date
---------------------------------

---------------------------------
Post 2
Summary...
Published Date
---------------------------------

+------------------------------------------------------+
```

Everything works perfectly.

The question is:

> **Is the code good?**

The answer is **No.**

---

# Inside the UserProfile Component

The component contains several responsibilities.

## State

```jsx
const [user, setUser] = useState(null);

const [posts, setPosts] = useState([]);

const [loading, setLoading] = useState(true);

const [error, setError] = useState("");

const [isEditing, setIsEditing] = useState(false);

const [formData, setFormData] = useState(...);
```

Already,

the component manages **six different states**.

---

# API Calls

Inside the same component,

we also have

```jsx
fetchUserData();

fetchUserPosts();

updateUserProfile();
```

Now the same component is responsible for

- Fetching User
- Fetching Posts
- Updating User

---

# UI Rendering

The same component also renders

- Loading Screen
- Error Screen
- User Information
- Edit Form
- Posts

Everything happens inside one file.

---

# Component Responsibilities

```
UserProfile

│

├── Fetch User

├── Fetch Posts

├── Update User

├── Manage Loading

├── Manage Error

├── Manage Form

├── Edit Profile

├── Render Profile

└── Render Posts
```

This violates one of the most important design principles.

---

# Code Smell #1

## Single Responsibility Principle Violation

The component performs many unrelated jobs.

```
API Calls

+

State

+

Business Logic

+

Rendering

+

Forms

+

Validation
```

One component.

Multiple responsibilities.

---

# Why is SRP Important?

Imagine tomorrow you want to change

```
User Profile Image Upload
```

Where will you modify?

The same huge component.

Now imagine another developer is changing

```
Recent Posts
```

Both developers edit the same file.

Merge conflicts become common.

---

# Code Smell #2

## Poor Reusability

Suppose another page also needs

```
Loading...
```

Can we reuse it?

No.

Because

Loading JSX

is buried inside

```
UserProfile.jsx
```

Similarly,

```
Error Component
```

cannot be reused.

---

# Example

Current implementation

```
UserProfile

↓

Loading UI
```

Wanted

```
LoadingSpinner

↓

Reusable
```

---

# Code Smell #3

## Difficult Testing

Testing becomes difficult because the component performs everything.

To test,

we need

```
Mock API

↓

Mock State

↓

Mock User Actions

↓

Mock Form

↓

Mock Posts

↓

Mock Loading
```

One component.

Many dependencies.

---

# Why is This a Problem?

Unit testing should test one responsibility.

Instead,

we are testing

everything together.

---

# Code Smell #4

## Difficult Maintenance

Suppose tomorrow we add

```
Change Password
```

Where should we write code?

Again,

inside

```
UserProfile.jsx
```

Suppose we later add

```
Notifications

Followers

Friends

Photos
```

The file becomes

```
1000+

Lines
```

---

# Summary of Problems

| Problem               | Reason                     |
| --------------------- | -------------------------- |
| SRP Violation         | Too many responsibilities  |
| Poor Reusability      | UI tightly coupled         |
| Difficult Testing     | Many dependencies          |
| Difficult Maintenance | Everything inside one file |

---

# Understanding the Data Flow

The component receives

```jsx
<UserProfile userId={1} />
```

Inside,

the following sequence occurs.

```
userId

↓

useEffect()

↓

fetchUser()

↓

API

↓

State

↓

Render
```

The same happens for posts.

```
userId

↓

fetchPosts()

↓

API

↓

Posts State

↓

Render
```

---

# Why useEffect?

The component fetches data whenever

```
userId
```

changes.

```jsx
useEffect(() => {
  fetchUser();

  fetchPosts();
}, [userId]);
```

---

# Flow Diagram

```
userId Changes

↓

useEffect

↓

API Call

↓

Receive Data

↓

Update State

↓

React Re-renders
```

---

# State Used by UserProfile

```
user

↓

Profile Information
```

```
posts

↓

Recent Posts
```

```
loading

↓

Loading Screen
```

```
error

↓

Error Screen
```

```
isEditing

↓

Edit Mode
```

```
formData

↓

Temporary Form Values
```

---

# Rendering Logic

The rendering section also contains multiple conditions.

```
Loading?

↓

Show Loading
```

Else

```
Error?

↓

Show Error
```

Else

```
Profile

+

Posts

+

Buttons

+

Forms
```

One render function handles every situation.

---

# Why is This Hard to Read?

Instead of seeing

```
User Profile
```

developers first read

- State
- API
- Event Handlers
- Validation
- Loading
- Error

before reaching the actual UI.

---

# Visual Representation

```
+----------------------------------+

State

↓

API Calls

↓

Business Logic

↓

Validation

↓

Editing

↓

Rendering

↓

Posts

↓

Loading

↓

Errors

+----------------------------------+
```

Everything is stacked inside one component.

---

# The Goal

We want to transform

```
UserProfile.jsx
```

into something cleaner.

Target Architecture

```
UserContainer

↓

UserProfilePresenter

↓

ProfileHeader

↓

PostList

↓

LoadingSpinner

↓

ErrorMessage
```

Now,

every component has a clear responsibility.

---

# Before Refactoring

```
UserProfile

↓

Everything
```

---

# After Refactoring

```
Container

↓

Data

↓

Presenter

↓

UI

↓

Small Components
```

---

# Key Takeaways

- Working code is not always good code.
- Large components create maintenance problems.
- Four major code smells:
  - SRP Violation
  - Poor Reusability
  - Difficult Testing
  - Difficult Maintenance
- The goal is to separate **Data** from **Presentation** before adding more features.

# Creating the Container Component

After identifying the problems in the existing `UserProfile` component, we now begin the refactoring process.

The first step is to **extract all business logic** into a separate component.

This component is called the **Container Component**.

---

# What is a Container Component?

A **Container Component** is responsible for everything related to **data and logic**.

It should:

- Fetch data
- Manage state
- Handle API calls
- Handle business logic
- Handle side effects
- Pass data to child components

It should **NOT** contain UI-specific code.

---

# Responsibilities of the Container

```
Container Component

│

├── Fetch Data

├── Manage State

├── API Calls

├── Business Logic

├── Event Handlers

└── Pass Props
```

Notice that **rendering is NOT its responsibility**.

---

# Creating UserContainer

Instead of this:

```jsx
<UserProfile />
```

We create

```jsx
<UserContainer />
```

Its responsibility is to prepare all required data.

---

# Step 1: Move State

The first step is moving every state variable.

```jsx
const [user, setUser] = useState(null);

const [posts, setPosts] = useState([]);

const [loading, setLoading] = useState(true);

const [error, setError] = useState(null);
```

Now,

all state lives inside the container.

---

# Why?

Because state belongs to business logic.

Not presentation.

---

# Step 2: Move API Calls

Previously,

```jsx
UserProfile.jsx;
```

contained

```jsx
fetchUser();

fetchPosts();
```

Now,

move them into

```jsx
UserContainer.jsx;
```

Example:

```jsx
useEffect(() => {
  fetchUser();

  fetchPosts();
}, []);
```

---

# Data Fetching Flow

```
Component Mounts

↓

useEffect()

↓

API Call

↓

Receive Response

↓

Update State

↓

Pass Props
```

---

# Step 3: Handle Loading

Container decides

```
Loading?

↓

true

↓

Show Loading
```

Instead of the presenter checking loading,

the container decides what should happen.

Example

```jsx
if (loading) {
  return <LoadingSpinner />;
}
```

---

# Step 4: Handle Errors

Likewise,

```jsx
if (error) {
  return <ErrorMessage />;
}
```

Again,

the presenter does **not** know anything about errors.

---

# Container Controls Everything

The presenter should never know

- Where data came from
- Which API was used
- Whether loading happened
- Whether caching exists

Presenter simply receives data.

---

# Final Container Flow

```
API

↓

Container

↓

Loading?

↓

Error?

↓

Success?

↓

Pass Props

↓

Presenter
```

---

# Creating the Presenter Component

Now we create

```jsx
UserProfilePresenter.jsx;
```

Notice the name.

It is called **Presenter**, not **Container**.

---

# Responsibility

The presenter only renders the UI.

It receives props.

Nothing else.

---

# Example

```jsx
function UserProfilePresenter({
  user,

  posts,
}) {
  return <div>...</div>;
}
```

No API.

No state.

No loading.

No errors.

Only rendering.

---

# Data Comes Through Props

The presenter receives

```jsx
<UserProfilePresenter user={user} posts={posts} />
```

The presenter does not ask,

> "Where did this data come from?"

It simply displays it.

---

# Architecture

```
Container

↓

Props

↓

Presenter

↓

HTML
```

---

# Example

Container

```jsx
<UserProfilePresenter user={user} posts={posts} />
```

Presenter

```jsx
function UserProfilePresenter({
  user,

  posts,
}) {
  return (
    <>
      <h2>{user.name}</h2>

      <p>{user.email}</p>
    </>
  );
}
```

---

# Presenter is Pure

A presenter is often called a **Pure Component** because

its output depends only on its props.

```
Same Props

↓

Same UI
```

There are no hidden side effects.

---

# Why is This Better?

Now,

if tomorrow we change the API,

the presenter remains unchanged.

```
Old API

↓

Container

↓

Presenter
```

↓

Later

```
New API

↓

Container

↓

Same Presenter
```

The UI never changes.

---

# Separation of Concerns

Container handles

```
How
```

Presenter handles

```
What
```

Container

```
How do I fetch data?
```

Presenter

```
How do I display data?
```

---

# Data Flow

```text
             API

              │

              ▼

     UserContainer

              │

     Fetch Data

              │

     Store State

              │

      Pass Props

              ▼

UserProfilePresenter

              │

      Render HTML

              ▼

          Browser
```

---

# Benefits

## Cleaner Components

Instead of

```
800 lines
```

you now have

```
Container

200 lines

+

Presenter

120 lines
```

Each file becomes easier to read.

---

## Easier Testing

Testing the presenter is simple.

```jsx
render(<UserProfilePresenter user={mockUser} posts={mockPosts} />);
```

No API mocking required.

---

## Easier Maintenance

Need to change the layout?

Modify only

```
Presenter
```

Need to change API?

Modify only

```
Container
```

Each change has a single place.

---

# Interview Question

### Why should API calls not be inside a Presenter?

Because the Presenter should focus only on rendering UI.

Fetching data is the responsibility of the Container.

---

# Interview Question

### Why is the Presenter considered a pure component?

Because it depends only on props and has no business logic or side effects.

---

# Key Takeaways

- Move state into the Container.
- Move API calls into the Container.
- Move loading and error handling into the Container.
- Keep the Presenter focused only on rendering.
- The Presenter receives everything through props.
- The Container decides **how** data is obtained.
- The Presenter decides **how** the data is displayed.

---

# Summary

After refactoring:

```
Before

UserProfile

↓

Everything
```

becomes

```
After

API

↓

Container

↓

Presenter

↓

UI
```

The application becomes easier to read, test, extend, and maintain.

# Breaking the Presenter into Smaller Components

The presenter itself can become large if it renders many UI sections.

Instead of one big presenter,

```text
UserProfilePresenter

↓

Everything
```

we can split it into smaller presentation components.

Example:

```text
UserProfilePresenter

│

├── ProfileHeader

├── ProfileDetails

├── PostList

└── EditProfileForm
```

Each component now has a single UI responsibility. :contentReference[oaicite:0]{index=0}

---

# Why Split the Presenter?

Imagine this JSX:

```jsx
<UserProfilePresenter>
  User Image User Details Edit Form Posts Buttons
</UserProfilePresenter>
```

After a few months, the file may grow to hundreds of lines.

Instead, split it like this:

```jsx
<UserProfilePresenter>
  <ProfileHeader />

  <ProfileDetails />

  <PostList />
</UserProfilePresenter>
```

This makes every component:

- Smaller
- Easier to understand
- Easier to test
- Easier to reuse

---

# Creating Common Components

The instructor points out another opportunity for refactoring.

Consider the loading UI.

Instead of writing

```jsx
if (loading) {
  return <div>Loading User Profile...</div>;
}
```

inside every presenter,

extract it into a reusable component.

---

# LoadingSpinner Component

```jsx
function LoadingSpinner({ message }) {
  return <div>{message}</div>;
}
```

Usage

```jsx
<LoadingSpinner message="Loading User Profile..." />
```

The same component can be reused for

- Loading Products
- Loading Orders
- Loading Dashboard
- Loading Reports

instead of duplicating JSX. :contentReference[oaicite:1]{index=1}

---

# ErrorMessage Component

Similarly,

extract the error UI.

```jsx
function ErrorMessage({
  title,

  message,

  onRetry,
}) {
  return (
    <div>
      <h2>{title}</h2>

      <p>{message}</p>

      <button onClick={onRetry}>Retry</button>
    </div>
  );
}
```

Usage

```jsx
<ErrorMessage title="Error" message={error} onRetry={fetchUser} />
```

Now every page can reuse the same component. :contentReference[oaicite:2]{index=2}

---

# Final Architecture

```text
                API

                 │

                 ▼

        UserContainer

                 │

        Fetch Data

                 │

        Manage State

                 │

          Pass Props

                 ▼

     UserProfilePresenter

      │          │

      ▼          ▼

ProfileHeader  PostList

      │

      ▼

LoadingSpinner

ErrorMessage
```

---

# Suggested Folder Structure

```
src/

└── components/

    ├── common/

    │   ├── LoadingSpinner.jsx

    │   └── ErrorMessage.jsx

    ├── profile/

    │   ├── UserContainer.jsx

    │   ├── UserProfilePresenter.jsx

    │   └── ProfileHeader.jsx

    └── post/

        └── PostList.jsx
```

As the project grows, you can even separate all **containers** and **presenters** into dedicated folders. :contentReference[oaicite:3]{index=3}

---

# Benefits

## 1. Better Separation of Concerns

```
Container

↓

Logic
```

```
Presenter

↓

UI
```

---

## 2. Better Reusability

Common components like

- LoadingSpinner
- ErrorMessage
- ProfileHeader

can now be reused.

---

## 3. Easier Testing

Presenter

```jsx
render(<UserProfilePresenter user={mockUser} posts={mockPosts} />);
```

No API mocking required.

Container testing focuses on business logic.

---

## 4. Easier Maintenance

Need to change

```
API
```

Modify only

```
Container
```

Need to redesign

```
UI
```

Modify only

```
Presenter
```

---

# When Should You Use This Pattern?

The instructor recommends using the Container–Presenter Pattern when dealing with **data-heavy components**.

Examples:

- User Dashboard
- Product Catalog
- Analytics Dashboard
- Real-time Monitoring
- Multi-step Forms
- Checkout Process
- Survey Forms
- Settings Pages

These applications fetch data and display it in many UI sections, making separation of concerns valuable. :contentReference[oaicite:4]{index=4}

---

# When Should You NOT Use It?

Do **not** over-engineer simple components.

Examples:

```text
LoadingSpinner

ErrorMessage

Simple Button

Badge

Avatar
```

These components have a single responsibility already.

Adding a container would only increase complexity. :contentReference[oaicite:5]{index=5}

---

# Common Pitfalls

## 1. Over-engineering

Avoid introducing this pattern for tiny components.

---

## 2. Prop Drilling

As applications grow, you may end up passing many props through several component levels.

```
Container

↓

Presenter

↓

Child

↓

Grandchild

↓

Great Grandchild
```

If this becomes difficult to manage,

consider using:

- Context Pattern
- State Reducer Pattern
- Other state management solutions

The instructor mentions these patterns as the next step when the Container–Presenter pattern alone is no longer sufficient. :contentReference[oaicite:6]{index=6}

---

# Best Practices

- Keep the Container focused on:
  - API calls
  - State
  - Business logic
  - Side effects

- Keep the Presenter focused on:
  - Rendering
  - Layout
  - Styling

- Extract reusable UI into common components.

- Split large presenters into smaller presentation components.

- Follow the Single Responsibility Principle.

---

# Anti-patterns

❌ Fetching data inside a Presenter

```jsx
function Presenter() {

    useEffect(() => {

        fetch(...);

    }, []);

}
```

---

❌ Rendering complex JSX inside the Container

```jsx
function Container() {
  return <div>...</div>;
}
```

---

❌ One huge Presenter

```
Presenter

↓

700 Lines

↓

Everything
```

Break it into smaller UI components instead.

---

# Interview Questions

### What is the Container–Presenter Pattern?

A React design pattern that separates business logic from UI rendering.

---

### What are the responsibilities of a Container?

- Fetch data
- Manage state
- Handle business logic
- Pass props

---

### What are the responsibilities of a Presenter?

- Receive props
- Render UI
- Avoid business logic and API calls

---

### Why use this pattern?

- Better readability
- Better testing
- Better reusability
- Easier maintenance
- Clear separation of concerns

---

### Can a Presenter have child components?

Yes. A presenter can be split into smaller presentation components such as `ProfileHeader`, `PostList`, or `ProductCard`.

---

### What problem can appear as the application grows?

Prop drilling.

When too many props are passed through multiple component layers, other patterns like Context or State Reducer become more appropriate. :contentReference[oaicite:8]{index=8}

---

# Cheat Sheet

```
Need API?

↓

Container
```

```
Need State?

↓

Container
```

```
Need Business Logic?

↓

Container
```

```
Need JSX?

↓

Presenter
```

```
Need Styling?

↓

Presenter
```

```
Need Loading UI?

↓

Common Component
```

```
Need Error UI?

↓

Common Component
```

---

# Key Takeaways

- Separate **logic** from **presentation**.
- Keep containers free from complex JSX.
- Keep presenters free from API calls.
- Extract reusable UI into common components.
- Split presenters into smaller UI components as they grow.
- Use this pattern for medium to large, data-driven applications.
- Avoid unnecessary abstraction for simple components.

---

# Final Summary

The Container–Presenter Pattern is an architectural pattern that separates **business logic** from **presentation**.

```
API

↓

Container

↓

State

↓

Props

↓

Presenter

↓

Small UI Components

↓

Browser
```

Following this pattern results in:

- Cleaner architecture
- Better maintainability
- Easier testing
- Improved reusability
- Better adherence to the Single Responsibility Principle (SRP)

---

# One-Line Summary

> **The Container–Presenter Pattern separates data handling from UI rendering, making React applications cleaner, more reusable, easier to test, and simpler to maintain as they grow.**
