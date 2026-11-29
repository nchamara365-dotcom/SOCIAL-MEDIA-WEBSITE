# ⚡ VibeSphere - Modern Multi-Page Social Media Platform

A next-generation, high-performance social media web application built with **HTML5, CSS3, Vanilla JavaScript, and Tailwind CSS**.

> **No Node.js or backend server required!**
> Everything runs 100% inside the browser using HTML, CSS, JavaScript, and client-side `localStorage`.

---

## 🌟 Pages & Key Features

### 1. `index.html` (Home Feed)
- **Top Sticky Navbar**: VibeSphere brand logo, global live search with instant dropdown recommendations, Dark/Light mode toggle, Quick Post button, notification & message badges, user avatar.
- **Stories Carousel**: Full-screen story viewer with interactive auto-progress bar, tap/click navigation (next/previous story), and "Add Story" modal.
- **"What's on your mind?" Composer**: Post modal with text, preset Unsplash photo attachments, custom image URL support, feelings/emojis, and privacy selector.
- **Interactive Posts Feed**:
  - Heart button with bounce animation and live counter.
  - Expandable comments section with live comment submission.
  - Share post & copy link support.
  - Save/Bookmark toggle.
  - 3-dots dropdown menu (Copy link, save, delete post).
- **Feed Filters**: *For You*, *🔥 Trending*, and *📸 Media Only*.
- **Right Sidebar**: *Who to Follow* (instant follow/unfollow toggle) & *Trending Hashtags* widgets.

### 2. `explore.html` (Discovery & Search)
- Explore hero with live search bar.
- Category filters: *All, Travel, Photography, Tech & Code, Design, Nature, Lifestyle*.
- Featured creators row with follow buttons.
- Instagram/Pinterest-style visual masonry grid with hover overlay and full-screen **Lightbox Modal**.

### 3. `profile.html` (User Profile)
- Hero header with customizable Cover Photo and Avatar with online badge.
- Bio, follower/following stats, location, website link, and joined date.
- **Edit Profile Modal**: Change name, bio, avatar URL, cover photo, location, and website in real-time (persisted to LocalStorage).
- Tab navigation:
  - **Posts**: User's own posts with live post/delete.
  - **Media & Photos**: High-res photo gallery with lightbox view.
  - **Liked Vibes**: All posts liked by the user.
  - **About**: Detailed bio, passions/skills badges, and community achievement cards.

### 4. `messages.html` (Direct Messenger / Chat)
- Split-screen modern messenger.
- Conversation list with online status rings, unread badges, and search.
- Active chat window with chat header, voice/video call mock modal.
- Real-time chat bubbles with sent/delivered/read double ticks.
- **Smart Simulated Replies**: Automatic typing indicator and realistic conversational responses from friends!

### 5. `notifications.html` (Notifications Center)
- Filter by *All, Unread, Likes, Comments, Follows*.
- "Mark all as read" button that updates badge indicators across all pages.

### 6. `saved.html` (Saved Bookmarks)
- Private collection of bookmarked posts and inspirations with quick remove.

### 7. `settings.html` (Account & System Settings)
- Light / Dark Mode selector.
- Privacy & visibility controls (Private profile, online status, read receipts).
- Notification preferences.
- Data backup export (JSON) and one-click "Reset to Default Demo Data".

---

## 🚀 How to Run the Website

### Option 1: Direct File Open
Simply double-click `index.html` or drag it into any modern web browser (Google Chrome, Microsoft Edge, Firefox, Brave, Safari).

### Option 2: Live Server (Optional)
If using VS Code, right-click `index.html` and click **"Open with Live Server"**.

---

## 🎨 Technologies Used
- **HTML5**: Clean semantic multi-page structure.
- **Tailwind CSS (CDN)**: Modern responsive utility classes.
- **Custom CSS (`css/style.css`)**: Glassmorphism, heart animations, story rings, custom scrollbars, toast notifications.
- **Font Awesome 6 (CDN)**: Pixel-perfect UI icons.
- **Google Fonts**: Plus Jakarta Sans.
- **JavaScript (`js/data.js` & `js/app.js`)**: Reactive state management, LocalStorage synchronization, modal managers, toast system.
