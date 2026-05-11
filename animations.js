gsap.timeline({
    scrollTrigger: {
        trigger: ".board",
        start: "center center",
        end: "bottom top",
        scrub: true,
        pin: true,
    }
})
.from(".board", { y: innerHeight * 1.5 })
.from(".cpu", { y: innerHeight * 1.5 })
.from(".gpu", { y: innerHeight * 1.5 });