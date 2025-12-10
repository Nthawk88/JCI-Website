document.addEventListener('DOMContentLoaded', function() {
    const forumPosts = [
        {
            id: 1,
            creator: 'JCI_Official',
            verified: true,
            title: 'Introducing SkyVision X7: The Future of Aerial Cinematography',
            description: 'We are excited to announce the launch of our latest flagship drone, the SkyVision X7. This revolutionary drone features advanced stabilization, 8K video recording, and AI-powered flight modes that make professional cinematography accessible to everyone.',
            category: 'news',
            views: 15234,
            likes: 892,
            shares: 234
        },
        {
            id: 2,
            creator: 'DroneMaster_Pro',
            verified: true,
            title: 'Top 10 Tips for Better Aerial Photography',
            description: 'After years of professional drone photography, I\'ve compiled my top 10 tips for capturing stunning aerial shots. From lighting techniques to composition rules, these tips will help elevate your photography game.',
            category: 'tips',
            views: 8765,
            likes: 567,
            shares: 123
        },
        {
            id: 3,
            creator: 'JCI_Support',
            verified: true,
            title: 'Firmware Update 2.5.0 Available Now',
            description: 'We\'ve released a new firmware update that includes improved battery life, enhanced GPS accuracy, and new intelligent flight modes. Update your drone through the JCI app for the best experience.',
            category: 'news',
            views: 12345,
            likes: 445,
            shares: 89
        },
        {
            id: 4,
            creator: 'AerialFilmmaker',
            verified: true,
            title: 'SkyVision X7 Review: Is It Worth the Investment?',
            description: 'I\'ve been using the SkyVision X7 for 3 months now, and here\'s my honest review. The image quality is outstanding, but there are some considerations for budget-conscious buyers.',
            category: 'reviews',
            views: 9876,
            likes: 678,
            shares: 156
        },
        {
            id: 5,
            creator: 'JCI_Support',
            verified: true,
            title: 'Troubleshooting Common Flight Issues',
            description: 'Having trouble with your drone? Check out our comprehensive guide to troubleshooting common flight issues, including GPS problems, connection issues, and calibration tips.',
            category: 'support',
            views: 6543,
            likes: 234,
            shares: 67
        },
        {
            id: 6,
            creator: 'DroneEnthusiast',
            verified: false,
            title: 'Best Locations for Drone Photography in 2025',
            description: 'Share your favorite drone photography locations! I\'ve compiled a list of stunning locations that are drone-friendly and offer incredible aerial views.',
            category: 'community',
            views: 5432,
            likes: 345,
            shares: 98
        },
        {
            id: 7,
            creator: 'JCI_Official',
            verified: true,
            title: 'New Partnership with Major Film Studios',
            description: 'We\'re thrilled to announce our partnership with leading film studios. JCI drones will now be used in major Hollywood productions, bringing our technology to the big screen.',
            category: 'news',
            views: 11234,
            likes: 789,
            shares: 201
        },
        {
            id: 8,
            creator: 'TechReviewer',
            verified: true,
            title: 'Comparing JCI Drones: Which One Should You Buy?',
            description: 'A detailed comparison of all JCI drone models, including features, pricing, and use cases. Find the perfect drone for your needs and budget.',
            category: 'tips',
            views: 8765,
            likes: 512,
            shares: 134
        }
    ];

    const postsContainer = document.getElementById('postsContainer');
    const categoryButtons = document.querySelectorAll('.category-btn');

    let currentCategory = 'all';

    function renderPosts(category = 'all') {
        if (!postsContainer) return;

        const filteredPosts = category === 'all'
            ? forumPosts
            : forumPosts.filter(post => post.category === category);

        postsContainer.innerHTML = '';
        filteredPosts.forEach(post => {
            const postElement = createPostElement(post);
            postsContainer.appendChild(postElement);
        });
    }

    function createPostElement(post) {
        const postDiv = document.createElement('div');
        postDiv.className = 'forum-post';
        
        const verifiedBadge = post.verified 
            ? '<span class="verified-badge">Verified</span>' 
            : '';

        postDiv.innerHTML = `
            <div class="post-header">
                <div class="post-creator">
                    <span class="creator-username">${post.creator}</span>
                    ${verifiedBadge}
                </div>
                <span class="post-category">${post.category.charAt(0).toUpperCase() + post.category.slice(1)}</span>
            </div>
            <h3 class="post-title">${post.title}</h3>
            <p class="post-description">${post.description}</p>
            <div class="post-stats">
                <div class="stat-item">
                    <span class="stat-icon">👁️</span>
                    <span>${formatNumber(post.views)} views</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">❤️</span>
                    <span>${formatNumber(post.likes)} likes</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">📤</span>
                    <span>${formatNumber(post.shares)} shares</span>
                </div>
            </div>
        `;

        return postDiv;
    }

    function formatNumber(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'k';
        }
        return num.toString();
    }

    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            currentCategory = this.getAttribute('data-category');
            renderPosts(currentCategory);
        });
    });

    renderPosts();
});

