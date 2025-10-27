document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.gallery-track');
    const items = document.querySelectorAll('.gallery-item');
    const prevBtn = document.querySelector('.arrow.prev');
    const nextBtn = document.querySelector('.arrow.next');
    const pager = document.querySelector('.pager');
    const currentPageSpan = document.querySelector('.current-page');
    const totalPagesSpan = document.querySelector('.total-pages');
    
    const totalItems = items.length;
    let currentIndex = 0;
    let itemsPerView;
    
    function getTotalPages() {
        return Math.ceil(totalItems / itemsPerView);
    }
    
    function getMaxIndex() {
        const totalPages = getTotalPages();
        const lastPageItems = totalItems % itemsPerView || itemsPerView;
        return (totalPages - 1) * itemsPerView;
    }
    
    function updateItemsPerView() {
        if (window.innerWidth <= 768) {
            itemsPerView = 1; // На смартфонах - 1 изображение
        } else if (window.innerWidth <= 1024) {
            itemsPerView = 2; // На планшетах - 2 изображения
        } else {
            itemsPerView = 3; // На десктопах - 3 изображения
        }
        
        const maxIndex = getMaxIndex();
        if (currentIndex > maxIndex) {
            currentIndex = maxIndex;
        }
        
        updatePager();
        updatePosition();
        updatePagerActive();
        updatePageInfo();
    }
    
    function createPager() {
        pager.innerHTML = '';
        const totalPages = getTotalPages();
        
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('div');
            dot.classList.add('pager-dot');
            if (i === Math.floor(currentIndex / itemsPerView)) {
                dot.classList.add('active');
            }
            
            dot.addEventListener('click', () => {
                goToPage(i);
            });
            
            pager.appendChild(dot);
        }
    }
    
    function updatePager() {
        createPager();
        const totalPages = getTotalPages();
        totalPagesSpan.textContent = totalPages;
    }
    
    function goToPage(pageIndex) {
        const totalPages = getTotalPages();
        if (pageIndex >= 0 && pageIndex < totalPages) {
            currentIndex = pageIndex * itemsPerView;
            updatePosition();
            updatePagerActive();
            updatePageInfo();
        }
    }
    
    function updatePagerActive() {
        const dots = document.querySelectorAll('.pager-dot');
        const currentPage = Math.floor(currentIndex / itemsPerView);
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPage);
        });
    }
    
    function updatePageInfo() {
        const currentPage = Math.floor(currentIndex / itemsPerView) + 1;
        currentPageSpan.textContent = currentPage;
    }
    
    function updatePosition() {
        const itemWidth = 100 / itemsPerView;
        const translateX = -currentIndex * itemWidth;
        track.style.transform = `translateX(${translateX}%)`;
    }
    
    function nextSlide() {
        const maxIndex = getMaxIndex();
        if (currentIndex < maxIndex) {
            currentIndex += itemsPerView;
            if (currentIndex > maxIndex) {
                currentIndex = maxIndex;
            }
        } else {
            currentIndex = 0; // Возврат к началу
        }
        updatePosition();
        updatePagerActive();
        updatePageInfo();
    }

    function prevSlide() {
        const maxIndex = getMaxIndex();
        if (currentIndex > 0) {
            currentIndex -= itemsPerView;
            if (currentIndex < 0) {
                currentIndex = 0;
            }
        } else {

            currentIndex = maxIndex;
        }
        updatePosition();
        updatePagerActive();
        updatePageInfo();
    }
    

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    window.addEventListener('resize', updateItemsPerView);

    updateItemsPerView();
});
