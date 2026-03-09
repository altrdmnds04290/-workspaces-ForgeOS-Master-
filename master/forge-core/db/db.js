let data = {
  users: [],
  posts: [],
  messages: [],
  events: []
};

export function addUser(user) {
  data.users.push(user);
  return user;
}

export function addPost(post) {
  data.posts.push(post);
  return post;
}

export function getPosts() {
  return data.posts;
}

export function addMessage(msg) {
  data.messages.push(msg);
  return msg;
}

export function getMessages() {
  return data.messages;
}

export function addEvent(ev) {
  data.events.push(ev);
  return ev;
}

export function getEvents() {
  return data.events;
}
