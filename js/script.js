$('.owl-carousel').owlCarousel({
    loop: true,
    margin: 35,
    center: true,
    autoplay: true,
    autoplayTimeout: 1500,
    // stagePadding: 50,
    nav: false,
    dots: false,
    responsiveClass: true,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 3
        },
        1000: {
            items: 4
        }
    }
})


 new WOW().init();
        