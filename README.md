# Blog Posts Manager - React Application

A modern, clean React application demonstrating best practices for API integration, component architecture, and code organization.

## 🎯 Features

✅ **API Integration** - Axios for HTTP requests to JSONPlaceholder  
✅ **State Management** - React Hooks (useState, useEffect)  
✅ **Custom Hooks** - Reusable logic for data fetching and filtering  
✅ **Component Architecture** - Modular, reusable components  
✅ **Search & Filter** - Real-time search functionality  
✅ **Delete Feature** - Remove posts with filter()  
✅ **Error Handling** - Proper error messages and retry logic  
✅ **Loading States** - Visual feedback while fetching  
✅ **Responsive Design** - Mobile, tablet, and desktop  
✅ **Clean Code** - Well-organized, maintainable structure  

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Development server runs on: **http://localhost:5173/**

---

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Card.jsx        # Post card component
│   ├── SearchBar.jsx   # Search input
│   ├── LoadingSpinner.jsx
│   └── ErrorMessage.jsx
│
├── services/           # API communication layer
│   ├── api.js         # Axios config + API methods
│   └── index.js       # Exports
│
├── hooks/             # Custom React hooks
│   ├── useFetchPosts.js      # Data fetching logic
│   ├── useFilterPosts.js     # Filtering logic
│   └── index.js              # Exports
│
├── styles/            # Component CSS
│   ├── Card.css
│   ├── SearchBar.css
│   ├── LoadingSpinner.css
│   └── ErrorMessage.css
│
├── App.jsx            # Main component
├── App.css            # Main styling
└── main.jsx           # Entry point
```

---

## 💡 Architecture Highlights

### 1. **Separation of Concerns**
- **API Layer** (`services/api.js`) - All HTTP requests
- **Logic Layer** (`hooks/`) - Business logic and state
- **UI Layer** (`components/`) - Presentation only
- **Orchestration** (`App.jsx`) - Connects everything

### 2. **Custom Hooks**
```javascript
// useFetchPosts - Handles data fetching
const { posts, loading, error, refetch } = useFetchPosts();

// useFilterPosts - Handles filtering and search
const { filteredPosts, searchTerm, setSearchTerm, deletePost } = useFilterPosts(posts);
```

### 3. **Reusable Components**
```javascript
// Card - Display post data
<Card title={post.title} body={post.body} onDelete={handleDelete} />

// SearchBar - Search input
<SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

// LoadingSpinner - Loading state
{loading && <LoadingSpinner message="Loading..." />}

// ErrorMessage - Error state
{error && <ErrorMessage message={error} onRetry={refetch} />}
```

---

## 🔄 Data Flow

```
1. useFetchPosts() → Fetches data from API
        ↓
2. API Response → Updates posts state
        ↓
3. useFilterPosts() → Filters based on search
        ↓
4. App.jsx → Renders components with props
        ↓
5. Components → Display data to user
```

---

## 🛠️ ES6+ Concepts Used

✅ **Arrow Functions** - `(post) => post.title`  
✅ **Destructuring** - `const { posts, loading } = hook()`  
✅ **Template Literals** - `` `User #${id}` ``  
✅ **Spread Operator** - `[...posts]`  
✅ **Array Methods** - `map()`, `filter()`, `includes()`  
✅ **Async/Await** - `const data = await fetchPosts()`  
✅ **Default Parameters** - `message = 'Loading...'`  
✅ **Import/Export** - `export const`, `import { }`  

---

## 📊 Key Files

| File | Purpose |
|------|---------|
| `src/services/api.js` | Axios configuration & API methods |
| `src/hooks/useFetchPosts.js` | Custom hook for data fetching |
| `src/hooks/useFilterPosts.js` | Custom hook for filtering |
| `src/App.jsx` | Main component orchestration |
| `src/components/*.jsx` | Reusable UI components |

---

## 📖 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Detailed architecture guide & principles
- **[BEST_PRACTICES.md](./BEST_PRACTICES.md)** - Best practices & implementation patterns
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Quick lookup reference

---

## ✨ Example Usage

### Fetching and Displaying Data
```javascript
import { useFetchPosts } from './hooks';
import Card from './components/Card';

function App() {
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

### Searching and Filtering
```javascript
const { filteredPosts, searchTerm, setSearchTerm } = useFilterPosts(posts);

<input 
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  placeholder="Search posts..."
/>

{filteredPosts.map(post => <Card key={post.id} {...post} />)}
```

---

## 🧪 Testing

Each part can be tested independently:

```javascript
// Test API
import { fetchPosts } from './services/api';
const posts = await fetchPosts();

// Test Hook
import { renderHook } from '@testing-library/react';
import { useFetchPosts } from './hooks';
const { result } = renderHook(() => useFetchPosts());

// Test Component
import { render, screen } from '@testing-library/react';
import Card from './components/Card';
render(<Card title="Test" />);
```

---

## 📈 Scalability

This structure makes it easy to:
- Add new API endpoints
- Create new components
- Add business logic
- Scale to larger applications
- Work in teams

---

## 🎨 Styling

- Responsive CSS Grid layout
- Mobile-first approach
- Component-scoped styles
- Gradient backgrounds
- Smooth animations & transitions
- Accessible color contrasts

---

## 🔒 Best Practices Implemented

✅ Single Responsibility Principle  
✅ Don't Repeat Yourself (DRY)  
✅ Component Composition  
✅ Clean Code Standards  
✅ Proper Error Handling  
✅ Loading States  
✅ Meaningful Variable Names  
✅ Clear Folder Structure  
✅ Reusable Logic (Hooks)  
✅ Separation of Concerns  

---

## 📦 Dependencies

```json
{
  "react": "^19.2.6",
  "react-dom": "^19.2.6",
  "axios": "^1.6.0"
}
```

Dev Dependencies:
```json
{
  "@vitejs/plugin-react": "^6.0.1",
  "vite": "^8.0.12",
  "eslint": "^10.3.0"
}
```

---

## 🚀 Production Build

```bash
npm run build
```

Outputs optimized files to `dist/` directory ready for deployment.

---

## 🎯 Learning Outcomes

After studying this project, you'll understand:
- ✅ How to structure React applications
- ✅ Separation of concerns principle
- ✅ Custom React hooks
- ✅ API integration with Axios
- ✅ Component composition
- ✅ State management
- ✅ Error handling patterns
- ✅ Responsive design
- ✅ ES6+ modern JavaScript
- ✅ Clean code practices

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🙌 Happy Coding!

This is a production-ready React application structure that demonstrates industry best practices. Use it as a reference for your projects!

**Built with ❤️ using React, Axios, and Vite**
