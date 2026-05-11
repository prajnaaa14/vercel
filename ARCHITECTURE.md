# Project Architecture & Code Structure

## 📁 Folder Structure

```
deploy/src/
├── components/              # Reusable React Components
│   ├── Card.jsx            # Post card component
│   ├── SearchBar.jsx       # Search input component
│   ├── LoadingSpinner.jsx  # Loading state component
│   └── ErrorMessage.jsx    # Error state component
│
├── services/               # API Service Layer
│   ├── api.js             # Axios configuration & API methods
│   └── index.js           # Service exports
│
├── hooks/                  # Custom React Hooks
│   ├── useFetchPosts.js   # Hook for fetching posts data
│   ├── useFilterPosts.js  # Hook for filtering & searching
│   └── index.js           # Hook exports
│
├── styles/                 # Component-specific CSS
│   ├── Card.css
│   ├── SearchBar.css
│   ├── LoadingSpinner.css
│   └── ErrorMessage.css
│
├── App.jsx                # Main application component
├── App.css                # Main app styling
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## 🏗️ Architecture Overview

### 1. **Services Layer** (`src/services/api.js`)
**Purpose**: Centralized API communication

```javascript
// Features:
- Axios instance configuration with base URL
- Timeout & headers setup
- Individual API methods (fetchPosts, fetchUsers, fetchComments)
- Error handling with try-catch
- Returns clean data or throws meaningful errors
```

**Why separate?**
- Keeps API logic out of components
- Easy to mock for testing
- Centralized configuration management
- Simple to add authentication headers later

---

### 2. **Custom Hooks** (`src/hooks/`)

#### **useFetchPosts.js**
Handles data fetching and state management:
```javascript
- useState: Manages posts, loading, error states
- useEffect: Triggers data fetch on component mount
- Returns: { posts, loading, error, refetch }
- Benefit: Reusable fetch logic across components
```

#### **useFilterPosts.js**
Handles filtering and searching:
```javascript
- useState: Manages filtered posts and search term
- useEffect: Filters posts on search term change
- Returns: { filteredPosts, searchTerm, setSearchTerm, deletePost }
- Benefit: Separates filter logic from component rendering
```

**Why custom hooks?**
- Encapsulates business logic
- Reusable across multiple components
- Easy to test independently
- Keeps components lean and focused

---

### 3. **Components** (`src/components/`)

Clean, dumb components that receive data via props:

#### **Card.jsx**
- Receives: `id, title, body, author, onDelete` as props
- Responsibility: Just render card UI
- No API calls or complex logic

#### **SearchBar.jsx**
- Receives: `searchTerm, onSearchChange, placeholder` as props
- Responsibility: Render search input with callbacks

#### **LoadingSpinner.jsx**
- Receives: `message` as prop
- Responsibility: Render loading animation

#### **ErrorMessage.jsx**
- Receives: `message, onRetry` as props
- Responsibility: Render error UI with retry button

**Why this design?**
- Single Responsibility Principle (SRP)
- Easier to test
- Highly reusable
- Easy to style independently

---

### 4. **App.jsx** (Main Component)
The orchestrator that brings everything together:

```javascript
1. Fetch posts using useFetchPosts hook
2. Filter posts using useFilterPosts hook
3. Handle state changes (retry, search, delete)
4. Render appropriate UI based on states (loading/error/success)
5. Pass data to child components via props
```

---

## 🔄 Data Flow

```
API Call (useFetchPosts)
    ↓
[Posts Data]
    ↓
Filter Hook (useFilterPosts)
    ↓
[Filtered Posts]
    ↓
App Component
    ↓
Render Components (Card, SearchBar, etc.) with props
```

---

## ✨ Key Principles Applied

### 1. **Separation of Concerns**
- API logic → `services/api.js`
- Data fetching logic → `hooks/useFetchPosts.js`
- Filtering logic → `hooks/useFilterPosts.js`
- UI rendering → `components/`
- Component orchestration → `App.jsx`

### 2. **DRY (Don't Repeat Yourself)**
- Custom hooks encapsulate repeated patterns
- Components are reusable
- API methods are centralized

### 3. **Single Responsibility Principle**
- Each file has one clear purpose
- Each component does one thing
- Easy to maintain and modify

### 4. **Clean Code**
- Meaningful variable/function names
- Comments explaining purpose
- Proper error handling
- Loading states for UX

### 5. **ES6+ Features Used**
- Arrow functions: `() => {}`
- Destructuring: `const { posts, loading } = useFetchPosts()`
- Template literals: `` `User #${post.userId}` ``
- Spread operator: `[...posts]`
- Array methods: `map()`, `filter()`, `includes()`
- Async/await: `const data = await fetchPosts()`

---

## 🧪 Testing Benefits

With this structure, testing becomes easier:

```javascript
// Test API service independently
test('fetchPosts returns data', async () => {
  const data = await fetchPosts();
  expect(data).toBeDefined();
});

// Test custom hook
test('useFetchPosts loads data', () => {
  const { result } = renderHook(() => useFetchPosts());
  expect(result.current.loading).toBe(true);
});

// Test component with mocked props
test('Card renders post data', () => {
  render(<Card title="Test" body="Body" />);
  expect(screen.getByText('Test')).toBeInTheDocument();
});
```

---

## 📝 Adding New Features

### To add a new API endpoint:
1. Add to `services/api.js`
2. Create a custom hook (if needed)
3. Use in component

### To add a new component:
1. Create component file in `src/components/`
2. Accept data via props
3. Create CSS in `src/styles/`

### To add new business logic:
1. Create custom hook in `src/hooks/`
2. Export from `src/hooks/index.js`
3. Use in component

---

## 🚀 Performance Optimizations

- Components are modular and can be code-split
- Custom hooks prevent unnecessary re-renders
- API responses are cached at hook level
- Props prevent drilling deep component trees

---

## 📚 Imports Made Simple

```javascript
// Clean imports thanks to index.js files
import { useFetchPosts, useFilterPosts } from './hooks';
import { fetchPosts } from './services';
import Card from './components/Card';
```

---

## ✅ Quality Checklist

- ✅ API logic separated from components
- ✅ Reusable custom hooks
- ✅ Dumb, presentational components
- ✅ Proper error handling
- ✅ Loading states
- ✅ Clean code structure
- ✅ Easy to test
- ✅ Easy to extend
- ✅ ES6+ features used
- ✅ Responsive design

---

This architecture ensures your React application is:
- **Scalable**: Easy to add new features
- **Maintainable**: Clear separation of concerns
- **Testable**: Each part can be tested independently
- **Readable**: Code is self-documenting
