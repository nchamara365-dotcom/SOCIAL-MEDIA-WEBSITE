/**
 * VibeSphere - Global Data Store & LocalStorage Persistence Layer
 * No Node.js required - runs 100% in pure client-side browser JavaScript
 */

const STORAGE_KEYS = {
  CURRENT_USER: 'vibesphere_current_user',
  POSTS: 'vibesphere_posts',
  STORIES: 'vibesphere_stories',
  USERS: 'vibesphere_users',
  NOTIFICATIONS: 'vibesphere_notifications',
  CHATS: 'vibesphere_chats',
  THEME: 'vibesphere_theme',
  BOOKMARKS: 'vibesphere_bookmarks'
};

// Seed Current User
const defaultCurrentUser = {
  id: 'user_me',
  name: 'Kasun Bandara',
  handle: '@kasun_dev',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
  bio: 'Creative Frontend Developer & UI/UX enthusiast 🚀 Building future web experiences. Colombo, Sri Lanka 🇱🇰',
  location: 'Colombo, Sri Lanka',
  website: 'https://kasunportfolio.dev',
  joined: 'March 2023',
  followersCount: 1420,
  followingCount: 388,
  postsCount: 24,
  verified: true
};

// Seed Suggested / Online Users
const defaultUsers = [
  {
    id: 'user_1',
    name: 'Dilki Fernando',
    handle: '@dilki_f',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
    bio: 'Photographer & Visual Storyteller 📸 Sunsets, Coffee & Code',
    isFollowing: false,
    mutuals: 8,
    online: true
  },
  {
    id: 'user_2',
    name: 'Sahan Perera',
    handle: '@sahan_tech',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    bio: 'Fullstack Nomad | AI & Cloud Architect ⚡',
    isFollowing: true,
    mutuals: 14,
    online: true
  },
  {
    id: 'user_3',
    name: 'Apeksha Senaratne',
    handle: '@apeksha_designs',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80',
    bio: 'Product Designer @FinTech 🎨 Figma lover',
    isFollowing: false,
    mutuals: 5,
    online: false
  },
  {
    id: 'user_4',
    name: 'Kavindu Silva',
    handle: '@kavi_silva',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    bio: 'Traveler | Surfer in Mirissa 🏄‍♂️ Wildlife enthusiast',
    isFollowing: false,
    mutuals: 12,
    online: true
  },
  {
    id: 'user_5',
    name: 'Tharushi Jayawardena',
    handle: '@tharushi_j',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=250&q=80',
    bio: 'Digital Marketer & Fashion Creator ✨ Colombo vibes',
    isFollowing: false,
    mutuals: 3,
    online: false
  }
];

// Seed Stories
const defaultStories = [
  {
    id: 'story_me',
    userId: 'user_me',
    userName: 'Your Story',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    isSelf: true,
    media: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    caption: 'Sunny morning vibes in Galle Fort! ☀️🌴',
    timestamp: '2h ago'
  },
  {
    id: 'story_1',
    userId: 'user_1',
    userName: 'Dilki Fernando',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
    media: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
    caption: 'Golden hour hike today! Nature therapy 🍃',
    timestamp: '3h ago'
  },
  {
    id: 'story_2',
    userId: 'user_2',
    userName: 'Sahan Perera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
    media: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    caption: 'Debugging with dual ultrawides & green tea ☕💻',
    timestamp: '5h ago'
  },
  {
    id: 'story_4',
    userId: 'user_4',
    userName: 'Kavindu Silva',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
    media: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=800&q=80',
    caption: 'Catching sunset waves at Mirissa point 🌊🏄‍♂️',
    timestamp: '7h ago'
  },
  {
    id: 'story_5',
    userId: 'user_5',
    userName: 'Tharushi J.',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=250&q=80',
    media: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80',
    caption: 'Weekend aesthetic hunt 🛍️✨ Loving this fit!',
    timestamp: '9h ago'
  }
];

// Seed Posts
const defaultPosts = [
  {
    id: 'post_1',
    author: {
      name: 'Dilki Fernando',
      handle: '@dilki_f',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
      verified: true
    },
    content: 'Just wrapped up a breathtaking photoshoot in the misty hills of Ella, Sri Lanka. The mist rolling over the mountains in the early morning is something you have to experience once in your life. ⛰️✨ #SriLanka #EllaHikes #TravelDiaries #Photography',
    images: [
      'https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1000&q=80'
    ],
    timestamp: '25m ago',
    likesCount: 342,
    isLiked: false,
    commentsCount: 28,
    comments: [
      {
        id: 'c1',
        userName: 'Sahan Perera',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        text: 'Woah! The lighting in that first shot is unreal Dilki! 🔥📸',
        time: '18m ago'
      },
      {
        id: 'c2',
        userName: 'Apeksha Senaratne',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
        text: 'Adding this to my bucket list for next month! Beautiful colours.',
        time: '10m ago'
      }
    ],
    sharesCount: 14,
    isSaved: false,
    category: 'Travel'
  },
  {
    id: 'post_2',
    author: {
      name: 'Sahan Perera',
      handle: '@sahan_tech',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
      verified: true
    },
    content: 'Building software in 2026 feels like having superpowers. Modern frontend tools, instantaneous Tailwind CSS utilities, and edge compute allow solo creators to deploy apps that compete with multi-million dollar platforms. What are you building this weekend? 🚀💻 #WebDev #TechTrends #CodingLife #TailwindCSS',
    images: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80'
    ],
    timestamp: '2h ago',
    likesCount: 512,
    isLiked: true,
    commentsCount: 45,
    comments: [
      {
        id: 'c3',
        userName: 'Kasun Bandara',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        text: 'Totally agree Sahan! The speed of iteration right now is unmatched.',
        time: '1h ago'
      }
    ],
    sharesCount: 39,
    isSaved: true,
    category: 'Tech'
  },
  {
    id: 'post_3',
    author: {
      name: 'Apeksha Senaratne',
      handle: '@apeksha_designs',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80',
      verified: false
    },
    content: 'Fresh workspace setup refresh! Clean desk, warm amber lighting, and plenty of plants for good creative energy. Minimalism helps eliminate decision fatigue when designing complex workflows 🪴✨ #DeskSetup #Minimalism #DesignInspo',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80'
    ],
    timestamp: '4h ago',
    likesCount: 890,
    isLiked: false,
    commentsCount: 62,
    comments: [],
    sharesCount: 52,
    isSaved: false,
    category: 'Design'
  },
  {
    id: 'post_4',
    author: {
      name: 'Kavindu Silva',
      handle: '@kavi_silva',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
      verified: false
    },
    content: 'Early bird catches the cleanest sets. Weligama beach was glassy and pristine this morning. Never regret waking up at 5:30 AM for this feeling! 🌊🏄‍♂️☀️ #Surfing #OceanLife #SriLankaSurf',
    images: [
      'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1000&q=80'
    ],
    timestamp: '6h ago',
    likesCount: 421,
    isLiked: false,
    commentsCount: 19,
    comments: [],
    sharesCount: 11,
    isSaved: false,
    category: 'Lifestyle'
  }
];

// Seed Notifications
const defaultNotifications = [
  {
    id: 'notif_1',
    user: {
      name: 'Dilki Fernando',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
    },
    type: 'like',
    content: 'liked your comment: "Totally agree Sahan! The speed of iteration right now is unmatched."',
    time: '15m ago',
    isRead: false
  },
  {
    id: 'notif_2',
    user: {
      name: 'Kavindu Silva',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80'
    },
    type: 'follow',
    content: 'started following you.',
    time: '2h ago',
    isRead: false
  },
  {
    id: 'notif_3',
    user: {
      name: 'Sahan Perera',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    type: 'mention',
    content: 'mentioned you in a post: "What are you building this weekend? @kasun_dev"',
    time: '3h ago',
    isRead: true
  },
  {
    id: 'notif_4',
    user: {
      name: 'Apeksha Senaratne',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80'
    },
    type: 'comment',
    content: 'commented on your photo: "The contrast in this photo is sublime!"',
    time: '1d ago',
    isRead: true
  }
];

// Seed Chats & Messages
const defaultChats = [
  {
    id: 'chat_1',
    participant: {
      id: 'user_1',
      name: 'Dilki Fernando',
      handle: '@dilki_f',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80',
      online: true,
      lastSeen: 'Active now'
    },
    unreadCount: 1,
    messages: [
      { id: 'm1', sender: 'user_1', text: 'Hey Kasun! Did you check out the new camera lenses we talked about?', time: '11:20 AM', read: true },
      { id: 'm2', sender: 'user_me', text: 'Hey Dilki! Yes, the Sony 35mm f/1.4 looks incredible for low light shots.', time: '11:24 AM', read: true },
      { id: 'm3', sender: 'user_1', text: 'Exactly! Let me know if you want to join our sunset shoot this Saturday.', time: '11:32 AM', read: false }
    ]
  },
  {
    id: 'chat_2',
    participant: {
      id: 'user_2',
      name: 'Sahan Perera',
      handle: '@sahan_tech',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
      online: true,
      lastSeen: 'Active now'
    },
    unreadCount: 0,
    messages: [
      { id: 'm4', sender: 'user_2', text: 'Machan how is the new social app frontend coming along?', time: 'Yesterday', read: true },
      { id: 'm5', sender: 'user_me', text: 'Machan it looks super modern! Tailwind CSS, fluid animations, dark mode, stories, and zero backend required!', time: 'Yesterday', read: true },
      { id: 'm6', sender: 'user_2', text: 'Supiri machan! Excited to see the final build 🔥🚀', time: 'Yesterday', read: true }
    ]
  },
  {
    id: 'chat_3',
    participant: {
      id: 'user_4',
      name: 'Kavindu Silva',
      handle: '@kavi_silva',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
      online: false,
      lastSeen: '2h ago'
    },
    unreadCount: 0,
    messages: [
      { id: 'm7', sender: 'user_4', text: 'Waves were epic in Mirissa bro, plan a trip down south soon!', time: 'Nov 27', read: true },
      { id: 'm8', sender: 'user_me', text: 'Definitely bro, next weekend I will be there!', time: 'Nov 27', read: true }
    ]
  }
];

// Data Store Class
class DataStore {
  constructor() {
    this.init();
  }

  init() {
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(defaultCurrentUser));
    }
    if (!localStorage.getItem(STORAGE_KEYS.POSTS)) {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(defaultPosts));
    }
    if (!localStorage.getItem(STORAGE_KEYS.STORIES)) {
      localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(defaultStories));
    }
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(defaultUsers));
    }
    if (!localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) {
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(defaultNotifications));
    }
    if (!localStorage.getItem(STORAGE_KEYS.CHATS)) {
      localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(defaultChats));
    }
    if (!localStorage.getItem(STORAGE_KEYS.THEME)) {
      localStorage.setItem(STORAGE_KEYS.THEME, 'dark'); // default modern dark theme
    }
  }

  getCurrentUser() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) || defaultCurrentUser;
  }

  updateCurrentUser(updatedFields) {
    const user = { ...this.getCurrentUser(), ...updatedFields };
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  }

  getPosts() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.POSTS)) || defaultPosts;
  }

  addPost(post) {
    const posts = this.getPosts();
    posts.unshift(post);
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    return posts;
  }

  toggleLikePost(postId) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      post.isLiked = !post.isLiked;
      post.likesCount += post.isLiked ? 1 : -1;
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    }
    return post;
  }

  toggleSavePost(postId) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      post.isSaved = !post.isSaved;
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    }
    return post;
  }

  addComment(postId, commentText) {
    const posts = this.getPosts();
    const post = posts.find(p => p.id === postId);
    if (post) {
      const user = this.getCurrentUser();
      const newComment = {
        id: 'c_' + Date.now(),
        userName: user.name,
        avatar: user.avatar,
        text: commentText,
        time: 'Just now'
      };
      if (!post.comments) post.comments = [];
      post.comments.push(newComment);
      post.commentsCount = post.comments.length;
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
      return newComment;
    }
    return null;
  }

  deletePost(postId) {
    let posts = this.getPosts();
    posts = posts.filter(p => p.id !== postId);
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    return posts;
  }

  getStories() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.STORIES)) || defaultStories;
  }

  addStory(story) {
    const stories = this.getStories();
    stories.splice(1, 0, story); // insert right after "Your Story"
    localStorage.setItem(STORAGE_KEYS.STORIES, JSON.stringify(stories));
    return stories;
  }

  getUsers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || defaultUsers;
  }

  toggleFollowUser(userId) {
    const users = this.getUsers();
    const user = users.find(u => u.id === userId);
    if (user) {
      user.isFollowing = !user.isFollowing;
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
      
      // Update current user following count
      const me = this.getCurrentUser();
      me.followingCount += user.isFollowing ? 1 : -1;
      this.updateCurrentUser({ followingCount: me.followingCount });
    }
    return user;
  }

  getNotifications() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS)) || defaultNotifications;
  }

  markAllNotificationsRead() {
    const notifs = this.getNotifications();
    notifs.forEach(n => n.isRead = true);
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifs));
    return notifs;
  }

  getChats() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CHATS)) || defaultChats;
  }

  addChatMessage(chatId, text, senderId = 'user_me') {
    const chats = this.getChats();
    const chat = chats.find(c => c.id === chatId);
    if (chat) {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const newMsg = {
        id: 'msg_' + Date.now(),
        sender: senderId,
        text: text,
        time: timeStr,
        read: senderId === 'user_me'
      };
      chat.messages.push(newMsg);
      localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
      return { chat, message: newMsg };
    }
    return null;
  }

  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  }

  setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  resetAllData() {
    localStorage.clear();
    this.init();
    window.location.reload();
  }
}

// Global instance
window.vibeStore = new DataStore();
