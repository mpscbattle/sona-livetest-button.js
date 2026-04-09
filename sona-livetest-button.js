document.addEventListener('DOMContentLoaded', function() {
    const allBoxes = document.querySelectorAll('.test-box');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    let visibleCount = 10; // Shuruat mein 10 boxes dikhenge

    function showInitialBoxes() {
        allBoxes.forEach((box, index) => {
            if (index < visibleCount) {
                box.style.display = 'block';
            }
        });

        // Agar total tests 10 se kam hain to button hide kar do
        if (allBoxes.length <= visibleCount) {
            loadMoreBtn.style.display = 'none';
        }
    }

    function loadMoreBoxes() {
        let newVisibleCount = visibleCount + 10;
        allBoxes.forEach((box, index) => {
            if (index < newVisibleCount) {
                box.style.display = 'block';
            }
        });
        visibleCount = newVisibleCount;

        if (visibleCount >= allBoxes.length) {
            loadMoreBtn.style.display = 'none';
        }
    }

    showInitialBoxes();
    loadMoreBtn.addEventListener('click', loadMoreBoxes);
});
