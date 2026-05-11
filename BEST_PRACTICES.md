# Best Practices & Usage Guide

## 🎯 Principles to Follow

### 1. **Never Put API Calls in Components**
❌ **Bad:**
```javascript
function PostList() {
  useEffect(() => {
    axios.get('/posts').then(res => setPosts(res.data));
  }, []);
  return <div>{posts.map(...)}</div>;
}
```

✅ **Good:**
```javascript
function PostList() {
  const { posts, loading } = useFetchPosts();
  return <div>{posts.map(...)}</div>;
}
```

---

### 2. **Use Custom Hooks for Complex Logic**
❌ **Bad:** 50+ lines of logic in component
```javascript
function App() {
  // 50 lines of state management...
}
```

✅ **Good:** Extract to custom hook
```javascript
function usePostsLogic() {
  // All logic here
  return { posts, filtered, search, delete: ... };
}

function App() {
  const { posts, filtered, search, delete: deletePost } = usePostsLogic();
}
```

---

### 3. **Components Should Be Dumb/Presentational**
✅ **Characteristics:**
- Accept all data via props
- No API calls
- No state management (except UI state like toggle, focus)
- Pure functions (same input = same output)
- Easy to test with props

```javascript
// ✅ Good component
function Card({ id, title, body, onDelete }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{body}</p>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}

// Export
export default Card;
```

---

### 4. **Service Layer Should Handle All HTTP**
✅ **Location:** `src/services/api.js`

```javascript
// ✅ Good structure
export const fetchPosts = async () => {
  try {
    const { data } = await apiClient.get('/posts');
    return data;
  } catch (error) {
    throw new Error(`Failed to fetch posts: ${error.message}`);
  }
};
```

**Never do API calls anywhere else!**

---

### 5. **Custom Hooks Manage Data State**
✅ **Location:** `src/hooks/`

```javascript
export const useFetchPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const data = await fetchPosts(); // <- Import from services
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  return { posts, loading, error };
};
```

---

## 📋 Checklist for Adding New Features

### Adding a New API Endpoint

**Step 1:** Add to `services/api.js`
```javascript
export const fetchComments = async () => {
  try {
    const { data } = await apiClient.get('/comments');
    return data;
  } catch (error) {
    throw new Error(`Failed to fetch comments: ${error.message}`);
  }
};
```

**Step 2:** Export from `services/index.js`
```javascript
export { fetchPosts, fetchUsers, fetchComments } from './api';
```

**Step 3:** Create custom hook if needed (`hooks/useFetchComments.js`)
```javascript
import { fetchComments } from '../services';

export const useFetchComments = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchComments()
      .then(setComments)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { comments, loading, error };
};
```

**Step 4:** Use in component
```javascript
function CommentsList() {
  const { comments, loading, error } = useFetchComments();
  return <div>{comments.map(...)}</div>;
}
```

---

### Adding a New Component

**Step 1:** Create `src/components/CommentCard.jsx`
```javascript
function CommentCard({ id, email, body, onDelete }) {
  return (
    <div>
      <p><strong>{email}</strong></p>
      <p>{body}</p>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}

export default CommentCard;
```

**Step 2:** Create styles `src/styles/CommentCard.css`
```css
.comment-card {
  border: 1px solid #ccc;
  padding: 15px;
  margin: 10px 0;
  border-radius: 8px;
}
```

**Step 3:** Import in component that uses it
```javascript
import CommentCard from './components/CommentCard';
import './styles/CommentCard.css';
```

---

### Adding New Business Logic

**Step 1:** Create hook `src/hooks/useCommentFilter.js`
```javascript
export const useCommentFilter = (comments) => {
  const [filtered, setFiltered] = useState(comments);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const result = comments.filter(c =>
      c.email.includes(search) || c.body.includes(search)
    );
    setFiltered(result);
  }, [search, comments]);

  return { filtered, search, setSearch };
};
```

**Step 2:** Export from `hooks/index.js`
```javascript
export { useCommentFilter } from './useCommentFilter';
```

**Step 3:** Use in component
```javascript
import { useCommentFilter } from './hooks';

function CommentsPage() {
  const { comments } = useFetchComments();
  const { filtered, search, setSearch } = useCommentFilter(comments);

  return (
    <div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      {filtered.map(c => <CommentCard key={c.id} {...c} />)}
    </div>
  );
}
```

---

## 🐛 Debugging Tips

### API Issues
1. Check `services/api.js` for correct endpoint
2. Verify axios configuration
3. Check error handling in try-catch

### Hook Issues
1. Check if hook dependencies are correct
2. Verify API call is in useEffect dependency array
3. Check state initialization

### Component Issues
1. Verify all props are passed correctly
2. Check CSS is imported
3. Use React DevTools to inspect props

---

## 📊 Performance Tips

### 1. Memoization for Components
```javascript
import { memo } from 'react';

export default memo(Card);
```

### 2. useCallback for Callbacks
```javascript
const handleDelete = useCallback((id) => {
  deletePost(id);
}, [deletePost]);
```

### 3. useMemo for Heavy Computations
```javascript
const expensiveValue = useMemo(() => {
  return computeHeavyValue(data);
}, [data]);
```

---

## 🧪 Testing Examples

### Test API Service
```javascript
// __tests__/services/api.test.js
import { fetchPosts } from '../../services/api';

test('fetchPosts returns array', async () => {
  const posts = await fetchPosts();
  expect(Array.isArray(posts)).toBe(true);
});
```

### Test Custom Hook
```javascript
// __tests__/hooks/useFetchPosts.test.js
import { renderHook, waitFor } from '@testing-library/react';
import { useFetchPosts } from '../../hooks';

test('useFetchPosts loads data', async () => {
  const { result } = renderHook(() => useFetchPosts());
  expect(result.current.loading).toBe(true);

  await waitFor(() => {
    expect(result.current.loading).toBe(false);
  });

  expect(Array.isArray(result.current.posts)).toBe(true);
});
```

### Test Component
```javascript
// __tests__/components/Card.test.js
import { render, screen } from '@testing-library/react';
import Card from '../../components/Card';

test('Card renders title', () => {
  render(<Card title="Test Post" body="Body" />);
  expect(screen.getByText('Test Post')).toBeInTheDocument();
});
```

---

## 📚 File Organization Summary

```
src/
├── components/        → Presentational components (dumb)
├── services/         → API calls only
├── hooks/            → Business logic & state management
├── styles/           → Component-specific CSS
├── App.jsx           → Component orchestrator
└── main.jsx          → Entry point
```

**Rule of thumb:**
- **Logic** → Services & Hooks
- **UI** → Components & Styles
- **Orchestration** → App.jsx

---

## ✅ Quality Checklist Before Committing

- [ ] No API calls in components
- [ ] All reusable logic in custom hooks
- [ ] All API calls in services
- [ ] Components are pure/dumb
- [ ] Props are clearly documented
- [ ] Error handling everywhere
- [ ] Loading states implemented
- [ ] Code follows ES6+ standards
- [ ] CSS is scoped to components
- [ ] Unit tests written (if applicable)

---

This structure ensures:
✨ **Clean Code** - Easy to read & understand
🔧 **Maintainable** - Easy to fix bugs
📈 **Scalable** - Easy to add features
🧪 **Testable** - Each part is independently testable
