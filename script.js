gsap.registerPlugin(ScrollTrigger);


const locoScroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
});
locoScroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
        return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
    },

    pinType: document.querySelector("#main").style.transform ? "transform" : "fixed"
});





ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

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

let t1 = gsap.timeline();

t1.from("#loader h3", {
    x: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
});

t1.to("#loader h3", {
    opacity: 0,
    x: -20,
    duration: 1,
    stagger: -0.1,
});

t1.to("#loader ", {
    opacity: 0

});
t1.to("#loader ", {
    display: "none"

});

