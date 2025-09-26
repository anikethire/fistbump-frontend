// RecycleBuddy Advanced Application
class RecycleBuddy {
    constructor() {
        this.items = [];
        this.favorites = [];
        this.localData = {};
        this.currentCity = 'nashik';
        this.isOffline = !navigator.onLine;
        
        // Initialize the app
        this.init();
    }

    async init() {
        // Show loading screen
        this.showLoadingScreen();
        
        // Load data
        await this.loadData();
        
        // Initialize database
        await this.initDB();
        
        // Load favorites
        await this.loadFavorites();
        
        // Load local data
        await this.loadLocalData();
        
        // Initialize UI
        this.initUI();
        
        // Initialize camera
        this.initCamera();
        
        // Hide loading screen and show main app
        setTimeout(() => {
            this.hideLoadingScreen();
            this.showToast('Welcome to RecycleBuddy!', 'success');
        }, 1500);
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Set up offline detection
        this.setupOfflineDetection();
    }

    showLoadingScreen() {
        document.getElementById('loading-screen').classList.remove('hidden');
        document.getElementById('main-app').classList.add('hidden');
    }

    hideLoadingScreen() {
        document.getElementById('loading-screen').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
    }

    async loadData() {
        try {
            // In a real app, this would be an API call
            this.items = window.recycleData || [];
            console.log(`Loaded ${this.items.length} items`);
        } catch (error) {
            console.error('Error loading data:', error);
            this.showToast('Error loading data', 'error');
        }
    }

    async initDB() {
        try {
            await window.recycleDB.init();
            console.log('Database initialized');
        } catch (error) {
            console.error('Error initializing database:', error);
        }
    }

    async loadFavorites() {
        try {
            this.favorites = await window.recycleDB.getFavorites() || [];
            console.log(`Loaded ${this.favorites.length} favorites`);
        } catch (error) {
            console.error('Error loading favorites:', error);
        }
    }

    async loadLocalData() {
        try {
            this.localData = await window.recycleDB.getLocalData() || {};
            
            // Initialize with default data if empty
            if (Object.keys(this.localData).length === 0) {
                this.localData = {
                    nashik: {
                        name: 'Nashik',
                        pickup: ['Monday: Dry Waste', 'Wednesday: Wet Waste', 'Friday: E-Waste'],
                        centers: ['Green Recycling Center, Gangapur Road', 'Eco Waste Management, College Road']
                    }
                };
                await window.recycleDB.saveLocalData(this.localData);
            }
            
            this.updateCitySelect();
            this.showLocalInfo();
        } catch (error) {
            console.error('Error loading local data:', error);
        }
    }

    initUI() {
        // Populate library
        this.populateLibrary();
        
        // Set up search functionality
        this.setupSearch();
        
        // Set up navigation
        this.setupNavigation();
        
        // Set up examples
        this.setupExamples();
    }

    initCamera() {
        this.video = document.getElementById('camera-video');
        this.canvas = document.getElementById('camera-canvas');
        this.stream = null;
    }

    setupEventListeners() {
        // Search functionality
        document.getElementById('btn-search').addEventListener('click', () => this.handleSearch());
        document.getElementById('search').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleSearch();
        });
        
        // Clear search
        document.getElementById('btn-clear').addEventListener('click', () => this.clearSearch());
        
        // Random item
        document.getElementById('btn-random').addEventListener('click', () => this.showRandomItem());
        
        // Camera
        document.getElementById('btn-camera').addEventListener('click', () => this.openCamera());
        document.getElementById('btn-capture').addEventListener('click', () => this.captureImage());
        document.getElementById('btn-retake').addEventListener('click', () => this.retakePhoto());
        
        // Modal close buttons
        document.querySelectorAll('.modal-close, .modal-cancel').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.closeModal(e.target.closest('.modal'));
            });
        });
        
        // Mobile menu
        document.getElementById('btn-menu').addEventListener('click', () => this.toggleMobileMenu());
        document.querySelector('.mobile-menu-close').addEventListener('click', () => this.toggleMobileMenu());
        
        // Local data
        document.getElementById('city-select').addEventListener('change', (e) => {
            this.currentCity = e.target.value;
            this.showLocalInfo();
        });
        
        document.getElementById('btn-edit-local').addEventListener('click', () => this.editLocalInfo());
        document.getElementById('btn-export-local').addEventListener('click', () => this.exportLocalData());
        
        // Favorites
        document.getElementById('btn-clear-favorites').addEventListener('click', () => this.clearFavorites());
        
        // HR Panel
        document.getElementById('btn-print-cert').addEventListener('click', () => window.print());
        
        // Library shuffle
        document.getElementById('btn-shuffle').addEventListener('click', () => this.shuffleLibrary());
        
        // Search input events
        const searchInput = document.getElementById('search');
        searchInput.addEventListener('input', () => {
            const clearBtn = document.getElementById('btn-clear');
            if (searchInput.value.trim()) {
                clearBtn.classList.remove('hidden');
            } else {
                clearBtn.classList.add('hidden');
            }
        });
    }

    setupOfflineDetection() {
        window.addEventListener('online', () => {
            this.isOffline = false;
            this.showToast('Back online', 'success');
        });
        
        window.addEventListener('offline', () => {
            this.isOffline = true;
            this.showToast('You are offline', 'warning');
        });
    }

    setupSearch() {
        // Real-time search suggestions could be added here
    }

    setupNavigation() {
        // Navigation buttons
        document.querySelectorAll('.nav-btn, .mobile-nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const panel = e.currentTarget.getAttribute('data-panel');
                this.showPanel(panel);
                
                // Close mobile menu if open
                if (document.getElementById('mobile-menu').classList.contains('open')) {
                    this.toggleMobileMenu();
                }
            });
        });
    }

    setupExamples() {
        document.querySelectorAll('.example').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const term = e.target.getAttribute('data-term');
                document.getElementById('search').value = term;
                this.handleSearch();
            });
        });
    }

    async handleSearch() {
        const query = document.getElementById('search').value.trim().toLowerCase();
        
        if (!query) {
            this.showToast('Please enter an item to search', 'warning');
            return;
        }
        
        // Show loading state
        this.showSearchLoading();
        
        // Simulate API delay
        setTimeout(() => {
            const result = this.findItem(query);
            
            if (result) {
                this.displayResult(result);
            } else {
                this.showNoResults(query);
            }
            
            this.hideSearchLoading();
        }, 800);
    }

    findItem(query) {
        // Exact match first
        let item = this.items.find(i => i.name.toLowerCase() === query);
        
        // Partial match
        if (!item) {
            item = this.items.find(i => i.name.toLowerCase().includes(query));
        }
        
        // Alternative names match
        if (!item && query.includes(' ')) {
            const words = query.split(' ');
            item = this.items.find(i => 
                words.some(word => i.name.toLowerCase().includes(word)) ||
                (i.alternativeNames && i.alternativeNames.some(alt => 
                    alt.toLowerCase().includes(query)))
            );
        }
        
        return item;
    }

    displayResult(item) {
        const resultsPane = document.getElementById('results');
        const isFavorite = this.favorites.some(fav => fav.id === item.id);
        
        const resultHTML = `
            <div class="card">
                <div class="card-header">
                    <h3>${item.name}</h3>
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" data-id="${item.id}">
                        ${isFavorite ? '⭐' : '☆'}
                    </button>
                </div>
                
                <div class="row">
                    <span class="badge cat-${item.category}">${this.getCategoryIcon(item.category)} ${item.category.toUpperCase()}</span>
                    <span><strong>Disposal:</strong> ${item.disposal}</span>
                </div>
                
                <p>${item.description}</p>
                
                ${item.upcycling && item.upcycling.length > 0 ? `
                    <div class="upcycle-list">
                        <h4>Upcycling Ideas:</h4>
                        ${item.upcycling.map(idea => `
                            <div class="upcycle-item">
                                <span class="upcycle-icon">💡</span>
                                <div>
                                    <strong>${idea.title}</strong>
                                    <p>${idea.description}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
                
                ${item.notes ? `<p><strong>Note:</strong> ${item.notes}</p>` : ''}
            </div>
        `;
        
        resultsPane.innerHTML = resultHTML;
        resultsPane.classList.remove('hidden');
        
        // Scroll to results
        resultsPane.scrollIntoView({ behavior: 'smooth', block: 'start' });
        
        // Add favorite button event
        const favoriteBtn = resultsPane.querySelector('.favorite-btn');
        favoriteBtn.addEventListener('click', () => this.toggleFavorite(item));
    }

    showNoResults(query) {
        const resultsPane = document.getElementById('results');
        
        resultsPane.innerHTML = `
            <div class="card">
                <h3>No results found for "${query}"</h3>
                <p>Try searching for something else or check the spelling.</p>
                <p>Suggestions:</p>
                <ul>
                    <li>Use simpler terms (e.g., "bottle" instead of "plastic water bottle")</li>
                    <li>Check the examples above</li>
                    <li>Try the random item feature</li>
                </ul>
            </div>
        `;
        
        resultsPane.classList.remove('hidden');
        resultsPane.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    showSearchLoading() {
        const btn = document.getElementById('btn-search');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span class="icon">⏳</span> Searching...';
        btn.disabled = true;
        
        // Store original text to restore later
        btn.setAttribute('data-original', originalText);
    }

    hideSearchLoading() {
        const btn = document.getElementById('btn-search');
        const originalText = btn.getAttribute('data-original');
        btn.innerHTML = originalText;
        btn.disabled = false;
    }

    clearSearch() {
        document.getElementById('search').value = '';
        document.getElementById('btn-clear').classList.add('hidden');
        document.getElementById('results').classList.add('hidden');
    }

    async toggleFavorite(item) {
        try {
            const isCurrentlyFavorite = this.favorites.some(fav => fav.id === item.id);
            
            if (isCurrentlyFavorite) {
                // Remove from favorites
                this.favorites = this.favorites.filter(fav => fav.id !== item.id);
                await window.recycleDB.removeFavorite(item.id);
                this.showToast(`Removed ${item.name} from favorites`, 'info');
            } else {
                // Add to favorites
                this.favorites.push(item);
                await window.recycleDB.addFavorite(item);
                this.showToast(`Added ${item.name} to favorites`, 'success');
            }
            
            // Update UI
            this.updateFavoriteButton(item.id, !isCurrentlyFavorite);
            
            // If favorites panel is open, update it
            if (!document.getElementById('favorites-panel').classList.contains('hidden')) {
                this.showFavorites();
            }
        } catch (error) {
            console.error('Error toggling favorite:', error);
            this.showToast('Error updating favorites', 'error');
        }
    }

    updateFavoriteButton(itemId, isFavorite) {
        const btn = document.querySelector(`.favorite-btn[data-id="${itemId}"]`);
        if (btn) {
            btn.innerHTML = isFavorite ? '⭐' : '☆';
            btn.classList.toggle('active', isFavorite);
        }
    }

    showRandomItem() {
        if (this.items.length === 0) return;
        
        const randomIndex = Math.floor(Math.random() * this.items.length);
        const randomItem = this.items[randomIndex];
        
        document.getElementById('search').value = randomItem.name;
        this.handleSearch();
    }

    populateLibrary() {
        const libraryList = document.getElementById('library-list');
        
        // Shuffle items for variety
        const shuffledItems = [...this.items].sort(() => 0.5 - Math.random());
        
        // Take first 6 items
        const displayItems = shuffledItems.slice(0, 6);
        
        libraryList.innerHTML = displayItems.map(item => `
            <div class="grid-item" data-id="${item.id}">
                <div class="grid-item-header">
                    <h4>${item.name}</h4>
                </div>
                <div class="grid-item-body">
                    <p><strong>Category:</strong> ${item.category}</p>
                    <p><strong>Disposal:</strong> ${item.disposal}</p>
                    <p>${item.description.substring(0, 100)}...</p>
                </div>
            </div>
        `).join('');
        
        // Add click events
        libraryList.querySelectorAll('.grid-item').forEach(item => {
            item.addEventListener('click', () => {
                const itemId = item.getAttribute('data-id');
                const itemData = this.items.find(i => i.id === itemId);
                if (itemData) {
                    document.getElementById('search').value = itemData.name;
                    this.handleSearch();
                }
            });
        });
    }

    shuffleLibrary() {
        this.populateLibrary();
        this.showToast('Library shuffled', 'info');
    }

    showPanel(panelId) {
        // Hide all panels
        document.querySelectorAll('.panel').forEach(panel => {
            panel.classList.add('hidden');
        });
        
        // Hide results
        document.getElementById('results').classList.add('hidden');
        
        // Show selected panel
        const panel = document.getElementById(panelId);
        if (panel) {
            panel.classList.remove('hidden');
            
            // Load panel-specific content
            switch (panelId) {
                case 'favorites-panel':
                    this.showFavorites();
                    break;
                case 'local-panel':
                    this.showLocalInfo();
                    break;
                // HR panel content is static
            }
            
            // Scroll to top of panel
            panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    showFavorites() {
        const favoritesList = document.getElementById('favorites-list');
        const emptyState = document.getElementById('empty-favorites');
        
        if (this.favorites.length === 0) {
            favoritesList.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }
        
        emptyState.classList.add('hidden');
        favoritesList.classList.remove('hidden');
        
        favoritesList.innerHTML = this.favorites.map(item => `
            <div class="grid-item" data-id="${item.id}">
                <div class="grid-item-header">
                    <h4>${item.name}</h4>
                </div>
                <div class="grid-item-body">
                    <p><strong>Category:</strong> ${item.category}</p>
                    <p><strong>Disposal:</strong> ${item.disposal}</p>
                    <p>${item.description.substring(0, 100)}...</p>
                    <button class="btn small remove-favorite" data-id="${item.id}">
                        <span class="icon">🗑️</span> Remove
                    </button>
                </div>
            </div>
        `).join('');
        
        // Add click events for items
        favoritesList.querySelectorAll('.grid-item').forEach(item => {
            item.addEventListener('click', (e) => {
                if (!e.target.classList.contains('remove-favorite')) {
                    const itemId = item.getAttribute('data-id');
                    const itemData = this.items.find(i => i.id === itemId);
                    if (itemData) {
                        document.getElementById('search').value = itemData.name;
                        this.handleSearch();
                        this.showPanel('results');
                    }
                }
            });
        });
        
        // Add click events for remove buttons
        favoritesList.querySelectorAll('.remove-favorite').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const itemId = btn.getAttribute('data-id');
                await this.removeFavoriteById(itemId);
            });
        });
    }

    async removeFavoriteById(itemId) {
        try {
            this.favorites = this.favorites.filter(fav => fav.id !== itemId);
            await window.recycleDB.removeFavorite(itemId);
            this.showFavorites();
            this.showToast('Item removed from favorites', 'info');
        } catch (error) {
            console.error('Error removing favorite:', error);
            this.showToast('Error removing favorite', 'error');
        }
    }

    async clearFavorites() {
        if (this.favorites.length === 0) return;
        
        if (confirm('Are you sure you want to clear all favorites?')) {
            try {
                this.favorites = [];
                await window.recycleDB.clearFavorites();
                this.showFavorites();
                this.showToast('All favorites cleared', 'info');
            } catch (error) {
                console.error('Error clearing favorites:', error);
                this.showToast('Error clearing favorites', 'error');
            }
        }
    }

    updateCitySelect() {
        const select = document.getElementById('city-select');
        select.innerHTML = Object.keys(this.localData).map(city => 
            `<option value="${city}" ${city === this.currentCity ? 'selected' : ''}>${this.localData[city].name}</option>`
        ).join('');
    }

    showLocalInfo() {
        const localContent = document.getElementById('local-content');
        const cityData = this.localData[this.currentCity];
        
        if (!cityData) {
            localContent.innerHTML = '<p>No local information available for this city.</p>';
            return;
        }
        
        localContent.innerHTML = `
            <div class="local-content-item">
                <h4>Pickup Schedule</h4>
                <ul>
                    ${cityData.pickup.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <div class="local-content-item">
                <h4>Recycling Centers</h4>
                <ul>
                    ${cityData.centers.map(center => `<li>${center}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    editLocalInfo() {
        const modal = document.getElementById('edit-local-modal');
        const cityData = this.localData[this.currentCity] || { name: '', pickup: [], centers: [] };
        
        document.getElementById('city-name').value = cityData.name || this.currentCity;
        document.getElementById('pickup-schedule').value = Array.isArray(cityData.pickup) ? cityData.pickup.join('\n') : '';
        document.getElementById('recycling-centers').value = Array.isArray(cityData.centers) ? cityData.centers.join('\n') : '';
        
        this.openModal(modal);
        
        // Handle form submission
        document.getElementById('local-form').onsubmit = (e) => {
            e.preventDefault();
            this.saveLocalInfo();
        };
    }

    async saveLocalInfo() {
        try {
            const cityName = document.getElementById('city-name').value.trim();
            const pickupSchedule = document.getElementById('pickup-schedule').value.split('\n').filter(line => line.trim());
            const recyclingCenters = document.getElementById('recycling-centers').value.split('\n').filter(line => line.trim());
            
            if (!cityName) {
                this.showToast('City name is required', 'warning');
                return;
            }
            
            const cityKey = cityName.toLowerCase().replace(/\s+/g, '_');
            
            this.localData[cityKey] = {
                name: cityName,
                pickup: pickupSchedule,
                centers: recyclingCenters
            };
            
            await window.recycleDB.saveLocalData(this.localData);
            
            this.currentCity = cityKey;
            this.updateCitySelect();
            this.showLocalInfo();
            
            this.closeModal(document.getElementById('edit-local-modal'));
            this.showToast('Local information saved', 'success');
        } catch (error) {
            console.error('Error saving local data:', error);
            this.showToast('Error saving local information', 'error');
        }
    }

    exportLocalData() {
        const dataStr = JSON.stringify(this.localData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'recyclebuddy_local_data.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        this.showToast('Local data exported', 'success');
    }

    toggleMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        menu.classList.toggle('open');
        menu.classList.toggle('hidden');
    }

    openCamera() {
        const modal = document.getElementById('camera-modal');
        this.openModal(modal);
        
        this.startCamera();
    }

    async startCamera() {
        try {
            this.stream = await navigator.mediaDevices.getUserMedia({ 
                video: { facingMode: 'environment' } 
            });
            this.video.srcObject = this.stream;
            
            document.getElementById('btn-capture').classList.remove('hidden');
            document.getElementById('btn-retake').classList.add('hidden');
        } catch (error) {
            console.error('Error accessing camera:', error);
            this.showToast('Cannot access camera', 'error');
            this.closeModal(document.getElementById('camera-modal'));
        }
    }

    captureImage() {
        const context = this.canvas.getContext('2d');
        this.canvas.width = this.video.videoWidth;
        this.canvas.height = this.video.videoHeight;
        context.drawImage(this.video, 0, 0);
        
        // Stop camera stream
        this.stream.getTracks().forEach(track => track.stop());
        
        // Switch to canvas view
        this.video.classList.add('hidden');
        this.canvas.classList.remove('hidden');
        
        // Show retake button
        document.getElementById('btn-capture').classList.add('hidden');
        document.getElementById('btn-retake').classList.remove('hidden');
        
        this.showToast('Image captured! Analyzing...', 'info');
        
        // In a real app, you would send the image to an AI model here
        setTimeout(() => {
            this.showToast('Image analysis not implemented in demo', 'warning');
        }, 2000);
    }

    retakePhoto() {
        // Switch back to video
        this.canvas.classList.add('hidden');
        this.video.classList.remove('hidden');
        
        // Show capture button
        document.getElementById('btn-capture').classList.remove('hidden');
        document.getElementById('btn-retake').classList.add('hidden');
        
        // Restart camera
        this.startCamera();
    }

    openModal(modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    closeModal(modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Stop camera if it's the camera modal
        if (modal.id === 'camera-modal' && this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
        }
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || icons.info}</span>
            <div class="toast-content">
                <p>${message}</p>
            </div>
            <button class="toast-close">✕</button>
        `;
        
        container.appendChild(toast);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }
        }, 5000);
        
        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        });
    }

    getCategoryIcon(category) {
        const icons = {
            recycle: '♻️',
            wet: '💧',
            dry: '📦',
            ewaste: '🔌',
            hazard: '⚠️'
        };
        
        return icons[category] || '📝';
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.recycleBuddy = new RecycleBuddy();
});