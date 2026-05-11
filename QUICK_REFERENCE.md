# Quick Reference Guide

## 🚀 Quick Start

### Import API Functions
```javascript
import { fetchPosts, fetchUsers, fetchComments } from './services';
```

### Use Custom Hooks
```javascript
import { useFetchPosts, useFilterPosts } from './hooks';

const { posts, loading, error, refetch } = useFetchPosts();
const { filteredPosts, searchTerm, setSearchTerm, deletePost } = useFilterPosts(posts);
```

### Create New Component
```javascript
import PropTypes from 'prop-types';
import './styles/MyComponent.css';

function MyComponent({ title, description, onAction }) {
  return (
    <div className="my-component">
      <h2>{title}</h2>
      <p>{description}</p>
      <button onClick={onAction}>Action</button>
    </div>
  );
}

MyComponent.propTypes = {
  title: PropTypes.string.required,
  description: PropTypes.string,
  onAction: PropTypes.func.required,
};

export default MyComponent;
```

---

## 📁 File Structure at a Glance

```
deploy/
├── src/
│   ├── components/
│   │   ├── Card.jsx              ← Render post card
│   │   ├── SearchBar.jsx         ← Search input
│   │   ├── LoadingSpinner.jsx    ← Loading state
│   │   └── ErrorMessage.jsx      ← Error state
│   │
│   ├── services/
│   │   ├── api.js                ← Axios config + API methods
│   │   └── index.js              ← Exports
│   │
│   ├── hooks/
│   │   ├── useFetchPosts.js      ← Fetch data hook
│   │   ├── useFilterPosts.js     ← Filter data hook
│   │   └── index.js              ← Exports
│   │
│   ├── styles/
│   │   ├── Card.css
│   │   ├── SearchBar.css
│   │   ├── LoadingSpinner.css
│   │   └── ErrorMessage.css
│   │
│   ├── App.jsx                   ← Main component
│   ├── App.css                   ← Main styles
│   ├── main.jsx                  ← Entry point
│   └── index.css                 ← Global styles
│
├── ARCHITECTURE.md               ← Full architecture guide
├── BEST_PRACTICES.md            ← Best practices guide
├── QUICK_REFERENCE.md           ← This file
├── package.json                 ← Dependencies
└── vite.config.js              ← Vite config
```

---

## 🔄 Data Flow Diagram

```
1. App.jsx loads
        ↓
2. useFetchPosts() hook called
        ↓
3. fetchPosts() service called (async)
        ↓
4. API response received
        ↓
5. Posts state updated
        ↓
6. useFilterPosts() filters posts
        ↓
7. Component re-renders with data
        ↓
8. Cards displayed via map()
```

---

## 💡 Common Tasks

### Display a list of items
```javascript
import { useFetchPosts } from './hooks';
import Card from './components/Card';

function PostsList() {
  const { posts, loading, error } = useFetchPosts();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {posts.map(post => (
        <Card key={post.id} {...post} />
      ))}
    </div>
  );
}
```

### Add search functionality
```javascript
import { useFilterPosts } from './hooks';
import SearchBar from './components/SearchBar';

function SearchableList({ posts }) {
  const { filteredPosts, searchTerm, setSearchTerm } = useFilterPosts(posts);

  return (
    <>
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      {filteredPosts.map(item => <Item key={item.id} {...item} />)}
    </>
  );
}
```

### Handle delete
```javascript
const { deletePost } = useFilterPosts(posts);

<button onClick={() => deletePost(id)}>Delete</button>
```

### Call API endpoint
```javascript
import { fetchUsers } from './services';

const users = await fetchUsers();
```

### Create custom hook
```javascript
// hooks/useCustom.js
import { useState, useEffect } from 'react';

export const useCustom = (dependency) => {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Logic here
  }, [dependency]);

  return { state };
};
```

---

## 🎨 Styling Pattern

Each component has matching CSS file:

```
Component:  src/components/Card.jsx
CSS:        src/styles/Card.css

Import:     import './styles/Card.css';
Class:      className="card"
```

---

## 🔍 Debugging Checklist

**API Not Working?**
- [ ] Check endpoint URL in `services/api.js`
- [ ] Check network tab in browser DevTools
- [ ] Verify response format
- [ ] Check error handling in hook

**Component Not Updating?**
- [ ] Check if props are passed correctly
- [ ] Verify useEffect dependencies
- [ ] Check state update in DevTools
- [ ] Look for console errors

**Styling Issues?**
- [ ] CSS file imported?
- [ ] Class name matches CSS?
- [ ] Check CSS specificity
- [ ] Use browser DevTools to inspect

---

## 📊 ES6+ Features Used

| Feature | Example | File |
|---------|---------|------|
| Arrow Functions | `(post) => post.title` | All files |
| Destructuring | `const { posts, loading } = hook()` | App.jsx |
| Template Literals | `` `User #${id}` `` | App.jsx |
| Spread Operator | `[...posts]` | useFilterPosts.js |
| Array Methods | `.map()`, `.filter()` | App.jsx |
| Async/Await | `const data = await fetchPosts()` | useFetchPosts.js |
| Default Params | `message = 'Loading...'` | LoadingSpinner.jsx |
| Import/Export | `export const`, `import { }` | All files |

---

## 🚦 Status States

### Loading
```javascript
{loading && <LoadingSpinner />}
```

### Error
```javascript
{error && <ErrorMessage message={error} onRetry={refetch} />}
```

### Empty
```javascript
{filteredPosts.length === 0 && <p>No results found</p>}
```

### Success
```javascript
{filteredPosts.map(item => <Card key={item.id} {...item} />)}
```

---

## 🔐 Error Handling Pattern

```javascript
try {
  const data = await fetchPosts();
  setPosts(data);
} catch (error) {
  setError(error.message || 'Failed to fetch');
  console.error('Error:', error);
} finally {
  setLoading(false);
}
```

---

## 📦 Dependencies

```json
{
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "axios": "^1.6.0"
}
```

---

## 🎯 Key Takeaways

1. **Separation of Concerns** - Keep API, Logic, and UI separate
2. **Reusability** - Use hooks and components everywhere
3. **Testability** - Each part can be tested independently
4. **Maintainability** - Clear structure and organization
5. **Scalability** - Easy to add features without breaking existing code

---

## 📞 Support

### Documentation Files
- `ARCHITECTURE.md` - Detailed architecture explanation
- `BEST_PRACTICES.md` - Best practices and patterns
- `QUICK_REFERENCE.md` - This file

### Example Patterns
Check component implementations in:
- `src/components/Card.jsx`
- `src/hooks/useFetchPosts.js`
- `src/services/api.js`

---

**Happy Coding! 🚀**
