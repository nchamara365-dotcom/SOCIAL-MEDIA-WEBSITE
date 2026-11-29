/**
 * VibeSphere - Main Application Core Script
 * Handles UI interactions, rendering, modals, themes, toasts, and reactive updates
 */

// Initialize Theme immediately
(function initTheme() {
  const theme = localStorage.getItem('vibesphere_theme') || 'dark';
  if (theme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
})();

// Toast Notification Manager
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  const bgColors = {
    success: 'bg-emerald-600 text-white',
    error: 'bg-rose-600 text-white',
    info: 'bg-indigo-600 text-white'
  };
  const iconTypes = {
    success: '<i class="fa-solid fa-circle-check text-lg"></i>',
    error: '<i class="fa-solid fa-circle-exclamation text-lg"></i>',
    info: '<i class="fa-solid fa-circle-info text-lg"></i>'
  };

  toast.className = `toast ${bgColors[type] || bgColors.info} shadow-xl backdrop-blur-md`;
  toast.innerHTML = `
    ${iconTypes[type] || iconTypes.info}
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Global Theme Switcher
function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  if (isDark) {
    document.documentElement.classList.remove('dark');
    window.vibeStore.setTheme('light');
    showToast('Switched to Light mode ☀️', 'info');
  } else {
    document.documentElement.classList.add('dark');
    window.vibeStore.setTheme('dark');
    showToast('Switched to Dark mode 🌙', 'info');
  }
  updateThemeIcon();
}

function updateThemeIcon() {
  const icons = document.querySelectorAll('.theme-toggle-icon');
  const isDark = document.documentElement.classList.contains('dark');
  icons.forEach(icon => {
    if (isDark) {
      icon.className = 'fa-solid fa-sun text-amber-400 theme-toggle-icon text-lg';
    } else {
      icon.className = 'fa-solid fa-moon text-indigo-600 theme-toggle-icon text-lg';
    }
  });
}

// Render Global Navigation Bar Component
function renderNavbar(activePage = 'home') {
  const navContainer = document.getElementById('global-navbar');
  if (!navContainer) return;

  const currentUser = window.vibeStore.getCurrentUser();
  const notifs = window.vibeStore.getNotifications();
  const unreadNotifs = notifs.filter(n => !n.isRead).length;
  const isDark = document.documentElement.classList.contains('dark');

  navContainer.innerHTML = `
    <nav class="sticky top-0 z-40 w-full bg-white/80 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          
          <!-- Brand Logo -->
          <div class="flex items-center gap-3">
            <a href="index.html" class="flex items-center gap-2.5 group">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
                <i class="fa-solid fa-bolt-lightning text-xl"></i>
              </div>
              <span class="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                VibeSphere
              </span>
            </a>
          </div>

          <!-- Global Search Input with Dropdown -->
          <div class="hidden md:flex flex-1 max-w-md mx-8 relative">
            <div class="relative w-full">
              <span class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <i class="fa-solid fa-magnifying-glass"></i>
              </span>
              <input 
                id="global-search-input"
                type="text" 
                placeholder="Search posts, people, #hashtags..." 
                class="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 rounded-full text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                oninput="handleGlobalSearch(this.value)"
                onfocus="showSearchResults()"
              />
              <div id="search-results-box" class="hidden absolute top-12 left-0 w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl p-2 z-50 max-h-96 overflow-y-auto">
                <!-- Search results injected here -->
              </div>
            </div>
          </div>

          <!-- Nav Action Icons -->
          <div class="flex items-center gap-2 sm:gap-3">
            <!-- Theme Toggle -->
            <button onclick="toggleTheme()" class="w-10 h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" title="Toggle Dark/Light Mode">
              <i class="fa-solid ${isDark ? 'fa-sun text-amber-400' : 'fa-moon text-indigo-600'} theme-toggle-icon text-lg"></i>
            </button>

            <!-- Create Post Quick Button -->
            <button onclick="openCreatePostModal()" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-sm shadow-md shadow-indigo-500/20 hover:opacity-95 hover:shadow-lg transition-all transform active:scale-95">
              <i class="fa-solid fa-plus"></i>
              <span>Create</span>
            </button>

            <!-- Notifications Icon Link -->
            <a href="notifications.html" class="relative w-10 h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${activePage === 'notifications' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400' : ''}">
              <i class="fa-regular fa-bell text-lg"></i>
              ${unreadNotifs > 0 ? `<span class="absolute top-1.5 right-1.5 w-4 h-4 bg-pink-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">${unreadNotifs}</span>` : ''}
            </a>

            <!-- Messages Icon Link -->
            <a href="messages.html" class="relative w-10 h-10 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${activePage === 'messages' ? 'bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400' : ''}">
              <i class="fa-regular fa-paper-plane text-lg"></i>
              <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full"></span>
            </a>

            <!-- User Profile Avatar & Dropdown -->
            <div class="relative ml-1">
              <a href="profile.html" class="flex items-center gap-2 p-1 rounded-full hover:ring-2 hover:ring-indigo-500 transition-all">
                <img src="${currentUser.avatar}" alt="${currentUser.name}" class="w-9 h-9 rounded-full object-cover border border-slate-300 dark:border-slate-700" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </nav>
  `;
}

// Render Left Sidebar Navigation
function renderLeftSidebar(active = 'home') {
  const container = document.getElementById('left-sidebar');
  if (!container) return;

  const currentUser = window.vibeStore.getCurrentUser();

  const links = [
    { id: 'home', label: 'Feed', href: 'index.html', icon: 'fa-solid fa-house' },
    { id: 'explore', label: 'Explore', href: 'explore.html', icon: 'fa-regular fa-compass' },
    { id: 'notifications', label: 'Notifications', href: 'notifications.html', icon: 'fa-regular fa-bell' },
    { id: 'messages', label: 'Messages', href: 'messages.html', icon: 'fa-regular fa-paper-plane' },
    { id: 'saved', label: 'Saved Posts', href: 'saved.html', icon: 'fa-regular fa-bookmark' },
    { id: 'profile', label: 'My Profile', href: 'profile.html', icon: 'fa-regular fa-user' },
    { id: 'settings', label: 'Settings', href: 'settings.html', icon: 'fa-solid fa-gear' },
  ];

  container.innerHTML = `
    <div class="sticky top-20 space-y-4">
      
      <!-- Current User Mini Card -->
      <a href="profile.html" class="block p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-all group">
        <div class="flex items-center gap-3">
          <img src="${currentUser.avatar}" alt="${currentUser.name}" class="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500/30 group-hover:ring-indigo-500 transition-all" />
          <div class="min-w-0 flex-1">
            <h4 class="font-bold text-slate-900 dark:text-slate-100 truncate flex items-center gap-1.5">
              ${currentUser.name}
              ${currentUser.verified ? '<i class="fa-solid fa-circle-check text-indigo-500 text-xs"></i>' : ''}
            </h4>
            <p class="text-xs text-slate-500 dark:text-slate-400 truncate">${currentUser.handle}</p>
          </div>
        </div>
        <div class="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex justify-between text-center text-xs">
          <div>
            <span class="font-bold text-slate-800 dark:text-slate-200">${currentUser.postsCount}</span>
            <p class="text-slate-400">Posts</p>
          </div>
          <div>
            <span class="font-bold text-slate-800 dark:text-slate-200">${currentUser.followersCount}</span>
            <p class="text-slate-400">Followers</p>
          </div>
          <div>
            <span class="font-bold text-slate-800 dark:text-slate-200">${currentUser.followingCount}</span>
            <p class="text-slate-400">Following</p>
          </div>
        </div>
      </a>

      <!-- Navigation Menu -->
      <nav class="bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-2xl p-2 shadow-sm space-y-1">
        ${links.map(link => `
          <a href="${link.href}" class="flex items-center gap-3.5 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
            active === link.id 
              ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20' 
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/50'
          }">
            <i class="${link.icon} text-lg w-5 text-center"></i>
            <span>${link.label}</span>
          </a>
        `).join('')}
      </nav>

      <!-- Post Creation Trigger Button in Sidebar -->
      <button onclick="openCreatePostModal()" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 hover:from-indigo-500 hover:to-pink-400 text-white font-bold shadow-lg shadow-purple-500/25 transition-all transform active:scale-95 flex items-center justify-center gap-2">
        <i class="fa-solid fa-feather-pointed"></i>
        <span>Post a Vibe</span>
      </button>

      <!-- Mini footer -->
      <div class="px-2 text-xs text-slate-400 space-y-1">
        <div class="flex flex-wrap gap-x-3 gap-y-1">
          <a href="explore.html" class="hover:underline">Explore</a>
          <a href="settings.html" class="hover:underline">Privacy</a>
          <a href="settings.html" class="hover:underline">Terms</a>
          <a href="profile.html" class="hover:underline">Help</a>
        </div>
        <p>© 2026 VibeSphere Inc. Made with ❤️</p>
      </div>

    </div>
  `;
}

// Render Right Sidebar (Who to follow & Trending topics)
function renderRightSidebar() {
  const container = document.getElementById('right-sidebar');
  if (!container) return;

  const users = window.vibeStore.getUsers();

  const trendingTopics = [
    { tag: '#SriLankaTravel', count: '48.5K posts', category: 'Trending in Sri Lanka' },
    { tag: '#TailwindCSS', count: '124.2K posts', category: 'Technology' },
    { tag: '#ColomboNights', count: '19.8K posts', category: 'Nightlife & Food' },
    { tag: '#MirissaSurfing', count: '8.4K posts', category: 'Sports & Outdoors' },
    { tag: '#CleanCode2026', count: '32.1K posts', category: 'Programming' }
  ];

  container.innerHTML = `
    <div class="sticky top-20 space-y-4">
      
      <!-- Who to Follow Widget -->
      <div class="p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-bold text-slate-900 dark:text-slate-100 text-sm">Who to Follow</h3>
          <a href="explore.html" class="text-xs text-indigo-500 hover:underline font-medium">See all</a>
        </div>
        <div class="space-y-3">
          ${users.map(u => `
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="relative">
                  <img src="${u.avatar}" alt="${u.name}" class="w-10 h-10 rounded-full object-cover" />
                  ${u.online ? '<span class="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white dark:ring-slate-800"></span>' : ''}
                </div>
                <div class="min-w-0">
                  <h4 class="font-semibold text-xs text-slate-900 dark:text-slate-100 truncate">${u.name}</h4>
                  <p class="text-[11px] text-slate-400 truncate">${u.handle}</p>
                </div>
              </div>
              <button 
                onclick="handleFollowClick('${u.id}', this)"
                class="px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  u.isFollowing 
                    ? 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'
                }"
              >
                ${u.isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Trending Hashtags Widget -->
      <div class="p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 shadow-sm">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-bold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
            <i class="fa-solid fa-arrow-trend-up text-pink-500"></i>
            Trending for You
          </h3>
          <i class="fa-solid fa-sliders text-slate-400 text-xs cursor-pointer hover:text-slate-600"></i>
        </div>
        <div class="space-y-3">
          ${trendingTopics.map(t => `
            <a href="explore.html" class="block group">
              <span class="text-[11px] text-slate-400 group-hover:text-indigo-400">${t.category}</span>
              <h4 class="font-bold text-sm text-slate-800 dark:text-slate-200 group-hover:text-indigo-500 transition-colors">${t.tag}</h4>
              <p class="text-[11px] text-slate-400">${t.count}</p>
            </a>
          `).join('')}
        </div>
      </div>

    </div>
  `;
}

// Follow / Unfollow handler
function handleFollowClick(userId, buttonElem) {
  const updatedUser = window.vibeStore.toggleFollowUser(userId);
  if (!updatedUser) return;

  if (updatedUser.isFollowing) {
    buttonElem.className = 'px-3 py-1.5 rounded-full text-xs font-semibold transition-all bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30';
    buttonElem.innerText = 'Following';
    showToast(`You are now following ${updatedUser.name} 🎉`, 'success');
  } else {
    buttonElem.className = 'px-3 py-1.5 rounded-full text-xs font-semibold transition-all bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm';
    buttonElem.innerText = 'Follow';
    showToast(`Unfollowed ${updatedUser.name}`, 'info');
  }

  // Refresh left sidebar stats if on screen
  const currentUser = window.vibeStore.getCurrentUser();
  const leftFollowing = document.querySelector('#left-sidebar span[data-stat="following"]');
  if (leftFollowing) leftFollowing.innerText = currentUser.followingCount;
}

// Render Stories Bar
function renderStories() {
  const container = document.getElementById('stories-container');
  if (!container) return;

  const stories = window.vibeStore.getStories();

  container.innerHTML = `
    <div class="flex items-center gap-3 overflow-x-auto no-scrollbar py-2 px-1">
      <!-- Add Story Card -->
      <div onclick="openCreateStoryModal()" class="flex-shrink-0 flex flex-col items-center gap-1.5 cursor-pointer group">
        <div class="relative w-16 h-16 rounded-full p-[2px] border-2 border-dashed border-indigo-500 group-hover:scale-105 transition-transform flex items-center justify-center">
          <img src="${stories[0].avatar}" class="w-full h-full rounded-full object-cover filter brightness-90" />
          <div class="absolute bottom-0 right-0 w-5 h-5 bg-indigo-600 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-white text-[10px]">
            <i class="fa-solid fa-plus"></i>
          </div>
        </div>
        <span class="text-xs font-medium text-slate-700 dark:text-slate-300 w-16 truncate text-center">Add Story</span>
      </div>

      <!-- User Stories -->
      ${stories.map((story, index) => `
        <div onclick="openStoryViewer(${index})" class="flex-shrink-0 flex flex-col items-center gap-1.5 cursor-pointer group">
          <div class="story-ring w-16 h-16 group-hover:scale-105 transition-transform">
            <div class="p-[2px] bg-white dark:bg-slate-900 rounded-full w-full h-full">
              <img src="${story.avatar}" alt="${story.userName}" class="w-full h-full rounded-full object-cover" />
            </div>
          </div>
          <span class="text-xs font-medium text-slate-700 dark:text-slate-300 w-16 truncate text-center">${story.userName.split(' ')[0]}</span>
        </div>
      `).join('')}
    </div>
  `;
}

// Story Viewer Modal with Progress Bar
let currentStoryIndex = 0;
let storyTimer = null;

function openStoryViewer(index) {
  currentStoryIndex = index;
  const stories = window.vibeStore.getStories();
  const story = stories[index];
  if (!story) return;

  let modal = document.getElementById('story-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'story-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="relative w-full max-w-md h-[88vh] max-h-[780px] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between">
      
      <!-- Top Bar: Progress & User info -->
      <div class="relative z-20 p-4 bg-gradient-to-b from-black/80 to-transparent">
        <!-- Progress bar -->
        <div class="w-full bg-white/20 h-1 rounded-full overflow-hidden mb-3">
          <div id="story-progress-bar" class="bg-white h-full w-0 transition-all duration-[5000ms] ease-linear"></div>
        </div>

        <div class="flex items-center justify-between text-white">
          <div class="flex items-center gap-2.5">
            <img src="${story.avatar}" class="w-9 h-9 rounded-full object-cover border border-white/40" />
            <div>
              <p class="font-bold text-sm drop-shadow">${story.userName}</p>
              <p class="text-xs text-white/70 drop-shadow">${story.timestamp}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button onclick="closeStoryViewer()" class="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center hover:bg-black/60 transition-colors">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Story Media Background -->
      <div class="absolute inset-0 z-0">
        <img src="${story.media}" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      </div>

      <!-- Navigation Click zones (left / right) -->
      <div class="absolute inset-0 z-10 flex">
        <div onclick="prevStory()" class="w-1/3 h-full cursor-pointer"></div>
        <div class="w-1/3 h-full"></div>
        <div onclick="nextStory()" class="w-1/3 h-full cursor-pointer"></div>
      </div>

      <!-- Bottom Caption & Quick Reply -->
      <div class="relative z-20 p-4">
        <p class="text-white text-sm mb-3 drop-shadow-md">${story.caption || ''}</p>
        <div class="flex items-center gap-2">
          <input type="text" placeholder="Reply to ${story.userName}..." class="flex-1 bg-white/20 border border-white/30 rounded-full px-4 py-2 text-white placeholder-white/70 text-sm focus:outline-none focus:bg-white/30" onkeydown="if(event.key === 'Enter'){ showToast('Reply sent to ${story.userName}! 💬', 'success'); this.value = ''; }" />
          <button onclick="showToast('Loved this story! ❤️', 'success')" class="w-10 h-10 rounded-full bg-white/20 text-rose-500 flex items-center justify-center hover:scale-110 transition-transform">
            <i class="fa-solid fa-heart text-lg"></i>
          </button>
        </div>
      </div>

    </div>
  `;

  modal.classList.remove('hidden');

  // Trigger progress animation
  setTimeout(() => {
    const bar = document.getElementById('story-progress-bar');
    if (bar) bar.style.width = '100%';
  }, 50);

  clearTimeout(storyTimer);
  storyTimer = setTimeout(() => {
    nextStory();
  }, 5000);
}

function nextStory() {
  const stories = window.vibeStore.getStories();
  if (currentStoryIndex < stories.length - 1) {
    openStoryViewer(currentStoryIndex + 1);
  } else {
    closeStoryViewer();
  }
}

function prevStory() {
  if (currentStoryIndex > 0) {
    openStoryViewer(currentStoryIndex - 1);
  }
}

function closeStoryViewer() {
  clearTimeout(storyTimer);
  const modal = document.getElementById('story-modal');
  if (modal) modal.remove();
}

// Render Single Post Card Component
function createPostHTML(post) {
  const isSingleImage = post.images && post.images.length === 1;
  const isMultipleImages = post.images && post.images.length > 1;

  let imageMarkup = '';
  if (isSingleImage) {
    imageMarkup = `
      <div class="mt-3 rounded-2xl overflow-hidden max-h-[500px] border border-slate-100 dark:border-slate-700/50 cursor-pointer" onclick="openLightbox('${post.images[0]}')">
        <img src="${post.images[0]}" alt="Post media" class="w-full h-full object-cover hover:scale-101 transition-transform duration-300" />
      </div>
    `;
  } else if (isMultipleImages) {
    imageMarkup = `
      <div class="mt-3 grid grid-cols-2 gap-2 rounded-2xl overflow-hidden max-h-[460px] border border-slate-100 dark:border-slate-700/50">
        ${post.images.map(img => `
          <div class="h-56 overflow-hidden cursor-pointer" onclick="openLightbox('${img}')">
            <img src="${img}" alt="Post media" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        `).join('')}
      </div>
    `;
  }

  // Parse hashtags into clickable spans
  const formattedContent = (post.content || '').replace(/#(\w+)/g, '<a href="explore.html" class="text-indigo-500 font-medium hover:underline">#$1</a>');

  return `
    <article id="${post.id}" class="bg-white dark:bg-slate-800/80 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700/60 shadow-sm transition-all hover:shadow-md">
      
      <!-- Post Header -->
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <a href="profile.html">
            <img src="${post.author.avatar}" alt="${post.author.name}" class="w-10 h-10 rounded-full object-cover" />
          </a>
          <div>
            <div class="flex items-center gap-1.5">
              <a href="profile.html" class="font-bold text-sm text-slate-900 dark:text-slate-100 hover:text-indigo-500 transition-colors">
                ${post.author.name}
              </a>
              ${post.author.verified ? '<i class="fa-solid fa-circle-check text-indigo-500 text-xs"></i>' : ''}
              <span class="text-xs text-slate-400">·</span>
              <span class="text-xs text-slate-400">${post.timestamp}</span>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400">${post.author.handle}</p>
          </div>
        </div>

        <!-- 3 Dots Options Menu -->
        <div class="relative">
          <button onclick="togglePostDropdown('${post.id}')" class="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
            <i class="fa-solid fa-ellipsis"></i>
          </button>
          <div id="dropdown-${post.id}" class="hidden absolute right-0 mt-1 w-44 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-1 z-30">
            <button onclick="copyPostLink('${post.id}')" class="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2">
              <i class="fa-solid fa-link"></i> Copy Link
            </button>
            <button onclick="savePostToggle('${post.id}')" class="w-full text-left px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 flex items-center gap-2">
              <i class="fa-regular fa-bookmark"></i> ${post.isSaved ? 'Remove from Saved' : 'Save Post'}
            </button>
            ${post.author.handle === '@kasun_dev' ? `
              <button onclick="deletePostAction('${post.id}')" class="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 flex items-center gap-2">
                <i class="fa-solid fa-trash-can"></i> Delete Post
              </button>
            ` : ''}
          </div>
        </div>
      </div>

      <!-- Post Body -->
      <div class="mt-3 text-sm text-slate-800 dark:text-slate-200 leading-relaxed break-words">
        ${formattedContent}
      </div>

      <!-- Post Media -->
      ${imageMarkup}

      <!-- Action Buttons Bar -->
      <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs">
        
        <!-- Like Button -->
        <button onclick="likePostAction('${post.id}')" class="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors group">
          <i class="${post.isLiked ? 'fa-solid text-rose-500 animate-heart' : 'fa-regular group-hover:text-rose-500'} fa-heart text-base"></i>
          <span class="font-semibold ${post.isLiked ? 'text-rose-500' : ''}" id="likes-count-${post.id}">${post.likesCount}</span>
        </button>

        <!-- Comment Button -->
        <button onclick="toggleCommentsDrawer('${post.id}')" class="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          <i class="fa-regular fa-comment text-base"></i>
          <span class="font-semibold" id="comments-count-${post.id}">${post.commentsCount || (post.comments ? post.comments.length : 0)}</span>
        </button>

        <!-- Share Button -->
        <button onclick="sharePostAction('${post.id}')" class="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
          <i class="fa-regular fa-share-from-square text-base"></i>
          <span class="font-semibold">${post.sharesCount || 12}</span>
        </button>

        <!-- Bookmark Button -->
        <button onclick="savePostToggle('${post.id}')" class="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-amber-50 dark:hover:bg-amber-900/20 hover:text-amber-500 transition-colors">
          <i class="${post.isSaved ? 'fa-solid text-amber-500' : 'fa-regular'} fa-bookmark text-base" id="save-icon-${post.id}"></i>
        </button>

      </div>

      <!-- Comments Drawer (Expandable) -->
      <div id="comments-drawer-${post.id}" class="hidden mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-3">
        <!-- New Comment Input -->
        <div class="flex items-center gap-2">
          <img src="${window.vibeStore.getCurrentUser().avatar}" class="w-8 h-8 rounded-full object-cover" />
          <div class="flex-1 flex items-center bg-slate-100 dark:bg-slate-700/60 rounded-full px-3 py-1.5 border border-slate-200 dark:border-slate-600">
            <input 
              id="comment-input-${post.id}"
              type="text" 
              placeholder="Write a thoughtful comment..." 
              class="w-full bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
              onkeydown="if(event.key === 'Enter') submitComment('${post.id}')"
            />
            <button onclick="submitComment('${post.id}')" class="text-indigo-500 hover:text-indigo-600 font-bold text-xs ml-2">
              Post
            </button>
          </div>
        </div>

        <!-- Comments List -->
        <div id="comments-list-${post.id}" class="space-y-2 max-h-60 overflow-y-auto">
          ${(post.comments || []).map(c => `
            <div class="flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-700/30">
              <img src="${c.avatar}" class="w-7 h-7 rounded-full object-cover mt-0.5" />
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2">
                  <span class="font-bold text-xs text-slate-800 dark:text-slate-200">${c.userName}</span>
                  <span class="text-[10px] text-slate-400">${c.time}</span>
                </div>
                <p class="text-xs text-slate-700 dark:text-slate-300 mt-0.5">${c.text}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

    </article>
  `;
}

// Render Feed
function renderFeed(filter = 'all') {
  const container = document.getElementById('feed-container');
  if (!container) return;

  const posts = window.vibeStore.getPosts();
  let filteredPosts = posts;

  if (filter === 'media') {
    filteredPosts = posts.filter(p => p.images && p.images.length > 0);
  } else if (filter === 'trending') {
    filteredPosts = [...posts].sort((a, b) => b.likesCount - a.likesCount);
  }

  if (filteredPosts.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 p-8">
        <i class="fa-regular fa-folder-open text-4xl text-slate-400 mb-3"></i>
        <h3 class="font-bold text-slate-700 dark:text-slate-300">No posts found</h3>
        <p class="text-xs text-slate-400 mt-1">Be the first to share a vibe!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredPosts.map(post => createPostHTML(post)).join('');
}

// Post Interaction Handlers
function likePostAction(postId) {
  const post = window.vibeStore.toggleLikePost(postId);
  if (!post) return;

  const countElem = document.getElementById(`likes-count-${postId}`);
  if (countElem) countElem.innerText = post.likesCount;

  const btn = countElem.closest('button');
  const icon = btn.querySelector('i');
  if (post.isLiked) {
    icon.className = 'fa-solid fa-heart text-base text-rose-500 animate-heart';
    countElem.classList.add('text-rose-500');
    showToast('Liked post! ❤️', 'success');
  } else {
    icon.className = 'fa-regular fa-heart text-base group-hover:text-rose-500';
    countElem.classList.remove('text-rose-500');
  }
}

function savePostToggle(postId) {
  const post = window.vibeStore.toggleSavePost(postId);
  if (!post) return;

  const icon = document.getElementById(`save-icon-${postId}`);
  if (icon) {
    if (post.isSaved) {
      icon.className = 'fa-solid text-amber-500 fa-bookmark text-base';
      showToast('Post saved to your bookmarks! 🔖', 'success');
    } else {
      icon.className = 'fa-regular fa-bookmark text-base';
      showToast('Removed from saved bookmarks', 'info');
    }
  }

  // If we are currently on the saved.html page, re-render it
  if (window.location.pathname.includes('saved.html')) {
    if (typeof renderSavedPosts === 'function') renderSavedPosts();
  }
}

function toggleCommentsDrawer(postId) {
  const drawer = document.getElementById(`comments-drawer-${postId}`);
  if (drawer) {
    drawer.classList.toggle('hidden');
    if (!drawer.classList.contains('hidden')) {
      const input = document.getElementById(`comment-input-${postId}`);
      if (input) input.focus();
    }
  }
}

function submitComment(postId) {
  const input = document.getElementById(`comment-input-${postId}`);
  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  const comment = window.vibeStore.addComment(postId, text);
  input.value = '';

  if (comment) {
    const list = document.getElementById(`comments-list-${postId}`);
    if (list) {
      const item = document.createElement('div');
      item.className = 'flex items-start gap-2.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-700/30 animate-pulse';
      item.innerHTML = `
        <img src="${comment.avatar}" class="w-7 h-7 rounded-full object-cover mt-0.5" />
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2">
            <span class="font-bold text-xs text-slate-800 dark:text-slate-200">${comment.userName}</span>
            <span class="text-[10px] text-slate-400">${comment.time}</span>
          </div>
          <p class="text-xs text-slate-700 dark:text-slate-300 mt-0.5">${comment.text}</p>
        </div>
      `;
      list.prepend(item);
      setTimeout(() => item.classList.remove('animate-pulse'), 400);
    }

    const countElem = document.getElementById(`comments-count-${postId}`);
    if (countElem) {
      const count = parseInt(countElem.innerText || '0') + 1;
      countElem.innerText = count;
    }
    showToast('Comment published! 💬', 'success');
  }
}

function togglePostDropdown(postId) {
  const menu = document.getElementById(`dropdown-${postId}`);
  if (menu) menu.classList.toggle('hidden');
}

function copyPostLink(postId) {
  const url = `${window.location.origin}/index.html#${postId}`;
  navigator.clipboard.writeText(url).then(() => {
    showToast('Post link copied to clipboard! 📋', 'success');
    togglePostDropdown(postId);
  });
}

function sharePostAction(postId) {
  if (navigator.share) {
    navigator.share({
      title: 'VibeSphere Post',
      text: 'Check out this awesome post on VibeSphere!',
      url: window.location.href
    }).catch(() => {});
  } else {
    copyPostLink(postId);
  }
}

function deletePostAction(postId) {
  if (confirm('Are you sure you want to delete this post?')) {
    window.vibeStore.deletePost(postId);
    const postElem = document.getElementById(postId);
    if (postElem) {
      postElem.style.transition = 'all 0.3s ease';
      postElem.style.transform = 'scale(0.9)';
      postElem.style.opacity = '0';
      setTimeout(() => postElem.remove(), 300);
    }
    showToast('Post deleted', 'info');
  }
}

// Lightbox Modal for Images
function openLightbox(imageUrl) {
  let modal = document.getElementById('lightbox-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'lightbox-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4';
    modal.onclick = (e) => {
      if (e.target === modal || e.target.closest('#close-lightbox-btn')) modal.remove();
    };
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="relative max-w-4xl max-h-[90vh] flex flex-col items-center">
      <button id="close-lightbox-btn" class="absolute -top-12 right-0 text-white text-2xl hover:text-rose-400 transition-colors">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <img src="${imageUrl}" class="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl" />
    </div>
  `;
}

// Create Post Modal & Logic
function openCreatePostModal() {
  let modal = document.getElementById('create-post-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'create-post-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4';
    document.body.appendChild(modal);
  }

  const currentUser = window.vibeStore.getCurrentUser();

  modal.innerHTML = `
    <div class="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden transform transition-all">
      
      <!-- Modal Header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700/60">
        <h3 class="font-bold text-slate-900 dark:text-slate-100 text-base">Create a Post</h3>
        <button onclick="closeCreatePostModal()" class="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <!-- Modal Body -->
      <div class="p-6 space-y-4">
        <div class="flex items-center gap-3">
          <img src="${currentUser.avatar}" class="w-10 h-10 rounded-full object-cover" />
          <div>
            <h4 class="font-bold text-sm text-slate-900 dark:text-slate-100">${currentUser.name}</h4>
            <div class="flex items-center gap-1.5 text-xs text-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded-full w-max">
              <i class="fa-solid fa-earth-americas text-[10px]"></i>
              <span>Public</span>
            </div>
          </div>
        </div>

        <textarea 
          id="post-content-input"
          placeholder="What's happening in your world? Share thoughts, #tags, or project updates..." 
          rows="4" 
          class="w-full bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 text-sm focus:outline-none resize-none"
        ></textarea>

        <!-- Image URL attachment input -->
        <div id="image-input-container" class="space-y-2">
          <div class="flex items-center gap-2">
            <input 
              id="post-image-url-input"
              type="text" 
              placeholder="Paste Image URL (Unsplash, etc.) or choose below"
              class="flex-1 text-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              oninput="previewPostImage(this.value)"
            />
          </div>
          
          <!-- Quick Image Presets -->
          <div class="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <span class="text-[11px] text-slate-400 font-medium">Quick presets:</span>
            <button type="button" onclick="selectPresetImage('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80')" class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors">Yosemite</button>
            <button type="button" onclick="selectPresetImage('https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80')" class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors">Coding</button>
            <button type="button" onclick="selectPresetImage('https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80')" class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors">Sri Lanka</button>
            <button type="button" onclick="selectPresetImage('https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80')" class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-indigo-500 hover:text-white transition-colors">Healthy Food</button>
          </div>

          <div id="image-preview-box" class="hidden relative rounded-2xl overflow-hidden max-h-48 border border-slate-200 dark:border-slate-700">
            <img id="image-preview-elem" src="" class="w-full h-full object-cover" />
            <button onclick="clearImagePreview()" class="absolute top-2 right-2 w-7 h-7 bg-black/70 text-white rounded-full flex items-center justify-center hover:bg-black transition-colors">
              <i class="fa-solid fa-xmark text-xs"></i>
            </button>
          </div>
        </div>

        <!-- Attachment Tools Bar -->
        <div class="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div class="flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <button type="button" onclick="document.getElementById('post-image-url-input').focus()" class="w-9 h-9 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-indigo-500 transition-colors" title="Attach Image">
              <i class="fa-regular fa-image text-base"></i>
            </button>
            <button type="button" onclick="insertEmoji('🔥')" class="w-9 h-9 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-amber-500 transition-colors" title="Fire">
              🔥
            </button>
            <button type="button" onclick="insertEmoji('🚀')" class="w-9 h-9 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-indigo-500 transition-colors" title="Rocket">
              🚀
            </button>
            <button type="button" onclick="insertEmoji('✨')" class="w-9 h-9 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-pink-500 transition-colors" title="Sparkles">
              ✨
            </button>
          </div>

          <button 
            onclick="publishNewPost()" 
            class="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-md shadow-indigo-500/20 active:scale-95 transition-all"
          >
            Publish Post
          </button>
        </div>
      </div>

    </div>
  `;
}

function selectPresetImage(url) {
  const input = document.getElementById('post-image-url-input');
  if (input) {
    input.value = url;
    previewPostImage(url);
  }
}

function previewPostImage(url) {
  const box = document.getElementById('image-preview-box');
  const img = document.getElementById('image-preview-elem');
  if (url && url.trim()) {
    img.src = url.trim();
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}

function clearImagePreview() {
  const input = document.getElementById('post-image-url-input');
  const box = document.getElementById('image-preview-box');
  if (input) input.value = '';
  if (box) box.classList.add('hidden');
}

function insertEmoji(emoji) {
  const textarea = document.getElementById('post-content-input');
  if (textarea) {
    textarea.value += ' ' + emoji;
    textarea.focus();
  }
}

function closeCreatePostModal() {
  const modal = document.getElementById('create-post-modal');
  if (modal) modal.remove();
}

function publishNewPost() {
  const contentInput = document.getElementById('post-content-input');
  const imageInput = document.getElementById('post-image-url-input');

  const content = contentInput ? contentInput.value.trim() : '';
  const imageUrl = imageInput ? imageInput.value.trim() : '';

  if (!content && !imageUrl) {
    showToast('Please enter some text or add an image!', 'error');
    return;
  }

  const currentUser = window.vibeStore.getCurrentUser();
  const newPost = {
    id: 'post_' + Date.now(),
    author: {
      name: currentUser.name,
      handle: currentUser.handle,
      avatar: currentUser.avatar,
      verified: currentUser.verified
    },
    content: content,
    images: imageUrl ? [imageUrl] : [],
    timestamp: 'Just now',
    likesCount: 0,
    isLiked: false,
    commentsCount: 0,
    comments: [],
    sharesCount: 0,
    isSaved: false,
    category: 'General'
  };

  window.vibeStore.addPost(newPost);
  
  // Update post count
  currentUser.postsCount += 1;
  window.vibeStore.updateCurrentUser({ postsCount: currentUser.postsCount });

  closeCreatePostModal();
  showToast('Post published successfully! 🚀', 'success');

  // If on home feed, re-render
  if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
    renderFeed('all');
  } else if (window.location.pathname.includes('profile.html')) {
    if (typeof renderProfilePosts === 'function') renderProfilePosts();
  }
}

// Add Story Modal & Logic
function openCreateStoryModal() {
  let modal = document.getElementById('create-story-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'create-story-modal';
    modal.className = 'fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4';
    document.body.appendChild(modal);
  }

  modal.innerHTML = `
    <div class="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700/60">
        <h3 class="font-bold text-slate-900 dark:text-slate-100 text-base">Add to Your Story</h3>
        <button onclick="document.getElementById('create-story-modal').remove()" class="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="p-6 space-y-4">
        <div>
          <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Story Image URL</label>
          <input 
            id="story-image-input"
            type="text" 
            placeholder="https://images.unsplash.com/..." 
            class="w-full text-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            value="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Caption</label>
          <input 
            id="story-caption-input"
            type="text" 
            placeholder="Feeling good today! ✨" 
            class="w-full text-xs bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>

        <button 
          onclick="publishNewStory()" 
          class="w-full py-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 text-white font-bold text-sm shadow-md shadow-pink-500/20 active:scale-95 transition-all"
        >
          Share to Story
        </button>
      </div>
    </div>
  `;
}

function publishNewStory() {
  const imgInput = document.getElementById('story-image-input');
  const capInput = document.getElementById('story-caption-input');
  const media = imgInput ? imgInput.value.trim() : '';
  const caption = capInput ? capInput.value.trim() : '';

  if (!media) {
    showToast('Please enter an image URL for your story!', 'error');
    return;
  }

  const currentUser = window.vibeStore.getCurrentUser();
  const story = {
    id: 'story_' + Date.now(),
    userId: currentUser.id,
    userName: currentUser.name,
    avatar: currentUser.avatar,
    media: media,
    caption: caption,
    timestamp: 'Just now'
  };

  window.vibeStore.addStory(story);
  const modal = document.getElementById('create-story-modal');
  if (modal) modal.remove();

  showToast('Story added to your profile! 📸', 'success');
  renderStories();
}

// Global search handling
function handleGlobalSearch(query) {
  const box = document.getElementById('search-results-box');
  if (!box) return;

  if (!query || query.trim().length === 0) {
    box.classList.add('hidden');
    return;
  }

  const cleanQ = query.trim().toLowerCase();
  const posts = window.vibeStore.getPosts();
  const users = window.vibeStore.getUsers();

  const matchedUsers = users.filter(u => u.name.toLowerCase().includes(cleanQ) || u.handle.toLowerCase().includes(cleanQ));
  const matchedPosts = posts.filter(p => p.content.toLowerCase().includes(cleanQ));

  let html = '';

  if (matchedUsers.length > 0) {
    html += '<p class="text-[11px] font-bold text-slate-400 px-3 py-1 uppercase">People</p>';
    matchedUsers.forEach(u => {
      html += `
        <a href="profile.html" class="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
          <img src="${u.avatar}" class="w-8 h-8 rounded-full object-cover" />
          <div class="min-w-0">
            <h5 class="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">${u.name}</h5>
            <p class="text-[10px] text-slate-400 truncate">${u.handle}</p>
          </div>
        </a>
      `;
    });
  }

  if (matchedPosts.length > 0) {
    html += '<p class="text-[11px] font-bold text-slate-400 px-3 py-1 uppercase mt-2">Posts</p>';
    matchedPosts.forEach(p => {
      html += `
        <a href="index.html#${p.id}" class="block px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
          <p class="text-xs text-slate-800 dark:text-slate-200 line-clamp-2">${p.content}</p>
          <span class="text-[10px] text-slate-400">By ${p.author.name}</span>
        </a>
      `;
    });
  }

  if (matchedUsers.length === 0 && matchedPosts.length === 0) {
    html = '<p class="text-xs text-slate-400 text-center py-4">No matching people or posts found</p>';
  }

  box.innerHTML = html;
  box.classList.remove('hidden');
}

function showSearchResults() {
  const input = document.getElementById('global-search-input');
  if (input && input.value.trim().length > 0) {
    handleGlobalSearch(input.value);
  }
}

// Close search results when clicking outside
document.addEventListener('click', (e) => {
  const searchBox = document.getElementById('search-results-box');
  const searchInput = document.getElementById('global-search-input');
  if (searchBox && searchInput && !searchBox.contains(e.target) && e.target !== searchInput) {
    searchBox.classList.add('hidden');
  }
});
