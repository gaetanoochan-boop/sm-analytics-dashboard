// Mock Data
const dashboardData = {
    platforms: [
        { name: 'Instagram', icon: 'fa-instagram', followers: 45200, engagement: 3.8, growth: 5.2, color: 'instagram' },
        { name: 'Twitter', icon: 'fa-twitter', followers: 28300, engagement: 2.1, growth: 3.1, color: 'twitter' },
        { name: 'Facebook', icon: 'fa-facebook', followers: 38700, engagement: 1.9, growth: -0.5, color: 'facebook' },
        { name: 'LinkedIn', icon: 'fa-linkedin', followers: 12400, engagement: 4.2, growth: 8.7, color: 'linkedin' },
        { name: 'TikTok', icon: 'fa-tiktok', followers: 68900, engagement: 5.7, growth: 15.3, color: 'tiktok' },
        { name: 'YouTube', icon: 'fa-youtube', followers: 15600, engagement: 2.8, growth: 2.4, color: 'youtube' }
    ],
    
    recentPosts: [
        { platform: 'instagram', text: 'Check out our new product launch! 🚀', likes: 1234, comments: 89, shares: 45, time: '2 hours ago' },
        { platform: 'twitter', text: 'What do you think about the new update?', likes: 567, comments: 34, shares: 12, time: '5 hours ago' },
        { platform: 'tiktok', text: 'Behind the scenes video! 🎬', likes: 8900, comments: 234, shares: 567, time: '1 day ago' },
        { platform: 'linkedin', text: 'Excited to announce our new partnership', likes: 456, comments: 23, shares: 89, time: '2 days ago' },
        { platform: 'facebook', text: 'Weekend vibes with the team!', likes: 789, comments: 45, shares: 23, time: '3 days ago' }
    ],

    growthData: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        followers: [152000, 158000, 165000, 172000, 181000, 192000]
    },

    distributionData: [45200, 28300, 38700, 12400, 68900, 15600]
};

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateStats();
    renderPlatforms();
    renderRecentPosts();
    initCharts();
});

// Update stat cards
function updateStats() {
    const totals = dashboardData.platforms.reduce((acc, platform) => {
        acc.followers += platform.followers;
        acc.engagement += platform.engagement;
        return acc;
    }, { followers: 0, engagement: 0 });

    document.getElementById('totalFollowers').textContent = totals.followers.toLocaleString();
    document.getElementById('totalEngagement').textContent = formatNumber(totals.engagement / dashboardData.platforms.length) + '%';
    document.getElementById('totalPosts').textContent = '145';
    document.getElementById('avgEngagement').textContent = formatNumber(totals.engagement / dashboardData.platforms.length) + '%';
}

// Render platforms grid
function renderPlatforms() {
    const platformsGrid = document.getElementById('platformsGrid');
    platformsGrid.innerHTML = ''; // Clear existing content

    dashboardData.platforms.forEach(platform => {
        const growthClass = platform.growth >= 0 ? 'platform-growth' : 'platform-growth-negative';
        const growthSymbol = platform.growth >= 0 ? '↑' : '↓';
        
        platformsGrid.innerHTML += `
            <div class="platform-card">
                <div class="platform-icon ${platform.color}">
                    <i class="fab ${platform.icon}"></i>
                </div>
                <div class="platform-info">
                    <div class="platform-name">${platform.name}</div>
                    <div class="platform-stats">
                        <span>${platform.followers.toLocaleString()} followers</span>
                        <span class="${growthClass}">${growthSymbol} ${Math.abs(platform.growth)}%</span>
                    </div>
                    <div class="platform-stats">
                        <span>Engagement: ${platform.engagement}%</span>
                    </div>
                </div>
            </div>
        `;
    });
}

// Render recent posts
function renderRecentPosts() {
    const recentPostsDiv = document.getElementById('recentPosts');
    recentPostsDiv.innerHTML = ''; // Clear existing content

    dashboardData.recentPosts.forEach(post => {
        recentPostsDiv.innerHTML += `
            <div class="post-item">
                <div class="post-platform" style="background: ${getPlatformColor(post.platform)}">
                    <i class="fab fa-${post.platform}"></i>
                </div>
                <div class="post-content">
                    <div class="post-text">${post.text}</div>
                    <div class="post-meta">
                        <span><i class="far fa-heart"></i> ${post.likes.toLocaleString()}</span>
                        <span><i class="far fa-comment"></i> ${post.comments}</span>
                        <span><i class="far fa-share-square"></i> ${post.shares}</span>
                        <span><i class="far fa-clock"></i> ${post.time}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

// Initialize charts
function initCharts() {
    // Follower Growth Chart
    const ctx1 = document.getElementById('growthChart').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: dashboardData.growthData.labels,
            datasets: [{
                label: 'Followers',
                data: dashboardData.growthData.followers,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#667eea',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#333',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    callbacks: {
                        label: function(context) {
                            return `Followers: ${context.raw.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    grid: {
                        display: true,
                        color: 'rgba(0,0,0,0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value.toLocaleString();
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Distribution Chart
    const ctx2 = document.getElementById('distributionChart').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Instagram', 'Twitter', 'Facebook', 'LinkedIn', 'TikTok', 'YouTube'],
            datasets: [{
                data: dashboardData.distributionData,
                backgroundColor: [
                    '#f09433',
                    '#1da1f2',
                    '#4267b2',
                    '#0077b5',
                    '#000000',
                    '#ff0000'
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: '#333',
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.raw / total) * 100).toFixed(1);
                            return `${context.label}: ${context.raw.toLocaleString()} (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '60%'
        }
    });
}

// Helper function for platform colors
function getPlatformColor(platform) {
    const colors = {
        instagram: 'linear-gradient(45deg, #f09433, #d62976, #962fbf)',
        twitter: '#1da1f2',
        tiktok: '#000000',
        linkedin: '#0077b5',
        facebook: '#4267b2',
        youtube: '#ff0000'
    };
    return colors[platform] || '#667eea';
}

// Helper function to format numbers
function formatNumber(num) {
    return num.toFixed(1);
}

// Optional: Add refresh functionality
let refreshInterval = setInterval(refreshData, 30000); // Refresh every 30 seconds

function refreshData() {
    // Simulate data refresh
    console.log('Refreshing data...');
    // You could add API calls here to fetch real data
}

// Optional: Add click handlers for interactive elements
document.querySelectorAll('.stat-card').forEach(card => {
    card.addEventListener('click', () => {
        console.log('Stat card clicked');
        // Add your custom logic here
    });
});

// Optional: Add window resize handler for responsive charts
window.addEventListener('resize', () => {
    // Charts will automatically resize due to Chart.js responsive setting
    console.log('Window resized');
});

// Optional: Export data function
function exportDashboardData() {
    const dataStr = JSON.stringify(dashboardData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'dashboard-data.json';
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

// Optional: Add keyboard shortcut for export (Ctrl+E)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        exportDashboardData();
    }
});