// Create snowflakes
function createSnowflakes() {
    const snowContainer = document.getElementById('snowContainer');
    const snowflakeSymbols = ['❄', '❅', '❆', '✻', '✼', '✽'];
    
    // Create 50 snowflakes
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
        
        // Random starting position
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 2 + 's';
        
        // Random size
        const size = Math.random() * 0.5 + 0.5;
        snowflake.style.fontSize = size + 'em';
        
        snowContainer.appendChild(snowflake);
    }
}

// Create confetti
function createConfetti(x, y) {
    const confettiContainer = document.getElementById('confettiContainer');
    const confettiCount = 50;
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#ffe66d', '#ff8c42', '#ff1744', '#00e676'];
    const shapes = ['square', 'circle', 'triangle'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        confetti.style.background = color;
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        
        // Random size
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        // Shape
        if (shape === 'circle') {
            confetti.style.borderRadius = '50%';
        } else if (shape === 'triangle') {
            confetti.style.width = '0';
            confetti.style.height = '0';
            confetti.style.background = 'transparent';
            confetti.style.borderLeft = size/2 + 'px solid transparent';
            confetti.style.borderRight = size/2 + 'px solid transparent';
            confetti.style.borderBottom = size + 'px solid ' + color;
        }
        
        // Random direction and velocity
        const angle = Math.random() * Math.PI * 2;
        const velocity = 150 + Math.random() * 100;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 50; // Slight upward bias
        
        confetti.style.setProperty('--tx', tx + 'px');
        confetti.style.setProperty('--ty', ty + 'px');
        confetti.style.setProperty('--rotate', (Math.random() * 720 - 360) + 'deg');
        
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.remove();
            }
        }, 2000);
    }
}

// Create explosion particles
function createExplosion(x, y) {
    const particlesContainer = document.getElementById('particlesContainer');
    const particleCount = 20;
    const colors = ['#ffd700', '#ffed4e', '#ff6b6b', '#4ecdc4', '#ffe66d'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random color
        const color = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = color;
        particle.style.boxShadow = `0 0 10px ${color}`;
        
        // Random explosion direction
        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 150 + Math.random() * 80;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        // Random size
        const size = Math.random() * 8 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particlesContainer.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// Handle gift box click
function handleGiftClick() {
    const giftBox = document.getElementById('giftBox');
    const christmasCard = document.getElementById('christmasCard');
    
    // Prevent multiple clicks
    if (giftBox.classList.contains('opened')) {
        return;
    }
    
    // Mark as opened
    giftBox.classList.add('opened');
    
    // Get gift box position
    const rect = giftBox.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    // Create confetti and explosion
    createConfetti(x, y);
    createExplosion(x, y);
    
    // Hide hint
    const hint = document.querySelector('.gift-hint');
    if (hint) {
        hint.style.opacity = '0';
        hint.style.transition = 'opacity 0.3s ease';
    }
    
    // Position card at gift box location
    christmasCard.style.left = x + 'px';
    christmasCard.style.top = y + 'px';
    christmasCard.style.transform = 'translate(-50%, -50%) scale(0)';
    christmasCard.classList.add('show');
    
    // Animate card flying out
    setTimeout(() => {
        christmasCard.style.transform = 'translate(-50%, -50%) scale(1)';
        christmasCard.style.transition = 'transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
    }, 300);
}

// Handle card click to flip
function handleCardClick(event) {
    // Stop event propagation to prevent closing when clicking inside card
    event.stopPropagation();
    
    const cardInner = document.querySelector('.card-inner');
    if (cardInner) {
        cardInner.classList.toggle('flipped');
    }
}

// Hide card when clicking outside
function hideCard() {
    const christmasCard = document.getElementById('christmasCard');
    if (christmasCard?.classList.contains('show')) {
        christmasCard.classList.remove('show');
        // Reset card flip state
        const cardInner = document.querySelector('.card-inner');
        cardInner?.classList.remove('flipped');
        
        // Reset gift box state so it can be clicked again
        const giftBox = document.getElementById('giftBox');
        if (giftBox) {
            giftBox.classList.remove('opened');
        }
        
        // Show hint again
        const hint = document.querySelector('.gift-hint');
        if (hint) {
            hint.style.opacity = '1';
        }
    }
}

// Create sparkles around Christmas trees
function createTreeSparkles() {
    const trees = document.querySelectorAll('.christmas-tree');
    const sparkleSymbols = ['✨', '⭐', '💫', '🌟', '✨'];
    
    trees.forEach((tree, treeIndex) => {
        // Create 4 sparkles, grouped 2-2 in different areas
        const sparklePositions = [
            // First group: top-left area (2 sparkles close together)
            { angle: Math.PI * 0.3, radius: 170, offset: -15 }, // Slightly offset
            { angle: Math.PI * 0.4, radius: 185, offset: 15 },
            // Second group: bottom-right area (2 sparkles close together)
            { angle: Math.PI * 1.2, radius: 175, offset: -20 },
            { angle: Math.PI * 1.35, radius: 190, offset: 20 }
        ];
        
        sparklePositions.forEach((pos, i) => {
            const sparkle = document.createElement('div');
            sparkle.className = 'tree-sparkle';
            
            // Random sparkle symbol
            sparkle.textContent = sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];
            
            // Position with slight random offset within the group
            const randomOffset = pos.offset + (Math.random() * 10 - 5);
            const angle = pos.angle + (randomOffset * Math.PI / 180);
            const radius = pos.radius + Math.random() * 15;
            const offsetX = Math.cos(angle) * radius;
            const offsetY = Math.sin(angle) * radius;
            
            sparkle.style.left = `calc(50% + ${offsetX}px)`;
            sparkle.style.top = `calc(50% + ${offsetY}px)`;
            sparkle.style.transform = 'translate(-50%, -50%)';
            
            // Random animation delay and duration
            const delay = Math.random() * 1.5;
            const duration = 2.5 + Math.random() * 1;
            sparkle.style.animationDelay = delay + 's';
            sparkle.style.animationDuration = duration + 's';
            
            // Random size
            const size = 1 + Math.random() * 0.4;
            sparkle.style.fontSize = size + 'rem';
            
            // Alternate between float and pulse animations
            if (i % 2 === 0) {
                sparkle.classList.add('pulse');
            }
            
            tree.appendChild(sparkle);
        });
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Create snowflakes
    createSnowflakes();
    
    // Create sparkles around trees
    createTreeSparkles();
    
    // Add click event to gift box
    const giftBox = document.getElementById('giftBox');
    if (giftBox) {
        giftBox.addEventListener('click', handleGiftClick);
    }
    
    // Add click event to card to flip it
    const christmasCard = document.getElementById('christmasCard');
    if (christmasCard) {
        christmasCard.addEventListener('click', handleCardClick);
    }
    
    // Hide card when clicking outside
    document.addEventListener('click', (event) => {
        if (christmasCard?.classList.contains('show')) {
            // Check if click is outside the card
            if (!christmasCard.contains(event.target) && !event.target.closest('#giftBox')) {
                hideCard();
            }
        }
    });
});

// Background Music
function initBackgroundMusic() {
    const backgroundMusic = document.getElementById('backgroundMusic');
    if (backgroundMusic) {
        // Try to play music (may be blocked by browser autoplay policy)
        backgroundMusic.volume = 0.5; // Set volume to 50%
        
        // Play music when user interacts with the page
        const playMusic = () => {
            backgroundMusic.play().catch(error => {
                console.log('Autoplay prevented:', error);
            });
        };
        
        // Try to play on page load
        playMusic();
        
        // Play on first user interaction
        document.addEventListener('click', playMusic, { once: true });
        document.addEventListener('touchstart', playMusic, { once: true });
    }
}

// Add sparkle effect to gift box on hover
document.addEventListener('DOMContentLoaded', () => {
    const giftBox = document.getElementById('giftBox');
    
    // Initialize background music
    initBackgroundMusic();
    
    giftBox.addEventListener('mouseenter', () => {
        // Create additional sparkles
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.position = 'absolute';
                sparkle.style.width = '8px';
                sparkle.style.height = '8px';
                sparkle.style.background = '#ffd700';
                sparkle.style.borderRadius = '50%';
                sparkle.style.boxShadow = '0 0 10px #ffd700';
                sparkle.style.left = Math.random() * 100 + '%';
                sparkle.style.top = Math.random() * 100 + '%';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.animation = 'sparkle 1s ease-in-out';
                
                giftBox.appendChild(sparkle);
                
                setTimeout(() => {
                    sparkle.remove();
                }, 1000);
            }, i * 100);
        }
    });
});
