AOS.init();

$(".my-slider").owlCarousel({
    autoplay: true,
    loop: true,
    margin: 0,
    nav: true,
    navtext:["<i class='bi bi-caret-left-fill'></i>","<i class='bi bi-caret-right-fill'></i>"],
    responsive: {
        320: { items: 1, dots:false },
        574: { items: 1 },
        768: { items: 1, dots: false },
        992: { items: 2 }
    }
});

// $(".pqr").owlCarousel({
//     autoplay: true,
//     loop: true,
//     margin: 50,
//     nav: true,
//     responsive: {
//         320: { items: 2 },
//         574: { items: 1 },
//         768: { items: 1, dots: false },
//         992: { items: 2 }
//     }
// });