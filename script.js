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
    
    // Определяем количество видимых изображений в зависимости от ширины экрана
    function updateItemsPerView() {
        if (window.innerWidth <= 768) {
            itemsPerView = 1; // На смартфонах - 1 изображение
        } else if (window.innerWidth <= 1024) {
            itemsPerView = 2; // На планшетах - 2 изображения
        } else {
            itemsPerView = 3; // На десктопах - 3 изображения
        }
        
        const totalPages = Math.ceil(totalItems / itemsPerView);
        totalPagesSpan.textContent = totalPages;
        updatePager();
        updatePosition();
    }
    
    // Создаем пейджер
    function createPager() {
        pager.innerHTML = '';
        const totalPages = Math.ceil(totalItems / itemsPerView);
        
        for (let i = 0; i < totalPages; i++) {
            const dot = document.createElement('div');
            dot.classList.add('pager-dot');
            if (i === 0) dot.classList.add('active');
            
            dot.addEventListener('click', () => {
                goToPage(i);
            });
            
            pager.appendChild(dot);
        }
    }
    
    // Обновляем пейджер
    function updatePager() {
        createPager();
    }
    
    // Переход к определенной странице
    function goToPage(pageIndex) {
        currentIndex = pageIndex * itemsPerView;
        updatePosition();
        updatePagerActive();
        updatePageInfo();
    }
    
    // Обновляем активную точку пейджера
    function updatePagerActive() {
        const dots = document.querySelectorAll('.pager-dot');
        const currentPage = Math.floor(currentIndex / itemsPerView);
        
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentPage);
        });
    }
    
    // Обновляем информацию о текущей странице
    function updatePageInfo() {
        const currentPage = Math.floor(currentIndex / itemsPerView) + 1;
        currentPageSpan.textContent = currentPage;
    }
    
    // Обновляем позицию слайдера
    function updatePosition() {
        const itemWidth = 100 / itemsPerView;
        const translateX = -currentIndex * itemWidth;
        track.style.transform = `translateX(${translateX}%)`;
    }
    
    // Переход к следующему слайду
    function nextSlide() {
        if (currentIndex < totalItems - itemsPerView) {
            currentIndex += itemsPerView;
        } else {
            currentIndex = 0; // Возврат к началу
        }
        updatePosition();
        updatePagerActive();
        updatePageInfo();
    }
    
    // Переход к предыдущему слайду
    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex -= itemsPerView;
        } else {
            currentIndex = totalItems - itemsPerView; // Переход к концу
        }
        updatePosition();
        updatePagerActive();
        updatePageInfo();
    }
    
    // Обработчики событий
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Обработчик изменения размера окна
    window.addEventListener('resize', updateItemsPerView);
    
    // Инициализация
    updateItemsPerView();
});