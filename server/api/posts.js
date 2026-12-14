const API = "http://localhost:3000/api/posts";

async function request(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || res.statusText);
  }
  return res.status === 204 ? null : res.json();
}

// turns row into component
export function mapPost(row) {
  return {
    id: row.post_id,
    content: row.post_content,
    imageUrl: row.image_url,
    date: new Date(row.post_date),
    author: {
      id: row.poster_id,
      username: row.username,
      imageUrl: row.user_image_url,
    },
  };
}

export const getPosts = async () =>
  (
    await request(API, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
  ).map(mapPost);
export const getPost = async (id) =>
  mapPost(
    await request(`${API}/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
  );
export const createPost = (post) =>
  request(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(post),
  });
export const updatePost = (id, post) =>
  request(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
    body: JSON.stringify(post),
  });
export const deletePost = (id) =>
  request(`${API}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
export const deleteAllPosts = () =>
  request(API, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });
