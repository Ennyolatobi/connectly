// Sample Data
const samplePosts = [
  {
    author: "Sarah Johnson",
    avatar: "S",
    time: "2h ago",
    mood: "🌟 Inspired",
    content: "Just finished working on an amazing project! Growth happens when you challenge yourself 🚀",
    image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?w=900",
    likes: 234,
    comments: 45,
    shares: 12
  },
  {
    author: "Michael Brown",
    avatar: "M",
    time: "5h ago",
    mood: "💭 Thoughtful",
    content: "Technology is about people first, code second. What problem are you solving today?",
    image: null,
    likes: 189,
    comments: 67,
    shares: 23
  },
  {
    author: "Alex Rivera",
    avatar: "A",
    time: "8h ago",
    mood: "🎉 Excited",
    content: "We just shipped a major update 🚀 Huge shoutout to this incredible team!",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
    likes: 456,
    comments: 92,
    shares: 34
  },
  {
    author: "Jessica Lee",
    avatar: "J",
    time: "1d ago",
    mood: "😊 Happy",
    content: "Weekend reset ☀️ Sometimes stepping away is the most productive thing you can do.",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
    likes: 612,
    comments: 104,
    shares: 56
  },
  {
    author: "Daniel Kim",
    avatar: "D",
    time: "2d ago",
    mood: "💪 Motivated",
    content: "Consistency beats motivation. Small steps every day add up.",
    image: null,
    likes: 321,
    comments: 58,
    shares: 19
  }
];

        // State
        let currentMood = "😊 Happy";
        let posts = [...samplePosts];

                // Mood Selection
        const moodBtns = document.querySelectorAll('.mood-btn');
        moodBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                moodBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentMood = btn.dataset.mood;
            });
        });

        // Create Post
        const createPostBtn = document.getElementById('createPost');
        const postInput = document.querySelector('.post-input');

        createPostBtn.addEventListener('click', () => {
            const content = postInput.value.trim();
            if (!content) return;

            const newPost = {
                author: "You",
                avatar: "Y",
                time: "Just now",
                mood: currentMood,
                content: content,
                image: null,
                likes: 0,
                comments: 0,
                shares: 0
            };

            posts.unshift(newPost);
            postInput.value = '';
            renderPosts();
        });

        // Render Posts
        function renderPosts() {
            const container = document.getElementById('postsContainer');
            container.innerHTML = posts.map((post, index) => `
                <div class="post">
                    <div class="post-header">
                        <div class="avatar">${post.avatar}</div>
                        <div class="post-info">
                            <div class="post-author">${post.author}</div>
                            <div class="post-meta">
                                <span>${post.time}</span>
                                <span class="mood-tag">${post.mood}</span>
                            </div>
                        </div>
                        <button class="icon-btn">
                            <i class="fas fa-ellipsis-h"></i>
                        </button>
                    </div>
                    <div class="post-content">${post.content}</div>
                    ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}
                    <div class="post-stats">
                        <span><i class="fas fa-heart"></i> ${post.likes}</span>
                        <span><i class="fas fa-comment"></i> ${post.comments}</span>
                        <span><i class="fas fa-share"></i> ${post.shares}</span>
                    </div>
                    <div class="post-interactions">
                        <button class="interact-btn" onclick="likePost(${index})">
                            <i class="far fa-heart"></i> Like
                        </button>
                        <button class="interact-btn">
                            <i class="far fa-comment"></i> Comment
                        </button>
                        <button class="interact-btn">
                            <i class="fas fa-share"></i> Share
                        </button>
                        <button class="interact-btn">
                            <i class="far fa-bookmark"></i> Save
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // Like Post
        function likePost(index) {
            const post = posts[index];
            post.likes++;
            renderPosts();
            
            // Add visual feedback
            const likeBtn = document.querySelectorAll('.interact-btn')[index * 4];
            likeBtn.classList.add('liked');
            const heartIcon = likeBtn.querySelector('i');
            heartIcon.classList.remove('far');
            heartIcon.classList.add('fas');
        }


        // Theme Toggle
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        const themeIcon = themeToggle.querySelector('i');

        themeToggle.addEventListener('click', () => {
            const currentTheme = body.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            body.setAttribute('data-theme', newTheme);
            
            if (newTheme === 'light') {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
            }
        });


        // Navigation Items
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                navItems.forEach(nav => nav.classList.remove('active'));
                item.classList.add('active');
            });
        });

        // Follow Buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('follow-btn')) {
                if (e.target.textContent === 'Follow') {
                    e.target.textContent = 'Following';
                    e.target.style.background = 'var(--bg-tertiary)';
                } else {
                    e.target.textContent = 'Follow';
                    e.target.style.background = 'var(--accent)';
                }
            }
        });

        // Trending Items Click
        const trendingItems = document.querySelectorAll('.trending-item');
        trendingItems.forEach(item => {
            item.addEventListener('click', () => {
                const topic = item.querySelector('.trending-topic').textContent;
                alert(`Exploring ${topic}... This would filter posts by this trending topic!`);
            });
        });

        // Story Click
        const stories = document.querySelectorAll('.story');
        stories.forEach(story => {
            story.addEventListener('click', () => {
                const name = story.querySelector('.story-name').textContent;
                if (name === 'Your Story') {
                    alert('Create your story! This would open a story creator.');
                } else {
                    alert(`Viewing ${name}'s story...`);
                }
            });
        });

        // Notification Button
        const notificationBtn = document.getElementById('notificationBtn');
        notificationBtn.addEventListener('click', () => {
            alert('Notifications:\n\n• Sarah Johnson liked your post\n• New follower: Alex Rivera\n• Michael Brown commented on your post');
        });

        // Search Button
        const searchBtn = document.getElementById('searchBtn');
        searchBtn.addEventListener('click', () => {
            const searchQuery = prompt('Search CONNECTLY:');
            if (searchQuery) {
                alert(`Searching for "${searchQuery}"...`);
            }
        });

        // Profile Button

const profileBtn = document.getElementById('profileBtn');
profileBtn.addEventListener('click', () => {
    // Redirect to profile page
    window.location.href = 'profile.html';
});

        // Tool Buttons in Post Creator
        const toolBtns = document.querySelectorAll('.tool-btn');
        toolBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                const actions = ['image', 'video', 'poll', 'location'];
                const actionNames = ['Add Image', 'Add Video', 'Create Poll', 'Add Location'];
                alert(`${actionNames[index]} feature coming soon!`);
            });
        });

        // Post Menu Button
        document.addEventListener('click', (e) => {
            if (e.target.closest('.post-header .icon-btn')) {
                alert('Post options:\n\n• Edit post\n• Delete post\n• Save post\n• Report post\n• Share via...');
            }
        });

        // Keyboard Shortcut - Post with Ctrl+Enter
        postInput.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'Enter') {
                createPostBtn.click();
            }
        });

        // Auto-resize textarea
        postInput.addEventListener('input', () => {
            postInput.style.height = 'auto';
            postInput.style.height = postInput.scrollHeight + 'px';
        });

        // Initialize - Render posts on load
        renderPosts();

        // Smooth scroll for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Add loading animation when creating post
        createPostBtn.addEventListener('click', () => {
            const originalText = createPostBtn.innerHTML;
            createPostBtn.innerHTML = '<span class="loading"></span>';
            createPostBtn.disabled = true;
            
            setTimeout(() => {
                createPostBtn.innerHTML = originalText;
                createPostBtn.disabled = false;
            }, 500);
        });

        // Simulate real-time updates
        setInterval(() => {
            const notificationBadge = document.querySelector('.notification-badge');
            if (notificationBadge) {
                const currentCount = parseInt(notificationBadge.textContent);
                if (Math.random() > 0.7) {
                    notificationBadge.textContent = currentCount + 1;
                    notificationBadge.style.animation = 'none';
                    setTimeout(() => {
                        notificationBadge.style.animation = '';
                    }, 10);
                }
            }
        }, 30000);

        // Handle window resize for responsive adjustments
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                console.log('Window resized - layout adjusted');
            }, 250);
        });

        console.log('🎉 CONNECTLY loaded successfully!');
document.addEventListener("DOMContentLoaded", renderPosts);
