<script>
  import { goto } from "$app/navigation";

  function goToPosts() {
    goto("/posts");
  }
</script>

<div class="min-h-screen flex flex-col items-center justify-center bg-black text-white">
  <div class="max-w-3xl text-center px-6">
    <h1 class="text-5xl md:text-6xl font-extrabold mb-10 leading-tight drop-shadow-lg">
      🚀 Welcome to <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">BlogStars</span>
    </h1>
    <p class="text-lg md:text-xl text-gray-300 mb-10 drop-shadow-sm">
      Create, share, and explore posts with the power of SvelteKit & MongoDB.
    </p>

    <button
      on:click={goToPosts}
      class="px-8 py-4 text-xl bg-gradient-to-r from-cyan-400 to-purple-400 active:scale-90 text-black text-lg font-bold rounded-xl shadow-lg hover:shadow-xl hover:shadow-cyan-400/30 transition-all duration-200 transform hover:scale-105 cursor-pointer"
    >
      ⚡ Explore Posts...
    </button>
  </div>

  <div class="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl px-6">
    <div class="p-6 bg-black/30 rounded-2xl shadow-lg border border-white/10 hover:shadow-cyan-400/20 transition cursor-pointer">
      <h2 class="text-xl font-bold mb-2 text-cyan-400 drop-shadow-md">⚡ Fast</h2>
      <p class="text-gray-300 drop-shadow-sm">Built with SvelteKit for blazing fast performance.</p>
    </div>
    <div class="p-6 bg-black/30 rounded-2xl shadow-lg border border-white/10 hover:shadow-purple-400/20 transition cursor-pointer">
      <h2 class="text-xl font-bold mb-2 text-purple-400 drop-shadow-md">📦 Scalable</h2>
      <p class="text-gray-300 drop-shadow-sm">Powered by MongoDB to handle your posts at scale.</p>
    </div>
    <div class="p-6 bg-black/30 rounded-2xl shadow-lg border border-white/10 hover:shadow-indigo-400/20 transition cursor-pointer">
      <h2 class="text-xl font-bold mb-2 text-indigo-400 drop-shadow-md">🎨 Modern</h2>
      <p class="text-gray-300 drop-shadow-sm">Styled with TailwindCSS for a clean, professional design.</p>
    </div>
  </div>
</div>
