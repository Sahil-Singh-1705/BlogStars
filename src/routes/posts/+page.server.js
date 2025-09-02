import { connectDB } from '$lib/db/mongoose.js';
import { Post } from '$lib/models/Post.js';
import mongoose from 'mongoose';

export async function load() {
  try {
    await connectDB();
    const posts = await Post.find().sort({ createdAt: -1 });
    return {
      posts: JSON.parse(JSON.stringify(posts))
    };
  } catch (err) {
    console.error('Error fetching posts:', err);
    return {
      posts: [],
      error: 'Failed to load posts.'
    };
  }
}

export const actions = {
  // @ts-ignore
  create: async ({ request }) => {
    try {
      // Connect to MongoDB
      await connectDB();

      // Get form data
      const formData = await request.formData();
      const titleValue = formData.get('title');
      const contentValue = formData.get('content');

      const title = typeof titleValue === 'string' ? titleValue.trim() : '';
      const content = typeof contentValue === 'string' ? contentValue.trim() : '';

      // Validation
      if (!title || !content) {
        return { success: false, error: 'Title and content are required.' };
      }

      // Save new post
      const newPost = new Post({ title, content });
      await newPost.save();

      // Return safe plain object
      return {
        success: true,
        post: JSON.parse(JSON.stringify(newPost))
      };
    } catch (err) {
      console.error('Error creating post:', err);
      return { success: false, error: 'Failed to save post. Please try again.' };
    }
  },

  // @ts-ignore
  remove: async ({ request }) => {
    try {
      // Connect to MongoDB
      await connectDB();

      // Get form data
      const formData = await request.formData();
      const idValue = formData.get('id');
      const id = typeof idValue === 'string' ? idValue : '';

      if (!id) {
        return { success: false, error: 'Post ID is required.' };
      }

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { success: false, error: 'Invalid post ID.' };
      }

      // Delete the post
      const deletedPost = await Post.findByIdAndDelete(id);

      if (!deletedPost) {
        return { success: false, error: 'Post not found.' };
      }

      return {
        success: true
      };
    } catch (err) {
      console.error('Error deleting post:', err);
      return { success: false, error: 'Failed to delete post. Please try again.' };
    }
  },

  // @ts-ignore
  update: async ({ request }) => {
    try {
      // Connect to MongoDB
      await connectDB();

      // Get form data
      const formData = await request.formData();
      const idValue = formData.get('id');
      const titleValue = formData.get('title');
      const contentValue = formData.get('content');

      const id = typeof idValue === 'string' ? idValue : '';
      const title = typeof titleValue === 'string' ? titleValue.trim() : '';
      const content = typeof contentValue === 'string' ? contentValue.trim() : '';

      // Validation
      if (!id || !title || !content) {
        return { success: false, error: 'ID, title, and content are required.' };
      }

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return { success: false, error: 'Invalid post ID.' };
      }

      // Update the post
      const updatedPost = await Post.findByIdAndUpdate(
        id,
        { title, content },
        { new: true }
      );

      if (!updatedPost) {
        return { success: false, error: 'Post not found.' };
      }

      // Return safe plain object
      return {
        success: true,
        post: JSON.parse(JSON.stringify(updatedPost))
      };
    } catch (err) {
      console.error('Error updating post:', err);
      return { success: false, error: 'Failed to update post. Please try again.' };
    }
  }
};
