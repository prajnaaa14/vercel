import React from 'react';
import { useFetchPosts, useFilterPosts } from './hooks';
import Card from './components/Card';
import SearchBar from './components/SearchBar';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import './App.css';

function App() {
  // Fetch posts using custom hook
  const { posts, loading, error, refetch } = useFetchPosts();

  // Filter and search posts using custom hook
  const { filteredPosts, searchTerm, setSearchTerm, deletePost } = useFilterPosts(posts);

  // Handle retry on error
  const handleRetry = () => {
    refetch();
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>📰 Blog Posts Manager</h1>
          <p>Fetch, Search, and Manage Blog Posts</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Show error message if there's an error */}
        {error && <ErrorMessage message={error} onRetry={handleRetry} />}

        {/* Show loading spinner while fetching */}
        {loading && <LoadingSpinner message="Fetching blog posts..." />}

        {/* Show content when loaded successfully */}
        {!loading && !error && (
          <>
            {/* Search Bar Component */}
            <div className="controls-section">
              <SearchBar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                placeholder="Search by title, content, or user ID..."
              />
            </div>

            {/* Results Info */}
            <div className="results-info">
              <span>
                Showing <strong>{filteredPosts.length}</strong> of{' '}
                <strong>{posts.length}</strong> posts
              </span>
              {searchTerm && (
                <button
                  className="btn-clear"
                  onClick={() => setSearchTerm('')}
                  title="Clear search"
                >
                  Clear Search
                </button>
              )}
            </div>

            {/* Cards Grid - Display posts dynamically using map() */}
            {filteredPosts.length > 0 ? (
              <div className="cards-grid">
                {filteredPosts.map((post) => (
                  <Card
                    key={post.id}
                    id={post.id}
                    title={post.title}
                    body={post.body}
                    author={`User #${post.userId}`}
                    onDelete={deletePost}
                  />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <p>🔍 No posts found matching your criteria.</p>
                <p>Try adjusting your search or filters.</p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>© 2024 Blog Posts Manager | Built with React + Axios</p>
      </footer>
    </div>
  );
}

export default App;