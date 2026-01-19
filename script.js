function section1Animation() {
    var tl = gsap.timeline();

    tl.from("nav h2, nav h4, nav button", {
        y: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15
    });

    tl.from(".center_part1 h1", {
        x: -200,
        opacity: 0,
        duration: 0.4,
    }, "-=0.3");

    tl.from(".center_part1 p", {
        x: -100,
        opacity: 0,
        duration: 0.4,
    });

    tl.from(".center_part1 button", {
        opacity: 0,
        duration: 0.5,
    }, "-=0.15");

    tl.from(".center_part2 img", {
        opacity: 0,
        x: 300,
        duration: 0.5,
    }, "-=1");

    // here -=1 means delay in minus of 1 one second, this works in timeline only, 
    // If we wanna make it out of timeline then we'll use delay property and give it the value in minus.

    tl.from(".section1bottom img", {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.4,
        scrollTrigger: {
            trigger: ".section1bottom",
            start: "top 70%",
            end: "bottom 50%",
            scrub: 2,
        }
    });
};

function section2Animation() {
    
    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".section2",
            scroller: "body",
            start: "top 80%",
            end: "bottom 0%",
            scrub: 1.5,
        },
    });
    
    tl2.from(".services", {
        y: 30,
        opacity: 0,
        duration: 0.5,
    })
        
    tl2.from(".elem.line1.left", {
        x: -300,
        opacity: 0,
        duration: 1,
    }, "line1_left_right")
    
    tl2.from(".elem.line1.right", {
        x: 300,
        opacity: 0,
        duration: 1,
    }, "line1_left_right")
    
    tl2.from(".elem.line2.left", {
        x: -300,
        opacity: 0,
        duration: 1,
    }, "line2_left_right")
    
    tl2.from(".elem.line2.right", {
        x: 300,
        opacity: 0,
        duration: 1,
    }, "line2_left_right")
    
    tl2.from(".elem.line3.left", {
        x: -300,
        opacity: 0,
        duration: 1,
    }, "line3_left_right")
    
    tl2.from(".elem.line3.right", {
        x: 300,
        opacity: 0,
        duration: 1,
    }, "line3_left_right")
}


section1Animation();

section2Animation();