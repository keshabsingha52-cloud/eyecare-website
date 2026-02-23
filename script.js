// --- Navigation logic for single-page feel ---
function navigateTo(pageId) {
    // Prevent default anchor behavior if called from an inline handler
    if (event) event.preventDefault();

    // Remove active class from all sections
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active');
    });

    // Add active class to target section
    const targetSection = document.getElementById(pageId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        // Simple check if href includes the pageId
        if (link.getAttribute('href') === '#' + pageId) {
            link.classList.add('active');
        }
    });

    // Close mobile menu if open
    document.getElementById('nav').classList.remove('open');
}


document.addEventListener('DOMContentLoaded', () => {

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.getElementById('nav');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
            header.style.padding = '0.5rem 0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = '0';
        }
    });

    // --- Blog Data and Filtering ---
    const blogPosts = [
        {
            id: 1,
            title: "5 Daily Habits to Prevent Digital Eye Strain",
            excerpt: "Spending 8+ hours on a computer? Discover the 20-20-20 rule and other proven methods to keep your eyes fresh.",
            category: "digital-strain",
            categoryName: "Digital Eye Strain",
            image: "https://images.unsplash.com/photo-1542490074-ce5d83c27e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            date: "Oct 12, 2026",
            author: "Dr. Sarah Jenkins"
        },
        {
            id: 2,
            title: "Top 10 Foods for Crystal Clear Vision",
            excerpt: "Carrots aren't the only eye-friendly food. Learn about lutein-rich leafy greens and omega-fatty acids.",
            category: "nutrition",
            categoryName: "Nutrition",
            image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            date: "Oct 10, 2026",
            author: "Nutrionist Mark Liu"
        },
        {
            id: 3,
            title: "When Should Your Child Get Their First Eye Exam?",
            excerpt: "Early detection is key for pediatric eye conditions. Here is a timeline of when to schedule checkups.",
            category: "kids",
            categoryName: "Kids Vision",
            image: "https://images.unsplash.com/photo-1511855662705-728639257d19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            date: "Oct 05, 2026",
            author: "Dr. Alan Grant"
        },
        {
            id: 4,
            title: "Glaucoma: The Silent Thief of Sight",
            excerpt: "Glaucoma often has no early symptoms. Learn why regular screening is critical after age 40.",
            category: "eye-health",
            categoryName: "Eye Health",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            date: "Oct 01, 2026",
            author: "Dr. Sarah Jenkins"
        },
        {
            id: 5,
            title: "Blue Light Glasses: Do They Actually Work?",
            excerpt: "Separating marketing hype from medical science regarding blue-light-blocking lenses.",
            category: "digital-strain",
            categoryName: "Digital Eye Strain",
            image: "https://images.unsplash.com/photo-1509939527010-333e1ee81fef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            date: "Sep 28, 2026",
            author: "Dr. Emily Chen"
        },
        {
            id: 6,
            title: "Lasik Surgery: What to Expect During Recovery",
            excerpt: "A comprehensive day-by-day guide on healing from refractive surgery.",
            category: "eye-health",
            categoryName: "Eye Health",
            image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            date: "Sep 22, 2026",
            author: "Dr. James Wilson"
        }
    ];

    const blogGrid = document.getElementById('blog-grid');
    const categoryBtns = document.querySelectorAll('.cat-btn');

    // Function to render blogs
    function renderBlogs(filter = 'all') {
        if (!blogGrid) return;

        blogGrid.innerHTML = '';

        const filteredPosts = filter === 'all'
            ? blogPosts
            : blogPosts.filter(post => post.category === filter);

        filteredPosts.forEach(post => {
            const card = document.createElement('article');
            card.className = 'blog-card';
            card.innerHTML = `
                <div class="blog-img">
                    <span class="blog-category-tag">${post.categoryName}</span>
                    <img src="${post.image}" alt="${post.title}" loading="lazy">
                </div>
                <div class="blog-content">
                    <h3>${post.title}</h3>
                    <p>${post.excerpt}</p>
                    <div class="blog-meta">
                        <span><i class="fa-regular fa-calendar" style="margin-right: 5px;"></i> ${post.date}</span>
                        <span><i class="fa-solid fa-user-doctor" style="margin-right: 5px;"></i> ${post.author}</span>
                    </div>
                    <a href="#" class="btn btn-secondary" style="margin-top: 1.5rem; width: 100%;">Read Article</a>
                </div>
            `;
            blogGrid.appendChild(card);
        });
    }

    // Initial render
    renderBlogs();

    // Category filtering logic
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active from all buttons
            categoryBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            const targetBtn = e.currentTarget;
            targetBtn.classList.add('active');

            const category = targetBtn.getAttribute('data-category');
            renderBlogs(category);
        });
    });

    // Contact Form submission mockup
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent Successfully';
                btn.classList.replace('btn-primary', 'btn-secondary');
                contactForm.reset();

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.replace('btn-secondary', 'btn-primary');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    // Initial check for hash in URL to load correct tab
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(hash)) {
        navigateTo(hash);
    }
});
