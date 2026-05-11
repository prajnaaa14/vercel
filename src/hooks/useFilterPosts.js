import { useState, useEffect } from 'react';


export const useFilterPosts = (posts) => {
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [postList, setPostList] = useState(posts);

  useEffect(() => {
    setPostList(posts);
  }, [posts]);

  useEffect(() => {
    const filterPosts = () => {
      if (!searchTerm.trim()) {
        setFilteredPosts(postList);
        return;
      }

      const filtered = postList.filter((post) =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.userId.toString().includes(searchTerm)
      );

      setFilteredPosts(filtered);
    };

    filterPosts();
  }, [searchTerm, postList]);

  const deletePost = (id) => {
    const updatedPosts = postList.filter((post) => post.id !== id);
    setPostList(updatedPosts);
  };

  return { filteredPosts, searchTerm, setSearchTerm, deletePost };
};
