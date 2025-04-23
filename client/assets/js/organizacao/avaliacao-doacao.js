document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.rating i');
    let selectedRating = 0;

    const fillStars = (index) => {
        stars.forEach((star, i) => {
            if (i <= index) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    };

    stars.forEach((star, index) => {
        star.addEventListener('mouseover', () => {
            fillStars(index);
        });

        star.addEventListener('click', () => {
            selectedRating = index + 1;
            fillStars(index);
        });

        star.addEventListener('mouseout', () => {
            fillStars(selectedRating - 1);
        });
    });
});
