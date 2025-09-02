import { connectDB } from '$lib/db/mongoose.js';

connectDB();

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
  return resolve(event);
}
