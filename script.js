gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
    }, // we don't have to define a scrollLeft because we're only scrolling vertically.
    getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },
    // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});




// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll. 
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();


function cursooreffect() {
    let page1Content = document.querySelector("#page1-content");
    let cursort = document.querySelector("#cursor");

    page1Content.addEventListener("mousemove", (dets) => {
        // console.log(dets.x);  //tells the x axis postion of mouse
        // cursort.style.left=dets.x+"px";
        // cursort.style.top=dets.y+"px";

        gsap.to("#cursor", {
            x: dets.x,
            y: dets.y
        })

    })
    page1Content.addEventListener("mouseenter", () => {
        gsap.to("#cursor", {
            scale: 1,
            opacity: 1
        })
    })

    page1Content.addEventListener("mouseleave", () => {
        gsap.to("#cursor", {
            scale: 0,
            opacity: 0

        })
    })
}
cursooreffect();

function page2animation() {

    gsap.from("elem p", {
        y: 120,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: {
            trigger: "#textarea",
            scroller: "body",
            Start: "top 47%",
            end: "top 46%",
            markers: true,
            scrub: 2
        }
    })
}
// page2animation();

// var swiper = new swiper(".mySwiper", {
//     slidesPerView: 1,
//     spaceBetween: 30,
//     loop: true,
//     pagination: {
//       el: ".swiper-pagination",
//       clickable: true,
//     },
//     navigation: {
//       nextEl: ".swiper-button-next",
//       prevEl: ".swiper-button-prev",
//     },
//   });

// let loader=document.querySelector("#loader");

// setTimeout(()=>{
//  loader.style.opacity=0;
// //  loader.style.transition=
// },2000)

// setTimeout(function() {
//     console.log("Hello after 2 seconds");
// // }, 2000);

// let t1 = gsap.timeline()

// t1.form("#loader h3", {
//     x: 40,
//     opacity: 0,
//     duration: 1,
//     stagger: 0.1,

// })

// t1.to("#loader h3",{
//     opacity:0,
//     x:-20,
//     duration:1,
//     stagger:-0.1,

// })

let t1 = gsap.timeline();

// Animate h3 from a starting position
t1.from("#loader h3", {
    x: 40,          // Start from x: 40px
    opacity: 0,     // Start from opacity: 0 (invisible)
    duration: 1,    // Animation duration for this part
    stagger: 0.1,   // Stagger the animations of multiple h3 tags, if present
});

// Animate h3 to the final state
t1.to("#loader h3", {
    opacity: 0,    // Fade out to opacity 0
    x: -20,        // Move to x: -20px
    duration: 1,   // Duration for this part
    stagger: -0.1, // Stagger backwards (if multiple h3 elements)
});

t1.to("#loader ", {
    opacity: 0// Fade out to opacity 0

});
t1.to("#loader ", {
    display: "none"    // Fade out to opacity 0

});

// t1.from("page1-content h1 span",{
//     y:100,
//     opacity:0,
//     stagger:0.1
// })