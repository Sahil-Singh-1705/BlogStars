<script>
  export let form;
  export let data;

  let editing = null;
</script>

<div class="min-h-screen bg-black text-white p-8">
  <div class="max-w-4xl mx-auto">

    {#if data.error}
      <p class="mb-6 p-3 rounded-lg bg-red-900/50 text-red-300 border border-red-500/50 text-center font-medium backdrop-blur-sm">
        ❌ {data.error}
      </p>
    {/if}

    <div class="max-w-2xl mx-auto bg-gray/30 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/10">
      <!-- Header -->
      <h1 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-8 text-center drop-shadow-lg">
        ⚡ Add a New Post
      </h1>

  <form method="POST" action="?/create" class="space-y-6">
    <!-- Title -->
    <div>
      <label class="block text-sm font-semibold text-cyan-300 mb-2">Title</label>
      <input
        type="text"
        name="title"
        required
        class="w-full rounded-lg border border-cyan-400/50 bg-transparent px-4 py-3 text-white placeholder-cyan-600
               focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 focus:shadow-cyan-400/20 outline-none transition-all duration-200"
        placeholder="Enter your post title..."
      />
    </div>

    <!-- Content -->
    <div>
      <label class="block text-sm font-semibold text-cyan-300 mb-2">Content</label>
      <textarea
        name="content"
        required
        rows="6"
        class="w-full rounded-lg border border-purple-400/50 bg-transparent px-4 py-3 text-white placeholder-purple-600
               focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 focus:shadow-purple-400/20 outline-none transition-all duration-200 resize-none"
        placeholder="Write something amazing..."
      ></textarea>
    </div>

    <!-- Button -->
    <button
      type="submit"
      class="w-full text-xl bg-gradient-to-r from-cyan-400 to-purple-400 text-black cursor-pointer font-bold px-6 py-4
             rounded-lg shadow-lg hover:shadow-xl hover:shadow-cyan-400/30 transition-all duration-200 transform hover:scale-105 hover:from-cyan-300 hover:to-purple-300"
    >
     ⚡ Publish Post
    </button>
  </form>

  {#if form?.success && form.post}
    <p class="mt-6 p-3 rounded-lg bg-green-900/50 text-green-300 border border-green-500/50 text-center font-medium backdrop-blur-sm">
      ✅ Post added successfully!
    </p>
  {/if}

  {#if form?.error}
    <p class="mt-6 p-3 rounded-lg bg-red-900/50 text-red-300 border border-red-500/50 text-center font-medium backdrop-blur-sm">
      ❌ {form.error}
    </p>
  {/if}
    </div>

  <!-- Posts List -->
  {#if data.posts && data.posts.length > 0}
    <div class="mb-12">
      <h2 class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-10 mt-20 text-center drop-shadow-lg">⚡ All Posts</h2>
      <div class="grid gap-8 md:grid-cols-2">
        {#each data.posts as post}
          <div class="bg-black/20 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border border-white/10 relative hover:shadow-cyan-400/20 hover:border-cyan-400/30 transition-all duration-300">
            <h3 class="text-2xl font-bold text-purple-300 mb-3 drop-shadow-sm">{post.title}</h3>
            <p class="text-gray-300 mb-4 leading-relaxed">{post.content}</p>
            <p class="text-sm text-cyan-400 font-medium drop-shadow-sm">📅 {new Date(post.createdAt).toLocaleDateString()}</p>
            {#if editing === post._id}
              <form method="POST" action="?/update" class="mt-4 space-y-4">
                <input type="hidden" name="id" value={post._id} />
                <div>
                  <label class="block text-sm font-semibold text-cyan-300 mb-2">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={post.title}
                    required
                    class="w-full rounded-lg border border-cyan-400/50 bg-transparent px-4 py-3 text-white placeholder-cyan-600
                           focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/50 focus:shadow-cyan-400/20 outline-none transition-all duration-200"
                    placeholder="Enter your post title..."
                  />
                </div>
                <div>
                  <label class="block text-sm font-semibold text-cyan-300 mb-2">Content</label>
                  <textarea
                    name="content"
                    required
                    rows="4"
                    class="w-full rounded-lg border border-purple-400/50 bg-transparent px-4 py-3 text-white placeholder-purple-600
                           focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 focus:shadow-purple-400/20 outline-none transition-all duration-200 resize-none"
                    placeholder="Write something amazing..."
                  >{post.content}</textarea>
                </div>
                <div class="flex gap-2">
                  <button
                    type="submit"
                    class="bg-gradient-to-r from-cyan-400 to-purple-400 text-black cursor-pointer font-bold px-6 py-3
                           rounded-lg shadow-lg hover:shadow-xl hover:shadow-cyan-400/30 transition-all duration-200 transform hover:scale-105 hover:from-cyan-300 hover:to-purple-300"
                  >
                   Update Post
                  </button>
                  <button
                    type="button"
                    on:click={() => editing = null}
                    class="bg-gradient-to-r from-gray-500/80 to-gray-600/80 hover:from-gray-400 hover:to-gray-500 text-white px-6 py-3 cursor-pointer rounded-lg font-semibold shadow-lg hover:shadow-xl hover:shadow-gray-400/30 transition-all duration-200 transform hover:scale-105"
                  >
                   Cancel
                  </button>
                </div>
              </form>
            {/if}
            <div class="absolute top-4 right-4 flex flex-col gap-2">
              <button
                on:click={() => editing = post._id}
                class="mt-3 bg-gradient-to-r from-blue-500/80 to-cyan-500/80 hover:from-blue-400 hover:to-cyan-400 text-white px-4 py-2 cursor-pointer rounded-lg font-semibold shadow-lg hover:shadow-xl hover:shadow-blue-400/30 transition-all duration-200 transform hover:scale-105"
                title="Edit Post"
                aria-label="Edit Post"
              >
               Edit
              </button>
              <form method="POST" action="?/remove">
                <input type="hidden" name="id" value={post._id} />
                <button
                  type="submit"
                  class="bg-gradient-to-r from-red-500/80 to-pink-500/80 hover:from-red-400 hover:to-pink-400 text-white px-4 py-2 cursor-pointer rounded-lg font-semibold shadow-lg hover:shadow-xl hover:shadow-red-400/30 transition-all duration-200 transform hover:scale-105"
                  title="Delete Post"
                  aria-label="Delete Post"
                >
                 Delete
                </button>
              </form>
            </div>
          </div>
        {/each}
      </div>
    </div>
  {/if}
  </div>
</div>
