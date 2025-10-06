! function() {
    var h, c, i = {
            6542: function(R, Z, e) {
                "use strict";
                var t = e(6168),
                    i = e.n(t),
                    t = e(5116),
                    s = e.n(t);
                const r = new class {
                    constructor() {
                        switch (this.parser = new(s()), this.device = this.parser.getDevice(), this.type = null, this.device.type) {
                            case "mobile":
                                this.type = "phone";
                                break;
                            case "tablet":
                                this.type = "tablet";
                                break;
                            default:
                                this.type = "desktop"
                        }
                        this.supported = {
                            desktop: [{
                                browser: "chrome",
                                minversion: 70
                            }, {
                                browser: "firefox",
                                minversion: 60
                            }, {
                                browser: "safari",
                                minversion: 11
                            }, {
                                browser: "edge",
                                minversion: 16
                            }, {
                                browser: "opera",
                                minversion: 58
                            }]
                        }, this.isMobile = this.checkMobile(), this.isPhone = this.checkPhone(), this.isTablet = this.checkTablet(), this.isDesktop = !this.isPhone && !this.isTablet, this.isEdge = this.checkEdge(), this.isFirefox = this.checkFirefox(), this.isIE = this.checkIE(), this.isSafari = this.checkSafari(), void 0 === window.getComputedStyle(document.body).mixBlendMode && (this.isMixBlendModeUnsupported = !0, document.documentElement.className += " mix-blend-mode-unsupported")
                    }
                    compareVersions(e, t) {
                        return "string" == typeof e || e instanceof String ? i()(e, t) <= 0 : e <= parseInt(t, 10)
                    }
                    isSupported() {
                        let e = !1;
                        return !!this.checkAppBrowser() || !!this.isMobile || (this.supported[this.type].every(s => !(e = Object.keys(s).every(e => {
                            var t = s[e];
                            switch (e) {
                                case "os":
                                    return t === this.parser.getOS().name.toLowerCase();
                                case "minos":
                                    return this.compareVersions(t, this.parser.getOS().version);
                                case "browser":
                                    return t === this.parser.getBrowser().name.toLowerCase();
                                case "minversion":
                                    return this.compareVersions(t, this.parser.getBrowser().version);
                                case "versions":
                                    var i = isNaN(parseInt(this.parser.getBrowser().version, 10)) ? this.parser.getBrowser().version.toLocaleLowerCase() : parseInt(this.parser.getBrowser().version, 10);
                                    return 0 <= t.indexOf(i);
                                default:
                                    return !1
                            }
                        }))), e)
                    }
                    isWebGLAvailable() {
                        try {
                            var e = document.createElement("canvas");
                            return !!window.WebGLRenderingContext && (e.getContext("webgl") || e.getContext("experimental-webgl"))
                        } catch (e) {
                            return !1
                        }
                    }
                    checkAppBrowser() {
                        var e = navigator.userAgent || navigator.vendor || window.opera;
                        return -1 < e.indexOf("FBAN") || -1 < e.indexOf("FBAV") || -1 < e.indexOf("Twitter")
                    }
                    checkEdge() {
                        var e = this.parser.getBrowser().name,
                            t = !this.isMobile;
                        return "Edge" === e && t
                    }
                    checkFirefox() {
                        var e = this.parser.getBrowser().name,
                            t = !this.isMobile;
                        return "Firefox" === e && t
                    }
                    checkIE() {
                        var e = this.parser.getBrowser().name,
                            t = navigator.userAgent || navigator.vendor || window.opera,
                            e = "IE" === e,
                            i = !this.isMobile,
                            t = -1 === t.indexOf("Maxthon");
                        return e && i && t
                    }
                    checkSafari() {
                        var e = -1 < this.parser.getBrowser().name.indexOf("Safari"),
                            t = !this.isMobile;
                        return e && t
                    }
                    checkMobile() {
                        return this.checkPhone() || this.checkTablet()
                    }
                    checkPhone() {
                        return "phone" === this.type
                    }
                    checkTablet() {
                        return "tablet" === this.type
                    }
                    check({
                        onErrorBrowser: e,
                        onErrorWebGL: t,
                        onSuccess: i
                    }) {
                        (this.isWebGLAvailable() ? this.isSupported() ? i : e : t)()
                    }
                };
                var a = e(7706),
                    t = e(1590),
                    t = e.n(t),
                    n = e(6270),
                    l = e.n(n);
                class o extends t() {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super(), this.selector = e, this.selectorChildren = { ...t
                        }, this.create(), this.addEventListeners()
                    }
                    create() {
                        this.selector instanceof window.HTMLElement ? this.element = this.selector : this.element = document.querySelector(this.selector), this.elements = {}, l()(this.selectorChildren, (e, t) => {
                            e instanceof window.HTMLElement || e instanceof window.NodeList || Array.isArray(e) ? this.elements[t] = e : (this.elements[t] = document.querySelectorAll(e), 0 === this.elements[t].length ? this.elements[t] = null : 1 === this.elements[t].length && (this.elements[t] = document.querySelector(e)))
                        })
                    }
                    addEventListeners() {}
                    removeEventListeners() {}
                }
                var n = e(246),
                    t = (a.p8.registerPlugin(n.t), {
                        ease1: n.t.create("ease1", "0.45,0.01,0.07,1"),
                        ease2: n.t.create("ease2", "M0,0 C0.496,0.174 0.396,1 1,1"),
                        ease3: n.t.create("ease3", "0.19,1,0.22,1"),
                        ease4: n.t.create("ease4", "0.25,0.46,0.45,0.94"),
                        ease5: n.t.create("ease5", "0.39,0.575,0.565,1"),
                        ease6: n.t.create("ease6", ".165,.84,.44,1")
                    }),
                    h = t;
                class c extends o {
                    constructor(e) {
                        super({
                            element: ".header__inner",
                            elements: {
                                trigger: "#nav-trigger",
                                close: "#close-nav",
                                overlay: ".header__inner__overlay",
                                navigationWrapper: ".header__inner__wrap",
                                lineBottom: ".header__info__line",
                                lineTop: ".header__inner__wrap__line",
                                itemMenu: ".menu-ul .menu-a__title",
                                lang: ".header__nav__languages",
                                infoBoxes: ".header__info__box",
                                infoTitle: ".header__info__left-col__title-inner",
                                submenus: ".submenu-list",
                                header: ".header",
                                back: "#back"
                            }
                        }), this.menu_tl = a.ZP.timeline({
                            paused: !0,
                            reversed: !1,
                            onReverseComplete: this.clearProps
                        }), this.addLinkListeners(), this.navigationOpen()
                    }
                    onChange() {}
                    addLinkListeners() {
                        this.elements.trigger.onclick = () => {
                            this.element.classList.toggle("loc"), this.menu_tl.play(), this.menu_tl.timeScale(1)
                        }, this.elements.close.onclick = () => {
                            l()(this.elements.submenus, e => {
                                e.classList.remove("is-active")
                            }), this.elements.back.classList.contains("is-active") && this.elements.back.classList.remove("is-active"), this.menu_tl.timeScale(1), this.menu_tl.reverse()
                        }
                    }
                    navigationOpen() {
                        this.menu_tl.set(this.elements.navigationWrapper, {
                            visibility: "visible",
                            alpha: 1
                        }, "0"), this.menu_tl.to(this.elements.overlay, {
                            duration: 1,
                            scaleY: 1,
                            transformOrigin: "top left",
                            ease: h.ease1
                        }, "0"), this.menu_tl.to(this.elements.lineTop, {
                            scaleX: 1,
                            duration: .8,
                            transformOrigin: "center center",
                            ease: h.ease1
                        }, "0.1"), this.menu_tl.to(this.elements.close, {
                            duration: .5,
                            autoAlpha: 1
                        }, "0.2"), this.menu_tl.to(this.elements.itemMenu, {
                            stagger: {
                                each: .08
                            },
                            duration: 1,
                            y: 0,
                            ease: h.ease1
                        }, "0.2"), this.menu_tl.to(this.elements.lineBottom, {
                            scaleX: 1,
                            duration: .8,
                            transformOrigin: "center center",
                            ease: h.ease1
                        }, "0.3"), this.menu_tl.to(this.elements.lang, {
                            duration: 1,
                            autoAlpha: 1,
                            ease: h.ease2
                        }, "0.4"), this.menu_tl.to(this.elements.infoTitle, {
                            duration: 1,
                            y: 0,
                            ease: h.ease1
                        }, "0.415"), this.menu_tl.to(this.elements.infoBoxes, {
                            stagger: {
                                each: .08
                            },
                            duration: 1,
                            autoAlpha: 1,
                            x: 0,
                            ease: h.ease1
                        }, "0.425")
                    }
                    clearProps() {
                        a.ZP.set([".header__inner__wrap", ".header__inner__overlay", ".header__inner__close", ".header__inner__wrap__line", ".header__info__line", ".header__nav__languages", ".menu-a__title"], {
                            clearProps: "all"
                        }), document.querySelector(".header__inner").classList.remove("loc"), document.querySelector(".header").classList.remove("is-active"), document.querySelector(".submenu-list").classList.remove("is-active")
                    }
                    onResize() {}
                }
                class d extends o {
                    constructor(e) {
                        super({
                            element: "#header",
                            elements: {
                                trigger: ".menu-item-has-children",
                                submenus: ".submenu-list",
                                nav: ".header__nav",
                                back: "#back"
                            }
                        }), this.wW = window.innerWidth, this.addLinkListeners(), this.addEventListeners()
                    }
                    onChange() {}
                    addLinkListeners() {
                        l()(this.elements.trigger, t => {
                            t.onclick = e => {
                                1180 < this.wW ? (e.stopPropagation(), this.subMenu = t.querySelector(".submenu-list")) : (this.element.classList.add("is-active"), this.subMenu = t.querySelector(".submenu-list"), this.elements.back.addEventListener("click", () => {
                                    this.elements.back.classList.remove("is-active"), this.subMenu.classList.remove("is-active"), this.element.classList.remove("is-active"), l()(this.elements.trigger, e => {
                                        e.classList.remove("is-active")
                                    }), l()(this.elements.submenus, e => {
                                        e.classList.remove("is-active")
                                    })
                                })), this.linksAddRemove(t)
                            }
                        }), document.querySelector("body").addEventListener("click", () => {
                            1180 < this.wW && (l()(this.elements.submenus, e => {
                                e.classList.remove("is-active")
                            }), l()(this.elements.trigger, e => {
                                e.classList.remove("is-active")
                            }), this.element.classList.remove("is-active"))
                        })
                    }
                    linksAddRemove(e) {
                        e.classList.contains("is-active") ? (e.classList.remove("is-active"), this.subMenu.classList.remove("is-active"), this.element.classList.remove("is-active"), this.elements.back.classList.remove("is-active")) : (l()(this.elements.trigger, e => {
                            e.classList.remove("is-active"), this.elements.back.classList.add("is-active")
                        }), e.classList.add("is-active"), l()(this.elements.submenus, e => {
                            e.classList.remove("is-active")
                        }), this.element.classList.add("is-active"), this.subMenu.classList.add("is-active"))
                    }
                    onResizeMenu() {
                        this.wW = window.innerWidth, this.addLinkListeners(), this.wW < 1180 && "desktop" == device && this.element.classList.contains("is-active") && (this.elements.back.classList.remove("is-active"), this.element.classList.remove("is-active"), l()(this.elements.submenus, e => {
                            e.classList.remove("is-active")
                        }), l()(this.elements.trigger, e => {
                            e.classList.remove("is-active")
                        }))
                    }
                    addEventListeners() {
                        window.addEventListener("resize", this.onResizeMenu.bind(this))
                    }
                    navigationOpen() {}
                }
                var m = class {
                        constructor() {}
                        onPreloadComplete() {
                            var e;
                            this.form_handler = document.querySelectorAll(".form-enquire-handler"), this.form_handler && (e = document.querySelectorAll(".modal__form"), l()(e, e => {
                                a.ZP.set(e, {
                                    y: "100%"
                                })
                            }), l()(this.form_handler, e => {
                                this.modal_close = document.getElementById("modal-close"), this.modal_close_svg = document.getElementById("modal-close-svg"), this.modal_close_bg = document.getElementById("modal-close-bg"), e.addEventListener("click", () => {
                                    a.ZP.fromTo(document.getElementById(e.getAttribute("data-form-id")), {
                                        y: "100%"
                                    }, {
                                        duration: 1,
                                        y: "0",
                                        ease: h.ease1
                                    }), a.ZP.set(this.modal_close, {
                                        autoAlpha: 1
                                    }), a.ZP.fromTo(this.modal_close_svg, {
                                        autoAlpha: 0
                                    }, {
                                        duration: 1,
                                        autoAlpha: 1,
                                        ease: h.ease1,
                                        delay: 1
                                    }), a.ZP.fromTo(this.modal_close_bg, {
                                        scaleY: 0
                                    }, {
                                        duration: 1,
                                        scaleY: 1,
                                        ease: h.ease1,
                                        transformOrigin: "top",
                                        delay: 1.1
                                    })
                                }), this.modal_close.addEventListener("click", () => {
                                    a.ZP.to(this.modal_close_svg, {
                                        autoAlpha: 0,
                                        duration: .7,
                                        ease: h.ease1
                                    }), a.ZP.to(this.modal_close_bg, {
                                        scaleY: 0,
                                        duration: .7,
                                        ease: h.ease1,
                                        transformOrigin: "top"
                                    }), a.ZP.to(this.modal_close, {
                                        duration: 0,
                                        autoAlpha: 0,
                                        ease: h.ease1,
                                        delay: .7
                                    }), a.ZP.to(document.getElementById(e.getAttribute("data-form-id")), {
                                        duration: 1.2,
                                        ease: h.ease1,
                                        y: "100%",
                                        delay: .7
                                    })
                                })
                            }))
                        }
                    },
                    B = e(9322),
                    u = e(592);

                function D() {
                    var e = r.isDesktop ? 1 : 1.7,
                        t = new B.ZP({
                            el: document.querySelector(".smooth-scroll"),
                            smooth: !0,
                            reloadOnContextChange: !0,
                            direction: "vertical",
                            gestureDirection: "vertical",
                            multiplier: e,
                            smoothMobile: 0,
                            smartphone: {
                                smooth: 1
                            },
                            tablet: {
                                smooth: 1
                            }
                        });
                    return a.ZP.registerPlugin(u.Z), t.on("scroll", u.Z.update), t.on("scroll", e => {
                        50 < e.scroll.y ? document.querySelector("body").classList.add("scrolled") : document.querySelector("body").classList.remove("scrolled")
                    }), u.Z.scrollerProxy(".smooth-scroll", {
                        scrollTop(e) {
                            return arguments.length ? t.scrollTo(e, 0, 0) : t.scroll.instance.scroll.y
                        },
                        getBoundingClientRect() {
                            return {
                                top: 0,
                                left: 0,
                                width: window.innerWidth,
                                height: window.innerHeight
                            }
                        },
                        pinType: document.querySelector(".smooth-scroll").style.transform ? "transform" : "fixed"
                    }), u.Z.addEventListener("refresh", () => t.update()), u.Z.refresh(), t
                }
                var n = e(9585),
                    p = e.n(n);

                function H() {
                    return new(p())({
                        threshold: 200
                    })
                }

                function z() {
                    var t = [];
                    return new(p())({
                        elements_selector: ".lazy-h",
                        callback_enter: function(e) {
                            e = new(p())({
                                container: e
                            });
                            t.push(e)
                        },
                        unobserve_entered: !0
                    })
                }
                var g = e(3513),
                    t = e(7976),
                    w = e.n(t);

                function b(e, t) {
                    return e instanceof window.HTMLElement ? [t(e)] : w()(e, t)
                }
                const v = (e, t = 0) => {
                    e = e.getBoundingClientRect();
                    return {
                        bottom: e.bottom,
                        height: e.height,
                        left: e.left,
                        right: e.right,
                        top: e.top + t,
                        width: e.width
                    }
                };
                class f extends o {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        }), this.animateIn()
                    }
                    createObserver() {}
                    animateIn() {}
                    animateOut() {}
                    onResize() {}
                }
                class U extends f {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        })
                    }
                    animateIn() {
                        this.timelineIn = g.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.element,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none"
                            }
                        });
                        let e = this.element.getAttribute("data-delay"),
                            t = this.element.getAttribute("data-speed");
                        null == e && (e = 0), null == t && (t = 1.2), this.elementTitle = this.element.querySelector(".anim-title"), this.timelineIn = g.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.element,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none"
                            }
                        }), this.timelineIn.to(this.elementTitle, {
                            duration: t,
                            autoAlpha: 1,
                            y: 0,
                            force3D: !0,
                            ease: h.ease1,
                            overwrite: "auto"
                        }, e)
                    }
                    animateOut() {}
                }
                class N extends f {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        })
                    }
                    animateIn() {
                        a.ZP.config({
                            nullTargetWarn: !1
                        }), this.timelineIn = a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.element,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none",
                                onEnter: () => this.element.classList.add("revealed")
                            }
                        });
                        let e = this.element.getAttribute("data-delay"),
                            t = this.element.getAttribute("data-delay2");
                        null == e && (e = 0), null == t && (t = 0), this.holder = this.element.querySelector(".ani-holder"), this.holderRev = this.element.querySelector(".ani-holder__rev "), this.image = this.element.querySelector(".ani-holder__img "), this.timelineIn.to(this.holder, {
                            duration: 1.8,
                            y: "0",
                            force3D: !0,
                            transformOrigin: "center center",
                            ease: h.ease1
                        }, e), this.timelineIn.to(this.holderRev, {
                            duration: 1.8,
                            y: "0",
                            force3D: !0,
                            transformOrigin: "center center",
                            ease: h.ease1
                        }, t), this.timelineIn.to(this.image, {
                            duration: 1.8,
                            scale: 1,
                            ease: h.ease1
                        }, t)
                    }
                    animateOut() {}
                }

                function y({
                    element: e,
                    expression: t = " ",
                    append: i = !0
                }) {
                    t = function(e, o) {
                        e = e.split("<br>");
                        let r = [];
                        return l()(e, (e, t) => {
                            0 < t && r.push("<br>"), r = r.concat(e.split(o));
                            let i = !1,
                                s = "";
                            const n = [];
                            l()(r, e => {
                                i || !e.includes("<a") && !e.includes("<strong") || (s = "", i = !0), i && (s += " " + e), i && (e.includes("/a>") || e.includes("/strong>")) && (n.push(s), s = ""), i || "" !== s || n.push(e), i && (e.includes("/a>") || e.includes("/strong>")) && (i = !1)
                            }), r = n
                        }), r
                    }(e.innerHTML.toString().trim(), t);
                    let s = "";
                    l()(t, e => {
                        var t; - 1 < e.indexOf("<br>") ? (t = e.split("<br>"), l()(t, (e, t) => {
                            s += 0 < t ? "<br>" + _(e) : _(e)
                        })) : s += _(e)
                    }), e.innerHTML = s;
                    t = e.querySelectorAll("span");
                    return i && l()(t, e => {
                        var t = 1 === e.textContent.length,
                            i = "" !== e.innerHTML.trim(),
                            s = "&" !== e.textContent,
                            n = "-" !== e.textContent;
                        t && i && s && n && (e.innerHTML = e.textContent + "&nbsp;")
                    }), t
                }

                function _(e) {
                    return "" === e ? e : " " === e ? "&nbsp;" : "<br>" === (e = e.trim()) ? "<br>" : `<span>${e}</span>` + (1 < e.length ? " " : "")
                }
                class V extends f {
                    constructor({
                        element: e
                    }) {
                        const t = [];
                        var i = e.querySelectorAll("h1, h2, h3, p");
                        0 !== i.length ? l()(i, e => {
                            y({
                                element: e
                            }), y({
                                element: e
                            }), t.push(...e.querySelectorAll("span span"))
                        }) : (y({
                            element: e
                        }), y({
                            element: e
                        }), t.push(...e.querySelectorAll("span span"))), super({
                            element: e,
                            elements: {
                                lines: t
                            }
                        })
                    }
                    animateIn() {
                        let e = this.element.getAttribute("data-delay"),
                            t = this.element.getAttribute("data-speed"),
                            i = this.element.getAttribute("data-each");
                        null == e && (e = 0), null == t && (t = 1.3), null == i && (i = .015), this.timelineIn = a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.elements.lines,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none"
                            }
                        }), this.timelineIn.set(this.element, {
                            alpha: 1
                        }, 0), this.timelineIn.to(this.elements.lines, {
                            duration: t,
                            y: "0%",
                            force3D: !0,
                            stagger: {
                                each: i
                            },
                            ease: h.ease1
                        }, e)
                    }
                    animateOut() {}
                }
                class j extends f {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        })
                    }
                    animateIn() {
                        this.timelineIn = a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.element,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none"
                            }
                        });
                        let e = this.element.getAttribute("data-delay"),
                            t = this.element.getAttribute("data-speed");
                        null == e && (e = .2), null == t && (t = 1.6), this.timelineIn.to(this.element, {
                            duration: t,
                            autoAlpha: 1,
                            x: 0,
                            y: 0,
                            ease: h.ease1,
                            overwrite: "auto",
                            skewX: 0,
                            force3D: !0
                        }, e)
                    }
                    animateOut() {}
                }
                class F extends f {
                    constructor({
                        element: e
                    }) {
                        const t = [],
                            i = [];
                        let s = [];
                        var n = e.querySelectorAll("h1, h2, h3, p");
                        if (0 !== n.length) l()(n, e => {
                            y({
                                element: e
                            }), y({
                                element: e
                            }), t.push(...e.querySelectorAll("span span"))
                        });
                        else {
                            n = y({
                                append: !1,
                                element: e,
                                expression: ""
                            }), n = l()(n, e => {
                                y({
                                    append: !1,
                                    element: e,
                                    expression: ""
                                })
                            });
                            t.push(...n);
                            const s = l()(t, e => {
                                i.push(...e.querySelectorAll("span"))
                            })
                        }
                        super({
                            element: e,
                            elements: {
                                lines: t,
                                chars: i
                            }
                        })
                    }
                    animateIn() {
                        let e = this.element.getAttribute("data-delay"),
                            t = this.element.getAttribute("data-speed");
                        null == e && (e = 0), null == t && (t = 2), this.timelineIn = g.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.elements.chars,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none"
                            }
                        }), this.timelineIn.set(this.element, {
                            alpha: 1
                        }, 0), this.timelineIn.to(this.elements.chars, {
                            duration: t,
                            x: "0",
                            ease: h.ease3,
                            force3D: !0
                        }, e)
                    }
                    animateOut() {}
                }
                class X extends f {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        })
                    }
                    animateIn() {
                        this.timelineIn = g.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.element,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none"
                            }
                        });
                        let e = this.element.getAttribute("data-delay"),
                            t = this.element.getAttribute("data-duration");
                        null == e && (e = 0), null == t && (t = 1.8), this.timelineIn.to(this.element, {
                            duration: t,
                            alpha: 1,
                            scale: 1,
                            transformOrigin: "center center",
                            ease: h.ease1,
                            overwrite: "auto"
                        }, e)
                    }
                    animateOut() {}
                }
                class $ extends f {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        })
                    }
                    animateIn() {
                        a.ZP.config({
                            nullTargetWarn: !1
                        }), this.timelineIn = a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.element,
                                start: "top bottom",
                                end: "bottom top",
                                scroller: ".smooth-scroll",
                                toggleActions: "play play none none",
                                onEnter: () => this.element.classList.add("revealed")
                            }
                        });
                        let e = this.element.getAttribute("data-delay");
                        this.element.getAttribute("data-delay2");
                        null == e && (e = 0), this.image = this.element.querySelector(".ani-holder__img"), this.timelineIn.to(this.image, {
                            duration: 1.8,
                            "clip-path": "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                            scale: 1,
                            transformOrigin: "center center",
                            ease: h.ease1,
                            overwrite: "auto",
                            webkitFilter: "brightness(1)",
                            filter: "brightness(1)"
                        }, e)
                    }
                    animateOut() {}
                }
                class G extends f {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        })
                    }
                    animateIn() {
                        let e = this.element.getAttribute("data-start"),
                            t = this.element.getAttribute("data-end"),
                            i = this.element.getAttribute("data-zoom");
                        null == e && (e = "bottom bottom"), null == t && (t = "bottom top"), null == i && (i = 1.1), g.ZP.to(this.element, {
                            scrollTrigger: {
                                trigger: this.element,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: e,
                                end: t,
                                invalidateOnRefresh: !0
                            },
                            scale: i,
                            transformOrigin: "center center",
                            ease: "none"
                        })
                    }
                    animateOut() {}
                }
                class x {
                    constructor({
                        element: e,
                        elements: t,
                        id: i
                    }) {
                        this.selector = e, this.selectorChildren = { ...t,
                            animationsTitle: '[data-animation="title"]',
                            animationsImage: '[data-animation="image"]',
                            animationsParagraph: '[data-animation="paragraph"]',
                            animationsChars: '[data-animation="chars"]',
                            animationsFade: '[data-animation="fade"]',
                            animationsImageScale: '[data-animation="image-scale"]',
                            animationsImageClip: '[data-animation="image-clip"]',
                            animationZoomInOut: '[data-animation="zoom"]'
                        }, this.id = i
                    }
                    create(e) {
                        this.scroll = e, this.element = document.querySelector(this.selector), this.elements = {}, l()(this.selectorChildren, (e, t) => {
                            e instanceof window.HTMLElement || e instanceof window.NodeList || Array.isArray(e) ? this.elements[t] = e : (this.elements[t] = document.querySelectorAll(e), 0 === this.elements[t].length ? this.elements[t] = null : 1 === this.elements[t].length && (this.elements[t] = document.querySelector(e)))
                        }), g.ZP.to(document.documentElement, {
                            duration: 1.8,
                            backgroundColor: this.element.getAttribute("data-background"),
                            ease: h.ease5
                        })
                    }
                    createAnimations(e) {
                        this.animations = [], this.animationsTitle = b(this.elements.animationsTitle, e => new U({
                            element: e
                        })), this.animations.push(...this.animationsTitle), this.animationsParagraph = b(this.elements.animationsParagraph, e => new V({
                            element: e
                        })), this.animations.push(...this.animationsParagraph), this.animationsChars = b(this.elements.animationsChars, e => new F({
                            element: e
                        })), this.animations.push(...this.animationsChars), this.animationsFade = b(this.elements.animationsFade, e => new j({
                            element: e
                        })), this.animations.push(...this.animationsFade), this.animationsImageClip = b(this.elements.animationsImageClip, e => new $({
                            element: e
                        })), this.animations.push(...this.animationsImageClip), this.animationsImage = b(this.elements.animationsImage, e => new N({
                            element: e
                        })), this.animations.push(...this.animationsImage), this.animationZoomInOut = b(this.elements.animationZoomInOut, e => new G({
                            element: e
                        })), this.animations.push(...this.animationZoomInOut), this.animationsImageScale = b(this.elements.animationsImageScale, e => new X({
                            element: e
                        })), this.animations.push(...this.animationsImageScale), e.update();
                        e = document.querySelector(".cky-consent-container");
                        void 0 !== e && null != e && e.classList.add("show")
                    }
                    show(e) {
                        g.ZP.to(document.documentElement, {
                            duration: 1.8,
                            backgroundColor: this.element.getAttribute("data-background"),
                            ease: h.ease5
                        })
                    }
                    hide(e) {
                        e.element.classList.contains("loc") && (e.menu_tl.timeScale(1), e.menu_tl.reverse(), e.element.classList.remove("loc"))
                    }
                    onResize(e) {
                        window.requestAnimationFrame(e => {
                            l()(this.animations, e => {
                                e.onResize && e.onResize()
                            })
                        })
                    }
                    onTouchMove(e) {}
                    onTouchUp(e) {}
                    onWheel(e) {}
                    update(e) {}
                    addEventListeners() {}
                    removeEventListeners() {}
                    destroy() {}
                }
                var L = e(5448),
                    T = (a.p8.registerPlugin(u.Z), class extends o {
                        constructor({
                            trigger: e,
                            holder: t,
                            header: i,
                            title: s,
                            text: n
                        }) {
                            super({
                                trigger: e,
                                holder: t,
                                header: i,
                                title: s,
                                text: n
                            }), this.trigger = e, this.scrollHolder = t, this.scrollHeader = i, this.scrollTitle = s, this.scrollContent = n, r.isDesktop && this.enable()
                        }
                        enable() {
                            this.titleWidth = this.scrollTitle.offsetWidth + 20, this.scrollContent = new L.C(this.scrollContent, {
                                type: "lines,",
                                linesClass: "tt-scroll__line"
                            }), this.endMarque = 5 * window.innerHeight, this.endPin = 6 * window.innerHeight, this.startLetters = 5 * window.innerHeight + window.innerHeight / 2, this.endLetters = window.innerHeight / 2, this.startHomeLeftImage = 5 * window.innerHeight + window.innerHeight / 2, this.endHomeLeftImage = 2 * window.innerHeight, this.scrollContent.lines.forEach(e => {
                                this.lineInner = new L.C(e, {
                                    type: "lines,",
                                    linesClass: "tt-scroll__line__inner"
                                })
                            }), a.p8.set(".tt-scroll__line__inner", {
                                y: 0,
                                yPercent: 100
                            });
                            const e = document.querySelector(".tt-scroll");
                            a.p8.to(e, {
                                scrollTrigger: {
                                    trigger: e,
                                    scrub: 1,
                                    scroller: ".smooth-scroll",
                                    start: "top 50%",
                                    invalidateOnRefresh: !0,
                                    end: () => `+=${this.endPin} top`,
                                    onEnter: function() {
                                        document.querySelector("body").classList.add(e.dataset.bgcolor)
                                    },
                                    onEnterBack: function() {
                                        document.querySelector("body").classList.add(e.dataset.bgcolor)
                                    },
                                    onLeave: function() {
                                        document.querySelector("body").classList.remove(e.dataset.bgcolor)
                                    },
                                    onLeaveBack: function() {
                                        document.querySelector("body").classList.remove(e.dataset.bgcolor)
                                    }
                                },
                                ease: "none"
                            }), this.timelineBgSwitcher = a.p8.timeline({
                                scrollTrigger: {
                                    trigger: e,
                                    start: "top 50%",
                                    end: () => `+=${this.endPin} top`,
                                    scroller: ".smooth-scroll",
                                    onEnter: function() {
                                        a.p8.to(document.documentElement, {
                                            ease: h.ease5,
                                            duration: .8,
                                            backgroundColor: "#201616",
                                            overwrite: "auto"
                                        })
                                    },
                                    onEnterBack: function() {
                                        a.p8.to(document.documentElement, {
                                            ease: h.ease5,
                                            duration: .8,
                                            backgroundColor: "#201616",
                                            overwrite: "auto"
                                        })
                                    },
                                    onLeave: function() {
                                        a.p8.to(document.documentElement, {
                                            ease: h.ease5,
                                            duration: .8,
                                            backgroundColor: "#fff",
                                            overwrite: "auto"
                                        })
                                    },
                                    onLeaveBack: function() {
                                        a.p8.to(document.documentElement, {
                                            ease: h.ease5,
                                            duration: .8,
                                            backgroundColor: "#fff",
                                            overwrite: "auto"
                                        })
                                    }
                                }
                            }), a.p8.to(this.scrollTitle, {
                                scrollTrigger: {
                                    trigger: this.trigger,
                                    scrub: 1,
                                    scroller: ".smooth-scroll",
                                    start: "bottom center",
                                    invalidateOnRefresh: !0,
                                    end: () => "+=" + this.endMarque
                                },
                                x: () => -this.titleWidth,
                                ease: "none"
                            }), a.p8.to(".tt-scroll__line__inner", {
                                scrollTrigger: {
                                    trigger: this.trigger,
                                    scrub: 1,
                                    scroller: ".smooth-scroll",
                                    start: () => "+=" + this.startLetters,
                                    invalidateOnRefresh: !0,
                                    end: () => "+=" + this.endLetters
                                },
                                yPercent: 0,
                                ease: "none"
                            }), a.p8.to(this.scrollTitle, {
                                scrollTrigger: {
                                    trigger: this.scrollHolder,
                                    scrub: 1,
                                    scroller: ".smooth-scroll",
                                    start: "top top",
                                    invalidateOnRefresh: !0,
                                    pin: !0,
                                    end: () => "+=" + this.endPin
                                },
                                ease: "none"
                            }), null != document.querySelector(".home__ei__left") && a.p8.to(".home__ei__left", {
                                scrollTrigger: {
                                    trigger: this.trigger,
                                    scrub: 1,
                                    scroller: ".smooth-scroll",
                                    start: () => "+=" + this.startHomeLeftImage,
                                    end: () => "+=" + this.endHomeLeftImage,
                                    invalidateOnRefresh: !0
                                },
                                y: 2 * -window.innerHeight,
                                ease: "none"
                            }), null != document.querySelector(".home__ei__right") && a.p8.to(".home__ei__right", {
                                scrollTrigger: {
                                    trigger: this.trigger,
                                    scrub: 1.5,
                                    scroller: ".smooth-scroll",
                                    start: () => "+=" + this.startHomeLeftImage,
                                    end: () => "+=" + this.endHomeLeftImage,
                                    invalidateOnRefresh: !0
                                },
                                y: 1.5 * -window.innerHeight,
                                ease: "none"
                            }), null != document.querySelector(".s-zoom-out") && a.p8.to(".s-zoom-out", {
                                scrollTrigger: {
                                    trigger: ".s-zoom-out",
                                    scrub: 1,
                                    scroller: ".smooth-scroll",
                                    start: "top bottom",
                                    end: "center center",
                                    invalidateOnRefresh: !0
                                },
                                scale: .8,
                                transformOrigin: "center center",
                                ease: "none"
                            })
                        }
                        onResize() {
                            this.titleWidth = this.scrollTitle.offsetWidth + 20, this.endMarque = 5 * window.innerHeight, this.endPin = 6 * window.innerHeight, this.startLetters = 5 * window.innerHeight + window.innerHeight / 2, this.endLetters = window.innerHeight / 2, this.startHomeLeftImage = 5 * window.innerHeight + window.innerHeight / 2, this.endHomeLeftImage = 2 * window.innerHeight
                        }
                    });
                class Y extends x {
                    constructor() {
                        super({
                            id: "about",
                            element: '[data-template="about"]',
                            elements: {
                                trigger: ".pin-trigger",
                                scrollHolder: ".tt-scroll",
                                scrollHeader: ".tt-scroll__header",
                                scrollTitle: ".tt-scroll__title",
                                scrollContent: ".tt-scroll__content"
                            }
                        })
                    }
                    create() {
                        super.create(), null != this.elements.scrollTitle && (this.horizonallScrollText = new T({
                            trigger: this.elements.trigger,
                            holder: this.elements.scrollHolder,
                            header: this.elements.scrollHeader,
                            title: this.elements.scrollTitle,
                            text: this.elements.scrollContent
                        }))
                    }
                    onResize() {
                        null != this.elements.scrollTitle && this.horizonallScrollText.onResize()
                    }
                }
                class Q extends x {
                    constructor() {
                        super({
                            id: "aboutcards",
                            element: '[data-template="aboutcards"]'
                        })
                    }
                    create() {
                        super.create();
                        const e = document.querySelector(".about__cards");
                        g.ZP.to(e, {
                            scrollTrigger: {
                                trigger: e,
                                scrub: 1,
                                scroller: ".smooth-scroll",
                                start: "top 50%",
                                invalidateOnRefresh: !0,
                                end: "bottom 50%",
                                onEnter: function() {
                                    document.querySelector("body").classList.add(e.dataset.bgcolor)
                                },
                                onEnterBack: function() {
                                    document.querySelector("body").classList.add(e.dataset.bgcolor)
                                },
                                onLeave: function() {
                                    document.querySelector("body").classList.remove(e.dataset.bgcolor)
                                },
                                onLeaveBack: function() {
                                    document.querySelector("body").classList.remove(e.dataset.bgcolor)
                                }
                            },
                            ease: "none"
                        }), this.timelineBgSwitcher = g.ZP.timeline({
                            scrollTrigger: {
                                trigger: e,
                                start: "top 50%",
                                end: "bottom 50%",
                                scroller: ".smooth-scroll",
                                onEnter: function() {
                                    g.ZP.to(document.documentElement, {
                                        ease: h.ease5,
                                        duration: .8,
                                        backgroundColor: "#201616",
                                        overwrite: "auto"
                                    })
                                },
                                onEnterBack: function() {
                                    g.ZP.to(document.documentElement, {
                                        ease: h.ease5,
                                        duration: .8,
                                        backgroundColor: "#201616",
                                        overwrite: "auto"
                                    })
                                },
                                onLeave: function() {
                                    g.ZP.to(document.documentElement, {
                                        ease: h.ease5,
                                        duration: .8,
                                        backgroundColor: "#fff",
                                        overwrite: "auto"
                                    })
                                },
                                onLeaveBack: function() {
                                    g.ZP.to(document.documentElement, {
                                        ease: h.ease5,
                                        duration: .8,
                                        backgroundColor: "#fff",
                                        overwrite: "auto"
                                    })
                                }
                            }
                        })
                    }
                }

                function k(e, t, i) {
                    return a.ZP.utils.interpolate(e, t, i)
                }

                function E(e, t, i) {
                    return a.ZP.utils.clamp(e, t, i)
                }

                function q(e, t) {
                    return a.ZP.utils.random(e, t)
                }

                function S(e, t, i, s, n) {
                    return a.ZP.utils.mapRange(t, i, s, n, e)
                }
                const M = (e, t, i, s, n) => (e - t) * (n - s) / (i - t) + s;
                var P = e(9886),
                    K = class extends o {
                        constructor({
                            element: e,
                            elements: t,
                            scroll: i
                        }) {
                            super({
                                element: e,
                                elements: t,
                                scroll: i
                            }), this.locoScroll = i, this.isScrollMarquee = !1, this.counterCurrent = document.querySelector(".jobs__counter__current"), this.scroll = {
                                ease: .1,
                                position: 0,
                                current: 0,
                                target: 0,
                                last: 0,
                                clamp: 0
                            }, l()(this.elements.items, e => {
                                var t = v(e);
                                e.extra = 0, e.width = t.width, e.offset = t.left, e.position = 0
                            }), this.length = this.elements.items.length, this.widthTotal = this.elements.list.getBoundingClientRect().width, void 0 !== this.length && null != typeof this.length ? (this.width = this.elements.items[0].width, this.elementOffeset = this.elements.items[0].getBoundingClientRect().left) : (this.width = this.elements.items.offsetWidth, this.elementOffeset = this.elements.items.getBoundingClientRect().left)
                        }
                        enable() {
                            this.isEnabled = !0, this.update()
                        }
                        disable() {
                            this.isEnabled = !1
                        }
                        onTouchDown(e) {
                            this.isEnabled && (this.isDown = !0, this.start = (e.touches ? e.touches[0] : e).clientX, this.scroll.last = this.scroll.current)
                        }
                        onTouchMove(e) {
                            this.isEnabled && (e = (e.touches ? e.touches[0] : e).clientX, l()(this.elements.items, e => {
                                1 == this.isDown ? e.classList.add("pointer-none") : e.classList.remove("pointer-none")
                            }), this.isDown) && (e = this.start - e, this.scroll.target = this.scroll.last - e)
                        }
                        onTouchUp(e) {
                            this.isEnabled && (this.isDown = !1)
                        }
                        onWheel(e) {}
                        transform(e, t) {
                            P.ZP.set(e, {
                                x: t
                            })
                        }
                        onResize() {
                            l()(this.elements.items, e => {
                                this.transform(e, 0);
                                var t = v(e);
                                e.extra = 0, e.width = t.width, e.offset = t.left, e.position = 0
                            }), void 0 !== this.length && null != typeof this.length ? this.width = this.elements.items[0].getBoundingClientRect().width : this.width = this.elements.items.offsetWidth, this.widthTotal = this.elements.list.getBoundingClientRect().width, this.scroll.limit = this.widthTotal - window.innerWidth / 2 - this.width / 2, this.scroll = {
                                ease: .1,
                                position: 0,
                                current: 0,
                                target: 0,
                                last: 0
                            }
                        }
                        update() {
                            this.isEnabled && (this.scroll.limit = this.widthTotal - window.innerWidth / 2 - this.width / 2, this.scroll.target = E(-this.scroll.limit, 0, this.scroll.target), this.scroll.current = k(this.scroll.current, this.scroll.target, this.scroll.ease), l()(this.elements.items, (e, t) => {
                                var i = e.getBoundingClientRect(),
                                    s = Math.floor((i.x || i.left) + i.width / 2);
                                i.left < window.innerWidth / 2 && (this.counterCurrent.innerHTML = t + 1), r.isDesktop ? s < window.innerWidth ? (this.rotationVal = S(s, window.innerWidth / 2, 0, 0, 10), e.style.transform = `translateX(${this.scroll.current}px) rotate(${this.rotationVal}deg)`) : e.style.transform = `translateX(${this.scroll.current}px) rotate(-10deg)` : (s < window.innerWidth && (this.rotationVal = S(s, window.innerWidth / 2, 0, 0, 10)), e.style.transform = `translateX(${this.scroll.current}px)`)
                            }))
                        }
                    },
                    A = class extends o {
                        constructor({
                            element: e,
                            elements: t,
                            index: i
                        }) {
                            super({
                                element: e,
                                elements: t
                            }), this.element = e, this.index = i, null == this.index && (this.index = 0), this.markeeSpeed = r.isDesktop ? 1.5 : .75, this.scroll = {
                                ease: .1,
                                position: 0,
                                current: 0,
                                target: 0,
                                last: 0,
                                clamp: 0,
                                speed: this.index % 2 == 0 ? this.markeeSpeed : -this.markeeSpeed
                            }, l()(this.elements.items, e => {
                                var t = v(e);
                                e.extra = 0, e.width = t.width, e.offset = t.left, e.position = 0
                            }), this.length = this.elements.items.length, this.width = this.elements.items[0].width, this.widthTotal = this.elements.list.getBoundingClientRect().width
                        }
                        enable() {
                            this.isEnabled = !0
                        }
                        disable() {
                            this.isEnabled = !1
                        }
                        transform(e, t) {
                            P.ZP.set(e, {
                                x: t
                            })
                        }
                        update() {
                            this.isEnabled && (this.scroll.target += this.scroll.speed, this.scroll.current = k(this.scroll.current, this.scroll.target, this.scroll.ease), this.scrollClamp = Math.round(this.scroll.current % this.widthTotal), this.scroll.current < this.scroll.last ? this.direction = "right" : this.direction = "left", l()(this.elements.items, (e, t) => {
                                e.position = -this.scroll.current - e.extra;
                                var i = e.position + e.offset + e.width;
                                e.isBefore = i < 0, e.isAfter = i > this.widthTotal, "left" === this.direction && e.isBefore && (e.extra = e.extra - this.widthTotal, e.isBefore = !1, e.isAfter = !1), "right" === this.direction && e.isAfter && (e.extra = e.extra + this.widthTotal, e.isBefore = !1, e.isAfter = !1), e.clamp = e.extra % this.scrollClamp, this.transform(e, e.position)
                            }), this.scroll.last = this.scroll.current, this.scroll.clamp = this.scrollClamp)
                        }
                        onResize() {
                            l()(this.elements.items, e => {
                                this.transform(e, 0);
                                var t = v(e);
                                e.extra = 0, e.width = t.width, e.offset = t.left, e.position = 0
                            }), this.width = this.elements.items[0].getBoundingClientRect().width, this.widthTotal = this.elements.list.getBoundingClientRect().width, this.scroll = {
                                ease: .1,
                                position: 0,
                                current: 0,
                                target: 0,
                                last: 0,
                                speed: this.index % 2 == 0 ? this.markeeSpeed : -this.markeeSpeed
                            }
                        }
                    };
                class J extends x {
                    constructor() {
                        super({
                            id: "careers",
                            element: '[data-template="careers"]',
                            elements: {
                                list: ".jobs__wrapper",
                                items: ".job",
                                marquee: ".marquee",
                                marqueeItems: ".marquee__inner"
                            }
                        }), this.cursorBg = document.getElementById("cursor-bg"), this.dragging = !1, this.hackValue = 0
                    }
                    create(e) {
                        super.create(), this.scrollLoco = e, this.addEventListeners(), void 0 !== this.elements.items && null != typeof this.elements.items && (this.draggable = new K({
                            element: this.elements.list,
                            scroll: this.scrollLoco,
                            elements: {
                                list: this.elements.list,
                                items: this.elements.items
                            }
                        }), this.draggable.enable()), this.marquee = new A({
                            element: document.body,
                            elements: {
                                list: this.elements.marquee,
                                items: this.elements.marqueeItems
                            }
                        }), this.marquee.enable()
                    }
                    onResize() {
                        super.onResize(), void 0 !== this.elements.items && null != typeof this.elements.items && this.draggable.onResize(), this.marquee.onResize()
                    }
                    onTouchDown(e) {
                        void 0 !== this.elements.items && null != typeof this.elements.items && this.draggable.onTouchDown(e)
                    }
                    onTouchMove(e) {
                        void 0 !== this.elements.items && null != typeof this.elements.items && this.draggable.onTouchMove(e)
                    }
                    onTouchUp(e) {
                        void 0 !== this.elements.items && null != typeof this.elements.items && this.draggable.onTouchUp(e)
                    }
                    onWheel(e) {}
                    update() {
                        super.update(), void 0 !== this.elements.items && null != typeof this.elements.items && this.draggable.update(), this.marquee.update()
                    }
                    addEventListeners() {
                        void 0 !== this.elements.items && null != typeof this.elements.items && (this.elements.list.addEventListener("mousedown", this.onTouchDown.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mousemove", this.onTouchMove.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseup", this.onTouchUp.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchstart", this.onTouchDown.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchmove", this.onTouchMove.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchend", this.onTouchUp.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseenter", this.onTouchMove.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseleave", this.onTouchUp.bind(this), {
                            passive: !1
                        }))
                    }
                }
                a.ZP.registerPlugin(u.Z);
                class ee extends x {
                    constructor(e) {
                        super({
                            id: "contact",
                            element: '[data-template="contact"]',
                            elements: {
                                holder: ".locations",
                                wrapper: ".offices",
                                box: ".offices__box",
                                mainInner: ".contact__inner"
                            }
                        })
                    }
                    create(e) {
                        super.create(e), r.isPhone || (this.containerWidth = this.elements.wrapper.offsetWidth - window.innerWidth, this.scrollContainer = a.ZP.to(this.elements.box, {
                            scrollTrigger: {
                                trigger: this.elements.mainInner,
                                scroller: ".smooth-scroll",
                                scrub: !0,
                                start: "bottom 98%",
                                end: () => `+=${this.containerWidth} bottom`,
                                pin: !0,
                                invalidateOnRefresh: !0
                            },
                            x: () => -this.containerWidth,
                            ease: "none"
                        }))
                    }
                    onResize() {
                        r.isPhone || (this.containerWidth = this.elements.wrapper.offsetWidth - window.innerWidth)
                    }
                }
                var te = class extends o {
                    constructor({
                        element: e,
                        elements: t
                    }) {
                        super({
                            element: e,
                            elements: t
                        }), this.speed = 2, this.scroll = {
                            ease: .1,
                            position: 0,
                            current: 0,
                            target: 0,
                            last: 0,
                            clamp: 0
                        }, l()(this.elements.items, e => {
                            var t = v(e);
                            e.extra = 0, e.width = t.width, e.offset = t.left, e.position = 0
                        });
                        v(e);
                        this.length = this.elements.items.length, this.width = this.elements.items[this.length - 1].width, this.widthTotal = this.elements.list.getBoundingClientRect().width, this.elementOffeset = this.elements.items[0].getBoundingClientRect().left
                    }
                    enable() {
                        this.isEnabled = !0, this.update()
                    }
                    disable() {
                        this.isEnabled = !1
                    }
                    onTouchDown(e) {
                        this.isEnabled && (this.isDown = !0, this.start = (e.touches ? e.touches[0] : e).clientX, this.scroll.last = this.scroll.current, P.ZP.to(".sl-drag__item", {
                            scale: .95,
                            duration: .4,
                            transformOrigin: "center center",
                            ease: "power2.out"
                        }), P.ZP.to(".sl-drag__item__inner", {
                            scale: 1.05,
                            duration: .4,
                            transformOrigin: "center center",
                            ease: "power2.out"
                        }))
                    }
                    onTouchMove(e) {
                        this.isDown && this.isEnabled && (e = (e.touches ? e.touches[0] : e).clientX, e = this.start - e, this.scroll.target = this.scroll.last - e)
                    }
                    onTouchUp(e) {
                        this.isEnabled && (this.isDown = !1, P.ZP.killTweensOf(".sl-drag__item"), P.ZP.killTweensOf(".sl-drag__item__inner"), P.ZP.to(".sl-drag__item", {
                            scale: 1,
                            duration: .5,
                            transformOrigin: "center center",
                            ease: "expo.out"
                        }), P.ZP.to(".sl-drag__item__inner", {
                            scale: 1,
                            duration: .5,
                            transformOrigin: "center center",
                            ease: "expo.out"
                        }))
                    }
                    onWheel(e) {}
                    transform(e, t) {
                        P.ZP.set(e, {
                            x: t
                        })
                    }
                    onResize() {
                        this.width = this.elements.items[this.length - 1].getBoundingClientRect().width, this.widthTotal = this.elements.list.getBoundingClientRect().width, this.elementOffeset = this.elements.items[0].getBoundingClientRect().left, this.scroll.limit = this.widthTotal - this.width, this.scroll = {
                            ease: .1,
                            position: 0,
                            current: 0,
                            target: 0,
                            last: 0
                        }
                    }
                    update() {
                        this.isEnabled && (this.scroll.limit = this.widthTotal - window.innerWidth / 2 - this.width / 2, this.scroll.target = E(-this.scroll.limit, 0, this.scroll.target), this.scroll.current = k(this.scroll.current, this.scroll.target, this.scroll.ease), P.ZP.set(this.elements.list, {
                            x: this.scroll.current
                        }), this.scroll.last < this.scroll.current ? this.scroll.direction = "right" : this.scroll.last > this.scroll.current && (this.scroll.direction = "left"), this.scroll.last = this.scroll.current)
                    }
                };
                class ie extends x {
                    constructor() {
                        super({
                            id: "ethos",
                            element: '[data-template="ethos"]',
                            elements: {
                                list: ".sl-drag__wrapper",
                                items: ".sl-drag__item"
                            }
                        }), this.cursorBg = document.getElementById("cursor-bg")
                    }
                    create() {
                        super.create(), this.addEventListeners(), this.draggable = new te({
                            element: document.body,
                            elements: {
                                list: this.elements.list,
                                items: this.elements.items
                            }
                        }), this.draggable.enable()
                    }
                    onResize() {
                        super.onResize(), this.draggable.onResize()
                    }
                    onTouchDown(e) {
                        this.draggable.onTouchDown(e)
                    }
                    onTouchMove(e) {
                        this.draggable.onTouchMove(e)
                    }
                    onTouchUp(e) {
                        this.draggable.onTouchUp(e)
                    }
                    onWheel(e) {}
                    update() {
                        this.draggable.update()
                    }
                    addEventListeners() {
                        this.elements.list.addEventListener("mousedown", this.onTouchDown.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseup", this.onTouchUp.bind(this)), this.elements.list.addEventListener("mousemove", this.onTouchMove.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchstart", this.onTouchDown.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchmove", this.onTouchMove.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchend", this.onTouchUp.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseenter", this.onTouchMove.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseleave", this.onTouchUp.bind(this), {
                            passive: !1
                        })
                    }
                }
                class se extends x {
                    constructor() {
                        super({
                            id: "governance",
                            element: '[data-template="governance"]',
                            elements: {
                                trigger: ".pin-trigger",
                                scrollHolder: ".tt-scroll",
                                scrollHeader: ".tt-scroll__header",
                                scrollTitle: ".tt-scroll__title",
                                scrollContent: ".tt-scroll__content",
                                zoomOutContainer: ".governance__bottom"
                            }
                        })
                    }
                    create() {
                        super.create(), null != this.elements.scrollTitle && (this.horizonallScrollText = new T({
                            trigger: this.elements.trigger,
                            holder: this.elements.scrollHolder,
                            header: this.elements.scrollHeader,
                            title: this.elements.scrollTitle,
                            text: this.elements.scrollContent
                        }))
                    }
                    onResize() {
                        null != this.elements.scrollTitle && this.horizonallScrollText.onResize()
                    }
                }
                var ne = {
                        io6: e => 0 === e || 1 === e ? e : (e /= .5) < 1 ? .5 * 2 ** (10 * (e - 1)) : .5 * (2 - 2 ** (-10 * --e))
                    },
                    oe = class extends o {
                        constructor({
                            element: e,
                            elements: t,
                            scroll: i
                        }) {
                            super({
                                element: e,
                                elements: t,
                                scroll: i
                            }), this.locoScroll = i, this.scroll = {
                                ease: .1,
                                position: 0,
                                current: 0,
                                target: 0,
                                last: 0,
                                clamp: 0
                            }, this.speed = 0, l()(this.elements.items, e => {
                                var t = v(e);
                                e.extra = 0, e.width = t.width, e.offset = t.left, e.position = 0
                            }), this.length = this.elements.items.length, this.width = this.elements.items[0].width, this.widthTotal = this.elements.list.getBoundingClientRect().width, this.elementOffeset = this.elements.items[0].getBoundingClientRect().left
                        }
                        enable(e) {
                            this.isEnabled = !0, this.update()
                        }
                        disable() {
                            this.isEnabled = !1
                        }
                        onTouchDown(e) {
                            this.isEnabled && (this.isDown = !0, this.locoScroll.stop(), this.start = (e.touches ? e.touches[0] : e).clientX, this.scroll.last = this.scroll.current)
                        }
                        onTouchMove(e) {
                            this.isEnabled && (e = (e.touches ? e.touches[0] : e).clientX, l()(this.elements.items, e => {
                                1 == this.isDown ? e.classList.add("pointer-none") : e.classList.remove("pointer-none")
                            }), this.isDown) && (e = this.start - e, this.scroll.target = this.scroll.last - e)
                        }
                        onTouchUp(e) {
                            this.isEnabled && (this.isDown = !1, this.locoScroll.start())
                        }
                        onWheel(e) {}
                        transform(e, t) {
                            P.ZP.set(e, {
                                x: t
                            })
                        }
                        onResize() {
                            l()(this.elements.items, e => {
                                this.transform(e, 0);
                                var t = v(e);
                                e.extra = 0, e.width = t.width, e.offset = t.left, e.position = 0
                            }), this.width = this.elements.items[0].getBoundingClientRect().width, this.widthTotal = this.elements.list.getBoundingClientRect().width, this.scroll.limit = this.widthTotal - window.innerWidth + this.elementOffeset, this.scroll = {
                                ease: .1,
                                position: 0,
                                current: 0,
                                target: 0,
                                last: 0
                            }, this.speed = 0
                        }
                        update() {
                            this.isEnabled && (this.scroll.limit = this.widthTotal - window.innerWidth + this.elementOffeset, this.scroll.target += this.speed, this.scroll.target = E(-this.scroll.limit, 0, this.scroll.target), this.scroll.current = k(this.scroll.current, this.scroll.target, this.scroll.ease), l()(this.elements.items, (e, t) => {
                                var i = e.getBoundingClientRect(),
                                    i = Math.floor((i.x || i.left) + i.width / 2);
                                i < window.innerWidth && (this.rotationVal = S(i, window.innerWidth / 2, 0, 0, 10)), e.style.transform = `translateX(${this.scroll.current}px)`
                            }))
                        }
                    };
                class re extends x {
                    constructor() {
                        super({
                            id: "home",
                            element: '[data-template="home"]',
                            elements: {
                                link: ".hp-seminars__wrap",
                                yt: "#video-yt",
                                image: ".hover-images__wrapper",
                                imagesHolder: ".hover-images",
                                imagesWrapper: ".hp-seminars",
                                brandList: ".hp-brands__wrapper",
                                brandItems: ".hp-brands__wrapper__cat",
                                brandBox: ".hp-brands__wrapper__cat",
                                marquee: ".marquee",
                                marqueeItems: ".marquee__inner",
                                trigger: ".pin-trigger",
                                scrollHolder: ".tt-scroll",
                                scrollHeader: ".tt-scroll__header",
                                scrollTitle: ".tt-scroll__title",
                                scrollContent: ".tt-scroll__content",
                                zoomOutContainer: ".home__bottom",
                                list: ".js-ds",
                                items: ".home__facts__item",
                                maskHolder: ".mask-intro",
                                titleBrown: ".st__title--brown",
                                splashVideo: "#splash-video",
                                splashVideoPoster: "#splash-video-poster"
                            }
                        }), this.mouse = {
                            lerp: .1,
                            current: 0,
                            target: 0,
                            x: window.innerWidth / 2,
                            y: window.innerHeight / 2
                        }, this.image = {
                            position: {
                                x: window.innerWidth / 2,
                                y: window.innerHeight / 2
                            }
                        }, this.mps = {
                            x: 0,
                            y: 0
                        }, this.mpsC = this.mps, this.direction = {
                            x: this.mpsC.x - this.mps.x,
                            y: this.mpsC.y - this.mps.y
                        }, this.anim = {
                            skew: {
                                prev: 0,
                                current: 0,
                                amt: .04
                            },
                            brightness: {
                                prev: 1,
                                current: 1,
                                amt: .08
                            }
                        }, this.splashVideoMaxPlayCount = 1, this.splashVideoPlayTriggered = !1, this.splashVideoCanPlayThrough = !1
                    }
                    create(e) {
                        super.create(), this.addVideoListeners(), this.scrollLoco = e, async function(e) {
                            {
                                var t;
                                r.isDesktop && (t = await (await fetch(templateURL + "ajax_hover_icons.php", {
                                    method: "POST"
                                })).text(), document.getElementById("hoverImages").innerHTML = t)
                            }
                            e.addEventListeners(), r.isDesktop && window.addEventListener("mousemove", e.onImagesMove.bind(e));
                            e.updateHome()
                        }(this), null != this.elements.list && (this.draggable = new oe({
                            element: document.body,
                            scroll: this.scrollLoco,
                            elements: {
                                list: this.elements.list,
                                items: this.elements.items
                            }
                        }), this.draggable.enable()), r.isPhone || (this.boxWidth = this.elements.brandBox[0].offsetWidth, this.containerWidth = this.elements.brandList.offsetWidth + window.innerWidth / 2 - (window.innerWidth / 2 + this.boxWidth / 2), this.scrollContainer = a.ZP.to(this.elements.brandItems, {
                            scrollTrigger: {
                                trigger: ".hp-brands",
                                scroller: ".smooth-scroll",
                                scrub: !0,
                                start: "top top",
                                end: () => `+=${this.containerWidth} top`,
                                pin: !0,
                                invalidateOnRefresh: !0
                            },
                            x: () => -this.containerWidth,
                            ease: "none"
                        })), null != this.elements.marquee && (null == this.elements.marquee.length ? (this.singleMarquee = new A({
                            element: document.body,
                            elements: {
                                list: this.elements.marquee,
                                items: this.elements.marquee_items
                            }
                        }), this.singleMarquee.enable()) : (this.marquees = w()(this.elements.marquee, (e, t) => {
                            var i = e.querySelectorAll(".marquee__inner");
                            return new A({
                                element: e,
                                index: t,
                                elements: {
                                    list: e,
                                    items: i
                                }
                            })
                        }), w()(this.marquees, e => e.enable()))), null != this.elements.scrollTitle && (this.horizonallScrollText = new T({
                            trigger: this.elements.trigger,
                            holder: this.elements.scrollHolder,
                            header: this.elements.scrollHeader,
                            title: this.elements.scrollTitle,
                            text: this.elements.scrollContent
                        }))
                    }
                    introMask(e) {
                        a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.elements.maskHolder,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "5% top",
                                end: () => "bottom top",
                                invalidateOnRefresh: !0,
                                overwrite: "auto",
                                onEnter: e => {
                                    this.elements.splashVideo.play()
                                }
                            },
                            ease: "none"
                        });
                        void 0 !== this.elements.yt && null != this.elements.yt && a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.elements.yt,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "top 80%",
                                end: () => "bottom center",
                                invalidateOnRefresh: !0,
                                overwrite: "auto",
                                onEnter: e => {
                                    document.getElementById("home-yt").contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', "*")
                                },
                                onLeave: e => {
                                    document.getElementById("home-yt").contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', "*")
                                },
                                onEnterBack: e => {
                                    document.getElementById("home-yt").contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', "*")
                                },
                                onLeaveBack: e => {
                                    document.getElementById("home-yt").contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', "*")
                                }
                            },
                            ease: "none"
                        }), a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.elements.maskHolder,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "top top",
                                end: () => "bottom top",
                                invalidateOnRefresh: !0,
                                pin: !0,
                                overwrite: "auto",
                                onEnter: e => {
                                    a.ZP.fromTo(e.trigger, {
                                        "clip-path": "inset(50% 0%)",
                                        alpha: 0
                                    }, {
                                        duration: 1,
                                        alpha: 1,
                                        "clip-path": r.isDesktop ? "inset(45% 0%)" : "inset(46% 0%)",
                                        delay: .6,
                                        ease: ne.io6
                                    })
                                }
                            },
                            ease: "none"
                        }).fromTo(this.elements.maskHolder, {
                            "clip-path": r.isDesktop ? "inset(45% 0%)" : "inset(46% 0%)"
                        }, {
                            "clip-path": "inset(0% 0%)"
                        }, "0"), a.ZP.to(this.elements.titleBrown, {
                            scrollTrigger: {
                                trigger: this.elements.titleBrown,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "top top",
                                end: () => "bottom top",
                                invalidateOnRefresh: !0,
                                pin: !0
                            },
                            ease: "none"
                        })
                    }
                    show(e) {
                        this.introMask(e)
                    }
                    onMouseEnter(e) {
                        var t, i;
                        r.isPhone || (t = e.getAttribute("data-target"), i = e.getAttribute("data-text-color"), e = e.querySelector(".hp-seminars__wrap__title"), document.querySelector(`.hover-images__wrapper[data-image="${t}"]`).classList.add("loc"), a.ZP.to(".cursor", {
                            alpha: 0
                        }), a.ZP.to(e, {
                            color: i,
                            duration: .6,
                            ease: h.ease5
                        }))
                    }
                    onMouseLeave(e) {
                        var t;
                        r.isPhone || r.isTablet || (t = e.getAttribute("data-target"), t = document.querySelector(`.hover-images__wrapper[data-image="${t}"]`), e = e.querySelector(".hp-seminars__wrap__title"), t.classList.remove("loc"), a.ZP.to(".cursor", {
                            alpha: 1
                        }), a.ZP.to(e, {
                            color: "#3A2222",
                            duration: .6,
                            ease: h.ease5
                        }))
                    }
                    getBounds() {
                        this.items = [], this.elements.image.forEach(e => {
                            var t = e.getBoundingClientRect();
                            this.items.push({
                                bounds: t,
                                el: e
                            })
                        })
                    }
                    updateHome() {
                        var e, t, i;
                        r.isPhone || r.isTablet || (window.requestAnimationFrame(this.updateHome.bind(this)), e = Math.abs(this.mpsC.x - this.mps.x), i = 100, t = e <= (t = 0) ? t : i <= e ? i : e, this.direction = {
                            x: this.mpsC.x - this.mps.x,
                            y: this.mpsC.y - this.mps.y
                        }, this.mpsC = {
                            x: this.mps.x,
                            y: this.mps.y
                        }, this.anim.skew.current = S(t, 0, 80, 0, this.direction.x < 0 ? 60 : -60), this.anim.brightness.current = S(t, 0, 100, 1, 3), this.anim.skew.prev = k(this.anim.skew.prev, this.anim.skew.current, this.anim.skew.amt), this.anim.brightness.prev = k(this.anim.brightness.prev, this.anim.brightness.current, this.anim.brightness.amt), this.image.position.x = k(this.image.position.x, this.mouse.x, this.mouse.lerp), this.image.position.y = k(this.image.position.y, this.mouse.y, this.mouse.lerp), a.ZP.set(".hover-images", {
                            x: this.image.position.x,
                            y: this.image.position.y
                        }), a.ZP.set(".hover-images__wrapper", {
                            skewX: this.anim.skew.prev,
                            filter: `brightness(${this.anim.brightness.prev})`
                        }))
                    }
                    update() {
                        null != this.elements.list && this.draggable.update(), null != this.elements.marquee && (null == this.elements.marquee.length ? this.singleMarquee.update() : w()(this.marquees, e => e.update()))
                    }
                    onResize(e) {
                        super.onResize(), null != this.elements.list && this.draggable.onResize(), r.isPhone || (this.boxWidth = this.elements.brandBox[0].offsetWidth, this.containerWidth = this.elements.brandList.offsetWidth + window.innerWidth / 2 - (window.innerWidth / 2 + this.boxWidth / 2), null != this.elements.scrollTitle && this.horizonallScrollText.onResize()), null != this.elements.marquee && (null == this.elements.marquee.length ? this.singleMarquee.onResize() : w()(this.marquees, e => e.onResize()))
                    }
                    onTouchDown(e) {
                        this.draggable.onTouchDown(e)
                    }
                    onTouchMoveDrag(e) {
                        this.draggable.onTouchMove(e)
                    }
                    onTouchUp(e) {
                        this.draggable.onTouchUp(e)
                    }
                    onImagesMove(e) {
                        r.isPhone || r.isTablet || (this.mouse.x = (e.touches ? e.touches[0] : e).clientX, this.mouse.y = (e.touches ? e.touches[0] : e).clientY, this.mps.x = this.mouse.x, this.mps.y = this.mouse.y)
                    }
                    onTouchMove({
                        x: e,
                        y: t
                    }) {
                        r.isPhone || r.isTablet || (this.mouse.x = e, this.mouse.y = t)
                    }
                    addVideoListeners() {
                        null != this.elements.splashVideo && (this.elements.splashVideo.addEventListener("canplaythrough", e => {
                            this.splashVideoCanPlayThrough = !0, 1 == this.splashVideoPlayTriggered && this.elements.splashVideoPoster.classList.add("hide")
                        }), this.elements.splashVideo.addEventListener("play", e => {
                            this.splashVideoPlayTriggered = !0, 1 == this.splashVideoCanPlayThrough && this.elements.splashVideoPoster.classList.add("hide")
                        }))
                    }
                    addEventListeners() {
                        null != this.elements.splashVideo && this.elements.splashVideo.addEventListener("ended", e => {
                            this.elements.splashVideo.pause(), this.elements.splashVideoPoster.classList.remove("hide")
                        }), null != this.elements.list && (this.elements.list.addEventListener("mousedown", this.onTouchDown.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mousemove", this.onTouchMoveDrag.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseup", this.onTouchUp.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchstart", this.onTouchDown.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchmove", this.onTouchMoveDrag.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("touchend", this.onTouchUp.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseenter", this.onTouchMoveDrag.bind(this), {
                            passive: !1
                        }), this.elements.list.addEventListener("mouseleave", this.onTouchUp.bind(this), {
                            passive: !1
                        })), r.isPhone || r.isTablet || this.elements.link.forEach(e => {
                            e.addEventListener("mouseenter", this.onMouseEnter.bind(this, e)), e.addEventListener("mouseleave", this.onMouseLeave.bind(this, e))
                        })
                    }
                }
                a.ZP.registerPlugin(u.Z);
                class ae extends x {
                    constructor(e) {
                        super({
                            id: "leadership",
                            element: '[data-template="leadership"]',
                            elements: {
                                holder: ".leadership__wrapper",
                                wrapper: ".leadership__wrapper__inner",
                                box: ".l-members",
                                maskHolder: ".mask-intro",
                                titleBrown: ".st__title--brown"
                            }
                        }), this.loco = e, this.scroller = {
                            start: 0
                        }, this.extra = .5, this.scroll = {
                            ease: .1,
                            current: 0,
                            target: 0
                        }, this.context = getComputedStyle(document.documentElement).getPropertyValue("--context")
                    }
                    create() {
                        super.create(), async function() {
                            var e = await fetch(templateURL + "ajax_persons.php", {
                                    headers: {
                                        "Content-Type": "application/json; charset=utf-8"
                                    },
                                    method: "POST",
                                    body: JSON.stringify({
                                        lang: document.querySelector("html").lang,
                                        device: device
                                    })
                                }),
                                e = await e.text(),
                                e = (document.getElementById("modal-persons").innerHTML = e, document.querySelectorAll(".l-members")),
                                t = document.querySelectorAll(".modal__persons__close");
                            l()(e, (r, e) => {
                                r.addEventListener("click", e => {
                                    var t = document.getElementById("modal-person-" + r.getAttribute("data-person")),
                                        i = t.querySelectorAll(".js-modal-y"),
                                        s = t.querySelectorAll(".js-modal-fade"),
                                        n = t.querySelectorAll(".js-modal-close"),
                                        o = t.querySelectorAll(".js-modal-scale");
                                    a.ZP.fromTo(t, {
                                        y: "100%"
                                    }, {
                                        duration: 1.2,
                                        y: "0",
                                        ease: h.ease1
                                    }), a.ZP.fromTo(n, {
                                        autoAlpha: 0
                                    }, {
                                        duration: .75,
                                        autoAlpha: 1,
                                        ease: h.ease1,
                                        delay: 1.2
                                    }), a.ZP.fromTo(i, {
                                        y: "100%"
                                    }, {
                                        duration: 1.4,
                                        stagger: {
                                            each: .25
                                        },
                                        force3D: !0,
                                        y: "0",
                                        ease: h.ease1,
                                        delay: .5
                                    }), a.ZP.fromTo(o, {
                                        scale: "1.5"
                                    }, {
                                        duration: 1.4,
                                        scale: "1",
                                        ease: h.ease1,
                                        delay: .5
                                    }), a.ZP.fromTo(s, {
                                        autoAlpha: 0
                                    }, {
                                        duration: 1.4,
                                        autoAlpha: 1,
                                        ease: h.ease1,
                                        delay: .5
                                    })
                                })
                            }), l()(t, e => {
                                e.addEventListener("click", e => {
                                    a.ZP.to(document.querySelectorAll(".modal__person"), {
                                        duration: 1.2,
                                        y: "100%",
                                        ease: h.ease1,
                                        delay: 1,
                                        onComplete: () => {
                                            l()(document.querySelectorAll(".modal__person"), (e, t) => {
                                                e.scrollTop = 0
                                            })
                                        }
                                    }), a.ZP.to(document.querySelectorAll(".js-modal-y"), {
                                        y: "100%",
                                        ease: h.ease1,
                                        duration: 1.1
                                    }), a.ZP.to(document.querySelectorAll(".js-modal-scale"), {
                                        scale: "1.2",
                                        duration: 1.1,
                                        ease: h.ease1
                                    }), a.ZP.to(document.querySelectorAll(".js-modal-fade"), {
                                        autoAlpha: 0,
                                        duration: 1.1,
                                        ease: h.ease1
                                    }), a.ZP.to(document.querySelectorAll(".js-modal-close"), {
                                        autoAlpha: 0,
                                        duration: 1.1,
                                        ease: h.ease1
                                    })
                                })
                            })
                        }(), this.scroll = {
                            ease: .1,
                            current: 0,
                            target: 0
                        }, r.isPhone || (this.length = this.elements.box.length, this.imagesWidth = this.elements.wrapper.getBoundingClientRect().width - this.length, this.boxWidth = this.elements.box[0].offsetWidth, this.containerWidth = this.elements.wrapper.offsetWidth + window.innerWidth / 2 - (window.innerWidth / 2 + this.boxWidth), this.scrollContainer = a.ZP.to(this.elements.box, {
                            scrollTrigger: {
                                trigger: this.elements.holder,
                                scroller: ".smooth-scroll",
                                scrub: !0,
                                start: "top top",
                                end: () => `+=${this.containerWidth} top`,
                                pin: !0,
                                invalidateOnRefresh: !0
                            },
                            x: () => -this.containerWidth,
                            ease: "none"
                        }))
                    }
                    show() {
                        this.introMask()
                    }
                    introMask() {
                        a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.elements.maskHolder,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "top top",
                                end: () => "bottom top",
                                invalidateOnRefresh: !0,
                                pin: !0,
                                overwrite: "auto",
                                onEnter: e => {
                                    a.ZP.fromTo(e.trigger, {
                                        "clip-path": "inset(50%)",
                                        alpha: 0
                                    }, {
                                        duration: 1,
                                        alpha: 1,
                                        "clip-path": "inset(45%)",
                                        delay: .8
                                    })
                                }
                            },
                            ease: "none"
                        }).fromTo(this.elements.maskHolder, {
                            "clip-path": "inset(45%)"
                        }, {
                            "clip-path": "inset(0%)"
                        }, "0"), a.ZP.to(this.elements.titleBrown, {
                            scrollTrigger: {
                                trigger: this.elements.titleBrown,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "top top",
                                end: () => "bottom top",
                                invalidateOnRefresh: !0,
                                pin: !0
                            },
                            ease: "none"
                        })
                    }
                    onResize() {
                        a.ZP.timeline({
                            scrollTrigger: {
                                trigger: this.elements.maskHolder,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "top top",
                                end: () => "bottom top",
                                invalidateOnRefresh: !0,
                                pin: !0,
                                overwrite: "auto"
                            },
                            ease: "none"
                        });
                        a.ZP.to(this.elements.titleBrown, {
                            scrollTrigger: {
                                trigger: this.elements.titleBrown,
                                scrub: !0,
                                scroller: ".smooth-scroll",
                                start: () => "top top",
                                end: () => "bottom top",
                                invalidateOnRefresh: !0,
                                pin: !0
                            },
                            ease: "none"
                        }), r.isPhone || (this.boxWidth = this.elements.box[0].offsetWidth, this.containerWidth = this.elements.wrapper.offsetWidth + window.innerWidth / 2 - (window.innerWidth / 2 + this.boxWidth), this.offset = v(this.elements.box[0]), this.offsetHolder = v(this.elements.holder), this.scroller.start = this.elements.wrapper.getBoundingClientRect().top + this.loco.scroll.scroll.instance.scroll.y, this.imagesWidth = this.elements.wrapper.getBoundingClientRect().width - this.length)
                    }
                    update(e) {
                        r.isPhone || (this.current = this.elements.wrapper.getBoundingClientRect().top + this.loco.scroll.scroll.instance.scroll.y - this.scroller.start, this.scroll.target = E(0, this.containerWidth, this.current), this.scroll.current = parseFloat(k(this.scroll.current, this.scroll.target, this.scroll.ease)).toFixed(2), this.ratio = this.scroll.current / this.imagesWidth, this.elements.box.forEach((e, t) => {
                            t = this.ratio - .25 * t, e = e.querySelector(".l-members__image__img");
                            a.ZP.set(e, {
                                x: 250 * t + "rem"
                            })
                        }))
                    }
                }
                class le extends x {
                    constructor() {
                        super({
                            id: "members",
                            element: '[data-template="members"]',
                            elements: {
                                trigger: ".pin-trigger",
                                scrollHolder: ".tt-scroll",
                                scrollHeader: ".tt-scroll__header",
                                scrollTitle: ".tt-scroll__title",
                                scrollContent: ".tt-scroll__content",
                                zoomOutContainer: ".governance__bottom"
                            }
                        })
                    }
                    create() {
                        super.create(), null != this.elements.scrollTitle && (this.horizonallScrollText = new T({
                            trigger: this.elements.trigger,
                            holder: this.elements.scrollHolder,
                            header: this.elements.scrollHeader,
                            title: this.elements.scrollTitle,
                            text: this.elements.scrollContent
                        }))
                    }
                    onResize() {
                        null != this.elements.scrollTitle && this.horizonallScrollText.onResize()
                    }
                }
                class he extends x {
                    constructor() {
                        super({
                            id: "milestones",
                            element: '[data-template="milestones"]',
                            elements: {}
                        })
                    }
                    create() {
                        super.create()
                    }
                }
                class ce extends x {
                    constructor() {
                        super({
                            id: "news",
                            element: '[data-template="news"]',
                            elements: {
                                list: ".marquee",
                                items: ".marquee__inner"
                            }
                        })
                    }
                    create() {
                        super.create(), this.elements.list && (this.marquee = new A({
                            element: document.body,
                            elements: {
                                list: this.elements.list,
                                items: this.elements.items
                            }
                        }), this.marquee.enable())
                    }
                    onResize() {
                        this.elements.list && this.marquee.onResize()
                    }
                    onTouchDown(e) {}
                    onTouchUp(e) {}
                    onTouchMove(e) {}
                    onWheel(e) {}
                    update() {
                        super.update(), this.elements.list && this.marquee.update()
                    }
                }
                var C = class extends o {
                    constructor({
                        element: e,
                        wrapper: t
                    }) {
                        super({
                            element: e,
                            wrapper: t
                        }), this.element = e, this.wrapper = t, this.values = {
                            x: 0,
                            y: 0
                        }, this.valuesWrapper = {
                            x: 0,
                            y: 0
                        }, this.mouse = {
                            x: 0,
                            y: 0
                        }, this.xStart = q(0, 15), this.yStart = q(0, 15), this.valuesZ = {
                            x: 0,
                            y: 0
                        }
                    }
                    move(e) {
                        this.mouse.x = (e.touches ? e.touches[0] : e).clientX, this.mouse.y = (e.touches ? e.touches[0] : e).clientY
                    }
                    update() {
                        this.valuesZ.x = k(this.valuesZ.x, this.mouse.x / window.innerWidth - .5, .06), this.valuesZ.y = k(this.valuesZ.y, this.mouse.y / window.innerHeight - .5, .06), this.values.x = k(this.values.x, M(this.mouse.x, 0, window.innerWidth, -this.xStart, this.xStart), .06), this.values.y = k(this.values.y, M(this.mouse.y, 0, window.innerHeight, -this.yStart, this.yStart), .06), a.ZP.set(this.wrapper, {
                            x: this.values.x,
                            y: this.values.y,
                            rotationY: 20 * this.valuesZ.x,
                            rotationX: 20 * this.valuesZ.y,
                            transformOrigin: "50% 50% 0"
                        })
                    }
                };
                class I extends x {
                    constructor() {
                        super({
                            id: "home",
                            element: '[data-template="report"]',
                            elements: {
                                wrapper: ".book__wrapper",
                                book: ".book__wrapper__book",
                                trigger: ".report"
                            }
                        }), this.mousepos = {
                            x: window.innerWidth / 2,
                            y: window.innerHeight / 2
                        }, this.mousepos = {
                            x: window.innerWidth / 2,
                            y: window.innerHeight / 2
                        }
                    }
                    create() {
                        super.create(), this.addEventListeners(), this.motionImage = new C({
                            element: this.element,
                            wrapper: this.element.querySelectorAll(".book__wrapper__motion")
                        }), r.isDesktop && (a.ZP.to(this.elements.wrapper, {
                            y: 0,
                            duration: 2.5,
                            transformOrigin: "center center",
                            rotation: -20,
                            ease: "expo.out"
                        }), a.ZP.to(this.elements.wrapper, {
                            scrollTrigger: {
                                trigger: this.elements.trigger,
                                scrub: 1,
                                scroller: ".smooth-scroll",
                                start: "30% center",
                                invalidateOnRefresh: !0
                            },
                            rotation: 10,
                            ease: "none"
                        }), a.ZP.to(this.elements.book, {
                            scrollTrigger: {
                                trigger: this.elements.trigger,
                                scrub: 1,
                                scroller: ".smooth-scroll",
                                start: "30% center",
                                invalidateOnRefresh: !0
                            },
                            y: "-150%",
                            rotationY: 30,
                            rotationX: 60,
                            skew: 0,
                            ease: "none"
                        }))
                    }
                    onTouchMove(e) {
                        r.isDesktop && this.motionImage.move(e)
                    }
                    update() {
                        super.update(), r.isDesktop && this.motionImage.update()
                    }
                    addEventListeners() {
                        this.element.addEventListener("mousemove", this.onTouchMove.bind(this))
                    }
                }
                var n = e(3119),
                    W = e(9350);
                g.ZP.registerPlugin(W._, n.FB);
                class de extends x {
                    constructor() {
                        super({
                            id: "seminars",
                            element: '[data-template="seminars"]',
                            elements: {
                                motionImage: ".motion-image",
                                carouselHolder: ".g-drag__holder",
                                carouselWrapper: ".g-drag__wrapper",
                                carouselItem: ".g-drag__item"
                            }
                        }), this.mousepos = {
                            x: window.innerWidth / 2,
                            y: window.innerHeight / 2
                        }, this.mousepos = {
                            x: window.innerWidth / 2,
                            y: window.innerHeight / 2
                        }
                    }
                    create() {
                        super.create(), this.addEventListeners(), r.isDesktop && null != this.elements.motionImage && (null == this.elements.motionImage.length ? this.motionImage = new C({
                            element: this.element,
                            wrapper: this.element.querySelectorAll(".motion-image__wrapper")
                        }) : this.motionImage = w()(this.elements.motionImage, (e, t) => {
                            var i = e.querySelectorAll(".motion-image__wrapper");
                            return new C({
                                element: e,
                                wrapper: i
                            })
                        })), null != this.elements.carouselHolder && (this.counterCurrent = document.querySelector(".course__counter__current"), this.item = document.querySelectorAll(".g-drag__item"), this.itemfirstWidth = document.querySelector(".g-drag__item--0").clientWidth, this.onDragUpdate(this.item), this.cursorBg = document.getElementById("cursor-bg"), this.mydrag = "", this.snapMove = .17 * window.innerWidth + document.querySelector(".g-drag__item--0").clientWidth, this.snapMoves = [], this.item.forEach((e, t) => {
                            this.snapMoves.push(this.snapMove * t)
                        }), this.mydrag = W._.create(this.elements.carouselHolder, {
                            type: "scrollLeft",
                            zIndexBoost: !1,
                            maxDuration: 2,
                            minDuration: 1.2,
                            inertia: !0,
                            throwProps: !0,
                            edgeResistance: .75,
                            dragResistance: .4,
                            snap: this.snapMoves,
                            onThrowUpdate: e => {
                                this.onDragUpdate(this.item);
                                for (var t = 0; t < this.item.length; t += 1) this.item[t].getBoundingClientRect().x < window.innerWidth / 2 && (this.counterCurrent.innerHTML = t + 1)
                            },
                            onRelease: function() {},
                            onDrag: e => {
                                this.onDragUpdate(this.item)
                            }
                        }))
                    }
                    onResize() {
                        var e;
                        null != this.elements.carouselHolder && (e = window.innerWidth <= 500 ? .08 : .17, this.snapMove = window.innerWidth * e + document.querySelector(".g-drag__item--0").clientWidth, this.snapMoves = [], this.item.forEach((e, t) => {
                            this.snapMoves.push(this.snapMove * t)
                        }), this.mydrag[0].vars.snap = this.snapMoves)
                    }
                    onDragUpdate(e) {
                        if (null != this.elements.carouselHolder)
                            for (var t = 0; t < e.length; t += 1) {
                                var i = e[t].getBoundingClientRect();
                                i.x || i.left, i.width
                            }
                    }
                    onTouchDown(e) {}
                    onTouchUp(e) {}
                    onTouchMove(t) {
                        r.isDesktop && null != this.elements.motionImage && r.isDesktop && (null == this.elements.motionImage.length ? this.motionImage.move(t) : w()(this.motionImage, e => e.move(t)))
                    }
                    onWheel(e) {}
                    update() {
                        super.update(), r.isDesktop && null != this.elements.motionImage && (null == this.elements.motionImage.length ? this.motionImage.update() : w()(this.motionImage, e => e.update()))
                    }
                    addEventListeners() {
                        this.element.addEventListener("mousemove", this.onTouchMove.bind(this))
                    }
                }
                class me extends x {
                    constructor() {
                        super({
                            id: "brands",
                            element: '[data-template="brands"]',
                            elements: {
                                motionImage: ".motion-image",
                                marquee: ".marquee",
                                marquee_items: ".marquee__inner"
                            }
                        }), this.mousepos = {
                            x: window.innerWidth / 2,
                            y: window.innerHeight / 2
                        }, this.mousepos = {
                            x: window.innerWidth / 2,
                            y: window.innerHeight / 2
                        }
                    }
                    create() {
                        super.create(), this.addEventListeners(), null != this.elements.marquee && (null == this.elements.marquee.length ? (this.singleMarquee = new A({
                            element: document.body,
                            elements: {
                                list: this.elements.marquee,
                                items: this.elements.marquee_items
                            }
                        }), this.singleMarquee.enable()) : (this.marquees = w()(this.elements.marquee, (e, t) => {
                            var i = e.querySelectorAll(".marquee__inner");
                            return new A({
                                element: e,
                                index: t,
                                elements: {
                                    list: e,
                                    items: i
                                }
                            })
                        }), w()(this.marquees, e => e.enable()))), r.isDesktop && null != this.elements.motionImage && (null == this.elements.motionImage.length ? this.motionImage = new C({
                            element: this.element,
                            wrapper: this.element.querySelectorAll(".motion-image__wrapper")
                        }) : this.motionImage = w()(this.elements.motionImage, (e, t) => {
                            var i = e.querySelectorAll(".motion-image__wrapper");
                            return new C({
                                element: e,
                                wrapper: i
                            })
                        }))
                    }
                    onResize() {
                        null != this.elements.marquee && (null == this.elements.marquee.length ? this.singleMarquee.onResize() : w()(this.marquees, e => e.onResize()))
                    }
                    onTouchDown(e) {}
                    onTouchUp(e) {}
                    onTouchMove(t) {
                        r.isDesktop && null != this.elements.motionImage && r.isDesktop && (null == this.elements.motionImage.length ? this.motionImage.move(t) : w()(this.motionImage, e => e.move(t)))
                    }
                    onWheel(e) {}
                    update() {
                        super.update(), null != this.elements.marquee && (null == this.elements.marquee.length ? this.singleMarquee.update() : w()(this.marquees, e => e.update())), r.isDesktop && null != this.elements.motionImage && (null == this.elements.motionImage.length ? this.motionImage.update() : w()(this.motionImage, e => e.update()))
                    }
                    addEventListeners() {
                        this.element.addEventListener("mousemove", this.onTouchMove.bind(this))
                    }
                }
                class ue extends x {
                    constructor() {
                        super({
                            id: "perror",
                            element: '[data-template="perror"]',
                            elements: {
                                list: ".marquee",
                                items: ".marquee__inner"
                            }
                        })
                    }
                    create() {
                        super.create(), this.marquee = new A({
                            element: document.body,
                            elements: {
                                list: this.elements.list,
                                items: this.elements.items
                            }
                        }), this.marquee.enable()
                    }
                    onResize() {
                        this.marquee.onResize()
                    }
                    onTouchDown(e) {}
                    onTouchUp(e) {}
                    onTouchMove(e) {}
                    onWheel(e) {}
                    update() {
                        super.update(), this.marquee.update()
                    }
                }
                class pe extends x {
                    constructor() {
                        super({
                            id: "spage",
                            element: '[data-template="spage"]',
                            elements: {}
                        })
                    }
                    create() {
                        super.create()
                    }
                }
                class ge extends x {
                    constructor() {
                        super({
                            id: "spage",
                            element: '[data-template="sseminar"]',
                            elements: {
                                carouselHolder: ".g-drag__holder",
                                carouselWrapper: ".g-drag__wrapper",
                                carouselItem: ".g-drag__item",
                                list: ".marquee",
                                items: ".marquee__inner"
                            }
                        })
                    }
                    create() {
                        super.create(), this.addEventListeners(), this.elements.list && (this.marquee = new A({
                            element: document.body,
                            elements: {
                                list: this.elements.list,
                                items: this.elements.items
                            }
                        }), this.marquee.enable(), null != this.elements.carouselHolder) && (this.counterCurrent = document.querySelector(".course__counter__current"), this.item = document.querySelectorAll(".g-drag__item"), this.itemfirstWidth = document.querySelector(".g-drag__item--0").clientWidth, this.onDragUpdate(this.item), this.cursorBg = document.getElementById("cursor-bg"), this.mydrag = "", this.snapMove = .17 * window.innerWidth + document.querySelector(".g-drag__item--0").clientWidth, this.snapMoves = [], this.item.forEach((e, t) => {
                            this.snapMoves.push(this.snapMove * t)
                        }), this.mydrag = W._.create(this.elements.carouselHolder, {
                            type: "scrollLeft",
                            zIndexBoost: !1,
                            maxDuration: 2,
                            minDuration: 1.2,
                            inertia: !0,
                            throwProps: !0,
                            edgeResistance: .75,
                            dragResistance: .4,
                            snap: this.snapMoves,
                            onThrowUpdate: e => {
                                this.onDragUpdate(this.item);
                                for (var t = 0; t < this.item.length; t += 1) this.item[t].getBoundingClientRect().x < window.innerWidth / 2 && (console.log("ACTive " + t), this.counterCurrent.innerHTML = t + 1)
                            },
                            onRelease: function() {},
                            onDrag: e => {
                                this.onDragUpdate(this.item)
                            }
                        }))
                    }
                    onResize() {
                        var e;
                        null != this.elements.carouselHolder && (e = window.innerWidth <= 500 ? .08 : .17, this.snapMove = window.innerWidth * e + document.querySelector(".g-drag__item--0").clientWidth, this.snapMoves = [], this.item.forEach((e, t) => {
                            this.snapMoves.push(this.snapMove * t)
                        }), this.mydrag[0].vars.snap = this.snapMoves), this.elements.list && this.marquee.onResize()
                    }
                    onDragUpdate(e) {
                        if (null != this.elements.carouselHolder)
                            for (var t = 0; t < e.length; t += 1) {
                                var i = e[t].getBoundingClientRect();
                                i.x || i.left, i.width
                            }
                    }
                    onTouchDown(e) {}
                    onTouchUp(e) {}
                    onTouchMove(e) {}
                    onWheel(e) {}
                    update() {
                        super.update(), this.elements.list && this.marquee.update()
                    }
                    addEventListeners() {
                        this.element.addEventListener("mousemove", this.onTouchMove.bind(this))
                    }
                }
                class we extends x {
                    constructor() {
                        super({
                            id: "network",
                            element: '[data-template="network"]',
                            elements: {
                                filter_all_tab: ".network__filters__tab",
                                handler_filter_country: ".js-filter-country",
                                handler_filter_region: ".js-filter-region",
                                partners: ".js-partners",
                                partner: ".js-partner-hanlder",
                                partner_box: ".network__partner__box"
                            }
                        })
                    }
                    create(e) {
                        super.create(), this.loco = e, console.log(this.loco), l()(this.elements.partner, (i, e) => {
                            i.addEventListener("click", e => {
                                var t = document.getElementById(i.dataset.id);
                                l()(this.elements.partner, (e, t) => {
                                    e.classList.remove("active")
                                }), t.classList.contains("active") ? t.classList.remove("active") : (i.classList.add("active"), l()(this.elements.partner_box, (e, t) => {
                                    e.classList.remove("active")
                                }), t.classList.add("active")), this.loco.update(), u.Z.refresh()
                            })
                        }), l()(this.elements.handler_filter_country, (t, e) => {
                            t.addEventListener("click", e => {
                                l()(this.elements.handler_filter_country, (e, t) => {
                                    e.classList.remove("active")
                                }), l()(this.elements.partners, (e, t) => {
                                    e.classList.add("hidden")
                                }), 0 == t.dataset.id ? l()(this.elements.partners, (e, t) => {
                                    e.classList.remove("hidden")
                                }) : l()(document.querySelectorAll('[data-parent="' + t.dataset.id + '"]'), (e, t) => {
                                    console.log(e), e.classList.remove("hidden")
                                }), t.classList.add("active"), a.ZP.to(this.elements.filter_all_tab, {
                                    autoAlpha: 0,
                                    duration: .7,
                                    ease: h.ease1
                                }), a.ZP.to(document.getElementById("tab-filter-" + t.dataset.id), {
                                    autoAlpha: 1,
                                    duration: .7,
                                    ease: h.ease1
                                }), l()(this.elements.handler_filter_region, (e, t) => {
                                    e.classList.contains("js-filter-region--parent") ? e.classList.add("active") : e.classList.remove("active")
                                }), this.loco.update(), u.Z.refresh()
                            }), l()(this.elements.handler_filter_region, (t, e) => {
                                t.addEventListener("click", e => {
                                    l()(this.elements.handler_filter_region, (e, t) => {
                                        e.classList.remove("active")
                                    }), l()(this.elements.partners, (e, t) => {
                                        e.classList.add("hidden")
                                    }), t.classList.contains("js-filter-region--parent") ? l()(document.querySelectorAll('[data-parent="' + t.dataset.id + '"]'), (e, t) => {
                                        e.classList.remove("hidden")
                                    }) : l()(document.querySelectorAll('[data-child="' + t.dataset.id + '"]'), (e, t) => {
                                        console.log(e), e.classList.remove("hidden")
                                    }), t.classList.add("active"), this.loco.update(), u.Z.refresh()
                                })
                            })
                        })
                    }
                    onResize() {}
                }
                class be extends x {
                    constructor() {
                        super({
                            id: "flipBook",
                            element: '[data-template="flipBook"]',
                            elements: {}
                        })
                    }
                    create() {
                        super.create()
                    }
                }
                var t = e(6621),
                    O = e.n(t),
                    n = e(2273),
                    ve = e.n(n),
                    fe = class {
                        constructor() {
                            this.cursor = {
                                position: {
                                    x: 0,
                                    y: 0
                                }
                            }, this.mouse = {
                                x: 0,
                                y: 0
                            }
                        }
                        onPreloadComplete() {
                            r.isDesktop && (this.element = document.getElementById("cursor"), this.bg = document.getElementById("cursor-bg"), this.links = document.querySelectorAll("[data-hover]"), this.links_content = document.querySelectorAll(".js-content a"), this.cursorTextWrapper = document.querySelectorAll("[data-cursor]"), this.bigCursorEventListeners(), this.addLinksEventListeners())
                        }
                        bigCursorEventListeners() {
                            r.isDesktop && this.cursorTextWrapper.forEach(e => {
                                e.addEventListener("mouseenter", this.onTouchEnterBigCursor.bind(this, e)), e.addEventListener("mouseleave", this.onTouchLeaveBigCursor.bind(this, e))
                            })
                        }
                        addLinksEventListeners() {
                            r.isDesktop && (this.links_content.forEach(e => {
                                e.addEventListener("mouseenter", this.onTouchEnter.bind(this, e)), e.addEventListener("mouseleave", this.onTouchLeave.bind(this, e))
                            }), this.links.forEach(e => {
                                e.addEventListener("mouseenter", this.onTouchEnter.bind(this, e)), e.addEventListener("mouseleave", this.onTouchLeave.bind(this, e))
                            }))
                        }
                        onTouchMove({
                            x: e,
                            y: t
                        }) {
                            r.isDesktop && (this.mouse.x = e, this.mouse.y = t)
                        }
                        onTouchEnterBigCursor(e) {
                            r.isDesktop && (e = e.getAttribute("data-cursor-title"), e = document.getElementById(e), a.ZP.to(e, {
                                autoAlpha: 1,
                                duration: .5,
                                ease: "power3.inOut"
                            }), a.ZP.to(this.bg, {
                                scale: 15,
                                duration: .5,
                                ease: "power3.inOut",
                                force3D: !1
                            }))
                        }
                        onTouchLeaveBigCursor(e) {
                            r.isDesktop && (e = e.getAttribute("data-cursor-title"), e = document.getElementById(e), a.ZP.to(e, {
                                autoAlpha: 0,
                                duration: .5,
                                ease: "power3.inOut"
                            }), a.ZP.to(this.bg, {
                                scale: 1,
                                duration: .5,
                                ease: "power3.inOut",
                                force3D: !1
                            }))
                        }
                        onTouchEnter(e) {
                            r.isDesktop && a.ZP.to(this.bg, {
                                scale: 0,
                                duration: .5,
                                ease: "power3.inOut",
                                force3D: !1
                            })
                        }
                        onTouchLeave(e) {
                            r.isDesktop && a.ZP.to(this.bg, {
                                scale: 1,
                                duration: .5,
                                ease: "power3.inOut",
                                force3D: !1
                            })
                        }
                        update() {
                            var e, t;
                            r.isDesktop && (e = this.mouse.x, t = this.mouse.y, this.cursor.position.x = k(this.cursor.position.x, e, .1), this.cursor.position.y = k(this.cursor.position.y, t, .1), this.element.style[ve()("transform")] = "translate3d(" + this.cursor.position.x + "px, " + this.cursor.position.y + "px, 0)")
                        }
                    };
                class ye extends o {
                    constructor() {
                        super({
                            element: ".preloader",
                            elements: {
                                number: ".preloader__number",
                                images: document.querySelectorAll("img"),
                                videos: document.querySelectorAll("video"),
                                progress: ".preloader__proggress__line",
                                text: ".preloader__text"
                            }
                        }), this.lines = [];
                        var e = this.elements.text;
                        y({
                            element: e
                        }), y({
                            element: e
                        }), this.lines.push(...e.querySelectorAll("span span")), this.length = 0, this.createLoader()
                    }
                    createLoader() {
                        if (document.querySelector("html").classList.add("preloading"), a.ZP.to(this.elements.number, {
                                alpha: 1,
                                duration: 1.2,
                                ease: h.ease4,
                                y: "0%",
                                force3D: !0
                            }, ".35"), a.ZP.set(this.elements.text, {
                                autoAlpha: 1
                            }, "0"), a.ZP.to(this.lines, {
                                duration: 1,
                                y: "0%",
                                force3D: !0,
                                stagger: {
                                    each: .1
                                },
                                ease: h.ease1
                            }, "0.45"), void 0 !== this.elements.images && 0 === this.elements.images.length) {
                            const t = new window.Image;
                            t.crossOrigin = "anonymous", t.src = templateURL + "images/lazy.gif", t.onload = e => {
                                this.onAssetLoaded(t)
                            }
                        } else this.elements.images.forEach(t => {
                            const i = new window.Image;
                            i.src = t.dataset.src, "" == t.src ? i.src = t.dataset.src : null == t.getAttribute("data-src") ? i.src = t.src : i.src = t.getAttribute("data-src"), i.onload = e => {
                                t = i, this.onAssetLoaded(t)
                            }
                        })
                    }
                    onAssetLoaded(e) {
                        this.length += 1;
                        var t = this.length / this.elements.images.length;
                        Math.round(100 * t);
                        1 != t && 0 != isFinite(t) || this.onLoaded(e), this.animateIn = a.ZP.timeline(), this.animateIn.to(this.elements.progress, {
                            duration: 3,
                            scaleX: t,
                            ease: "Circ.easeInOut"
                        }, "0"), this.animateIn.to(this.elements.number, {
                            alpha: 1,
                            duration: 1,
                            ease: h.ease4,
                            y: 0
                        }, "0");
                        const i = new(O())({
                                el: this.elements.number,
                                format: "d",
                                value: 1988,
                                duration: 3e3
                            }),
                            s = this.elements.number.getAttribute("data-current-year");
                        setTimeout(() => i.update(s), 1e3)
                    }
                    onLoaded(t) {
                        return new Promise(e => {
                            this.emit("completed"), this.animateOut = a.ZP.timeline({
                                delay: 3.5
                            }), this.animateOut.to(this.elements.number, {
                                autoAlpha: 0,
                                duration: .8,
                                ease: "Power2.easeIn",
                                yPercent: -100
                            }, "0"), this.animateOut.to(this.elements.text, {
                                autoAlpha: 0,
                                duration: 1,
                                ease: "back.inOut"
                            }, "0"), this.animateOut.to(this.elements.progress, {
                                scaleX: 0,
                                transformOrigin: "top right",
                                duration: 1,
                                ease: h.ease1
                            }, "0"), this.animateOut.to(this.lines, {
                                duration: 1,
                                y: "-100%",
                                stagger: {
                                    each: .1
                                },
                                ease: h.ease1
                            }, "0"), this.animateOut.to(this.element, {
                                scaleY: 0,
                                duration: 1.4,
                                transformOrigin: "top left",
                                ease: h.ease3,
                                onStart: () => {
                                    document.querySelector("html").classList.remove("preloading")
                                }
                            }, "1"), this.animateOut.call(e => {
                                this.destroy(t)
                            })
                        })
                    }
                    destroy(e) {
                        this.element.parentNode.removeChild(this.element)
                    }
                }
                var _e = class {
                    constructor() {
                        this.element = document.createElement("canvas"), this.element.className = "curtain", this.element.height = window.innerHeight / 2, this.element.width = window.innerWidth / 2, this.cntxt = this.element.getContext("2d"), this.progress = 0, document.body.appendChild(this.element)
                    }
                    show({
                        color: e
                    }) {
                        return this.color = e, new Promise(e => {
                            a.ZP.set(this.element, {
                                rotation: 0
                            }), a.ZP.to(this, {
                                duration: 1.2,
                                ease: "expo.inOut",
                                onComplete: e,
                                onUpdate: this.onUpdate.bind(this),
                                progress: 1
                            })
                        })
                    }
                    hide() {
                        return new Promise(e => {
                            a.ZP.set(this.element, {
                                rotation: 180
                            }), a.ZP.to(this, {
                                ease: "expo.inOut",
                                duration: 1.2,
                                onComplete: e,
                                onUpdate: this.onUpdate.bind(this),
                                progress: 0
                            })
                        })
                    }
                    onUpdate() {
                        this.cntxt.clearRect(0, 0, this.element.width, this.element.height), this.cntxt.save(), this.cntxt.beginPath(), this.tab = window.innerWidth < 768 ? 20 : 40, this.ws = Math.ceil(this.element.width / this.tab), this.cntxt.moveTo(this.element.width, this.element.height), this.cntxt.lineTo(0, this.element.height);
                        var t = (1 - this.progress) * this.element.height,
                            i = 250 * Math.sin(this.progress * Math.PI);
                        this.cntxt.lineTo(0, t);
                        for (let e = 0; e <= this.ws; e++) {
                            var s = this.tab * e,
                                n = t - Math.sin(s / this.element.width * Math.PI) * i;
                            this.cntxt.lineTo(s, n)
                        }
                        this.cntxt.fillStyle = this.color, this.cntxt.fill(), this.cntxt.restore()
                    }
                    onResize() {
                        this.element.height = window.innerHeight, this.element.width = window.innerWidth
                    }
                };
                new class {
                    constructor() {
                        this.mouse = {
                            x: 0,
                            y: 0
                        }, this.locoscroll = new D, this.createContent(), this.createPreloader(), this.lazyLoad = this.vanillaLazy(), this.lazyLoadHorizontal = this.vanillaLazyHorizontal(), this.createTransition(), this.createNavigation(), this.createDropDownMenu(), r.isDesktop && this.createCursor(), this.createModal(), this.createPages(this.locoscroll), this.addEventListeners(), this.addLinkListeners(), this.onResize(), this.update(), this.start_orientation = "", this.device = device, document.querySelector("body").classList.add("loaded"), this.odometer(this.locoscroll)
                    }
                    createContent() {
                        this.screenSize = document.querySelector(".test"), this.content = document.querySelector(".main-content"), this.template = this.content.getAttribute("data-template")
                    }
                    createPreloader() {
                        this.preloader = new ye, this.preloader.once("completed", this.onPreloaded.bind(this))
                    }
                    updateLocoScroll(t) {
                        a.ZP.registerPlugin(u.Z), t.on("scroll", u.Z.update), t.on("scroll", e => {
                            50 < e.scroll.y ? document.querySelector("body").classList.add("scrolled") : document.querySelector("body").classList.remove("scrolled")
                        }), u.Z.scrollerProxy(".smooth-scroll", {
                            scrollTop(e) {
                                return arguments.length ? t.scrollTo(e, 0, 0) : t.scroll.instance.scroll.y
                            },
                            getBoundingClientRect() {
                                return {
                                    top: 0,
                                    left: 0,
                                    width: window.innerWidth,
                                    height: window.innerHeight
                                }
                            },
                            pinType: document.querySelector(".smooth-scroll").style.transform ? "transform" : "fixed"
                        }), u.Z.addEventListener("refresh", () => t.update()), u.Z.refresh()
                    }
                    vanillaLazy() {
                        return new H
                    }
                    vanillaLazyHorizontal() {
                        return new z
                    }
                    createTransition() {
                        this.transition = new _e
                    }
                    createNavigation() {
                        this.navigation = new c({
                            template: this.template
                        })
                    }
                    createDropDownMenu() {
                        this.dropDownMenu = new d({
                            template: this.template
                        })
                    }
                    createCursor() {
                        this.cursor = new fe, this.cursor.onPreloadComplete()
                    }
                    createModal() {
                        this.modal = new m, this.modal.onPreloadComplete()
                    }
                    createPages() {
                        this.pages = {
                            about: new Y,
                            aboutcards: new Q,
                            brands: new me,
                            careers: new J,
                            contact: new ee,
                            ethos: new ie,
                            governance: new se,
                            home: new re,
                            leadership: new ae({
                                scroll: this.locoscroll
                            }),
                            members: new le,
                            milestones: new he,
                            news: new ce,
                            flipBook: new be,
                            perror: new ue,
                            report: new I,
                            report: new I,
                            seminars: new de,
                            spage: new pe,
                            sseminar: new ge,
                            network: new we({
                                scroll: this.locoscroll
                            })
                        }, this.page = this.pages[this.template], this.page.create(this.locoscroll)
                    }
                    onResize() {
                        this.orientation = window.orientation, this.height = window.innerHeight, this.width = window.innerWidth, this.ori = this.getOrientation(), this.page && this.page.onResize && this.page.onResize(this.locoscroll), this.navigation.onResize(), this.transition.onResize(), null == this.start_orientation && (this.start_orientation = this.orientation), "mobile" != device && "tablet" != device || (this.start_orientation != this.orientation ? (this.start_orientation = this.orientation, u.Z.refresh()) : u.Z.config({
                            autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
                        })), this.context = getComputedStyle(document.documentElement).getPropertyValue("--context");
                        var e = .01 * window.innerHeight;
                        document.documentElement.style.setProperty("--vh", e + "px")
                    }
                    odometer(e) {
                        if (document.getElementById("odometer-switcher")) {
                            const i = document.querySelector("#odometer-switcher");
                            var t = document.querySelectorAll("[data-title]");
                            new(O())({
                                el: i,
                                format: "d",
                                value: i.getAttribute("data-year"),
                                duration: 1200
                            });
                            l()(t, e => {
                                const t = e.getAttribute("data-title");
                                e.getAttribute("data-next");
                                this.timelineodometer = a.ZP.timeline({
                                    scrollTrigger: {
                                        trigger: e,
                                        start: "top 60%",
                                        end: "bottom 40%",
                                        scroller: ".smooth-scroll",
                                        onEnter: function() {
                                            i.innerHTML = t
                                        },
                                        onEnterBack: function() {
                                            i.innerHTML = t
                                        },
                                        onLeaveBack: function() {
                                            i.innerHTML = t
                                        }
                                    },
                                    ease: "none"
                                })
                            })
                        }
                    }
                    getOrientation() {
                        return window.innerWidth > window.innerHeight ? "Landscape" : "Portrait"
                    }
                    onPreloaded() {
                        setTimeout(() => {
                            this.page.createAnimations(this.locoscroll), this.page.show(this.locoscroll)
                        }, 3800)
                    }
                    onPopState() {
                        this.onChange({
                            url: window.location.pathname,
                            push: !1
                        })
                    }
                    async onChange({
                        url: e,
                        push: t = !0,
                        link: i
                    }) {
                        var s, n;
                        await this.page.hide(this.navigation), await this.transition.show({
                            color: this.page.element.getAttribute("data-color")
                        }), this.locoscroll.destroy(), this.navigation.onChange(), this.header = document.querySelector(".header"), this.header.classList.contains("is-active") && (s = document.querySelectorAll(".is-active"), l()(s, e => {
                            e.classList.remove("is-active")
                        })), u.Z.getAll().forEach(e => e.kill()), this.locoscroll.init();
                        const o = await window.fetch(e);
                        200 === o.status ? (s = await o.text(), n = document.createElement("div"), t && window.history.pushState({}, "", e), n.innerHTML = s, t = n.querySelector(".main-content"), n = (e = (new DOMParser).parseFromString(s, "text/html")).querySelector("body"), s = e.querySelector("title"), document.body.className = n.className, document.title = s.textContent, this.template = t.getAttribute("data-template"), this.background = t.getAttribute("data-background"), this.content.setAttribute("data-template", this.template), this.content.setAttribute("data-background", this.background), this.content.innerHTML = t.innerHTML, document.title = e.title, n = e.querySelector("html").lang, s = e.querySelector("link[hreflang='el']").getAttribute("href"), t = e.querySelector("link[hreflang='en']").getAttribute("href"), document.getElementById("header-lang").href = "en" == n ? s : t, this.page = this.pages[this.template], this.page.create(this.locoscroll), this.updateLocoScroll(this.locoscroll), this.onResize(this.locoscroll), this.page.show(), this.page.createAnimations(this.locoscroll), document.querySelector("body").classList.add("loaded"), this.lazyLoad.update(), this.lazyLoadHorizontal.update(), r.isDesktop && this.cursor.onPreloadComplete(), this.modal.onPreloadComplete(), this.odometer(this.locoscroll), e = document.querySelectorAll(".menu-item"), n = document.querySelectorAll(".current-menu-parent"), null != i && i.classList.contains("disable") && i.classList.remove("disable"), l()(n, e => {
                            e.classList.remove("current-menu-ancestor"), e.classList.remove("current-menu-parent"), e.classList.remove("menu-item-has-children")
                        }), l()(e, e => {
                            e.classList.remove("current_page_item"), e.classList.remove("current-menu-item"), e.classList.remove("current-menu-ancestor"), e.classList.remove("current-menu-parent"), e.classList.remove("menu-item-has-children"), e.querySelector(".menu-link").getAttribute("href") == o.url && (e.classList.add("current_page_item"), e.classList.add("current-menu-item"), (e = e.closest(".main-item")).classList.add("current-menu-ancestor"), e.classList.add("current-menu-parent"), e.classList.add("menu-item-has-children"))
                        }), u.Z.getAll().forEach(e => e.refresh()), this.addLinkListeners(), this.transition.hide().then()) : console.log("Error", o)
                    }
                    onWheel(e) {
                        this.page && this.page.onWheel && this.page.onWheel(e)
                    }
                    onTouchMove(e) {
                        this.mouse.x = (e.touches ? e.touches[0] : e).clientX, this.mouse.y = (e.touches ? e.touches[0] : e).clientY, r.isDesktop && this.cursor && this.cursor.onTouchMove(this.mouse)
                    }
                    update() {
                        this.page && this.page.update && this.page.update(this.locoscroll), r.isDesktop && this.cursor && this.cursor.update(), this.frame = window.requestAnimationFrame(this.update.bind(this))
                    }
                    addEventListeners() {
                        this.locoscroll.on("scroll", e => {
                            this.onWheel(this.locoscroll)
                        }), window.addEventListener("mousemove", this.onTouchMove.bind(this), {
                            passive: !1
                        }), window.addEventListener("touchmove", this.onTouchMove.bind(this), {
                            passive: !1
                        }), window.addEventListener("popstate", this.onPopState.bind(this)), window.addEventListener("resize", this.onResize.bind(this))
                    }
                    addLinkListeners() {
                        var e = document.querySelectorAll("a");
                        if (l()(e, t => {
                                t.onclick = e => {
                                    "_blank" != t.getAttribute("target") && null == t.getAttribute("data-external") && (e.preventDefault(), e = t["href"], t.classList.add("disable"), this.onChange({
                                        url: e,
                                        link: t
                                    }))
                                }
                            }), 0 < document.querySelectorAll(".scroll-to").length && l()(document.querySelectorAll(".scroll-to"), i => {
                                i.addEventListener("click", () => {
                                    var e = i.getAttribute("data-target"),
                                        t = i.getAttribute("data-offset");
                                    this.locoscroll.scrollTo(e, {
                                        offset: -t,
                                        duration: 2e3,
                                        easing: [.87, 0, .13, 1]
                                    })
                                })
                            }), document.getElementById("js-scroll-to")) {
                            const t = document.getElementById("js-scroll-to");
                            t.addEventListener("click", () => {
                                var e = t.getAttribute("data-target");
                                this.locoscroll.scrollTo("#" + e, {
                                    duration: 1400,
                                    easing: [.58, .01, .16, 1]
                                })
                            })
                        }
                    }
                }
            },
            6621: function(f, y) {
                var _;
                ! function() {
                    var h, s, c, d, e, r, l, S, n, m, u, o, p, i, g, M, a, t, w, b = [].slice;

                    function v(e) {
                        var t, i, s, n, o, r, a, l = this;
                        if (this.options = e, this.el = this.options.el, null != this.el.odometer) return this.el.odometer;
                        for (t in this.el.odometer = this, r = v.options) s = r[t], null == this.options[t] && (this.options[t] = s);
                        null == (e = this.options).duration && (e.duration = h), this.MAX_VALUES = this.options.duration / d / c | 0, this.resetFormat(), this.value = this.cleanValue(null != (e = this.options.value) ? e : ""), this.renderInside(), this.render();
                        try {
                            for (n = 0, o = (a = ["innerHTML", "innerText", "textContent"]).length; n < o; n++) i = a[n], null != this.el[i] && ! function(t) {
                                Object.defineProperty(l.el, t, {
                                    get: function() {
                                        var e;
                                        return "innerHTML" === t ? l.inside.outerHTML : null != (e = l.inside.innerText) ? e : l.inside.textContent
                                    },
                                    set: function(e) {
                                        return l.update(e)
                                    }
                                })
                            }(i)
                        } catch (e) {
                            this.watchForMutations()
                        }
                    }
                    s = /^\(?([^)]*)\)?(?:(.)(d+))?$/, h = 2e3, c = 2, d = 1e3 / 30, w = document.createElement("div").style, l = null != w.transition || null != w.webkitTransition || null != w.mozTransition || null != w.oTransition, p = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame || window.msRequestAnimationFrame, e = window.MutationObserver || window.WebKitMutationObserver || window.MozMutationObserver, n = function(e) {
                        var t = document.createElement("div");
                        return t.innerHTML = e, t.children[0]
                    }, o = function(e, t) {
                        return e.className = e.className.replace(new RegExp("(^| )" + t.split(" ").join("|") + "( |$)", "gi"), " ")
                    }, S = function(e, t) {
                        return o(e, t), e.className += " " + t
                    }, g = function(e, t) {
                        var i;
                        if (null != document.createEvent) return (i = document.createEvent("HTMLEvents")).initEvent(t, !0, !0), e.dispatchEvent(i)
                    }, u = function() {
                        var e;
                        return null != (e = null != (e = window.performance) && "function" == typeof e.now ? e.now() : void 0) ? e : +new Date
                    }, i = function(e, t) {
                        return (t = null == t ? 0 : t) ? (e = e * Math.pow(10, t) + .5, (e = Math.floor(e)) / Math.pow(10, t)) : Math.round(e)
                    }, M = function(e) {
                        return e < 0 ? Math.ceil(e) : Math.floor(e)
                    }, a = !(m = function(e) {
                        return e - i(e)
                    }), (w = function() {
                        var e, t, i, s, n;
                        if (!a && null != window.jQuery) {
                            for (a = !0, n = [], t = 0, i = (s = ["html", "text"]).length; t < i; t++) e = s[t], n.push(function() {
                                var i = window.jQuery.fn[e];
                                return window.jQuery.fn[e] = function(e) {
                                    var t;
                                    return null == e || null == (null != (t = this[0]) ? t.odometer : void 0) ? i.apply(this, arguments) : this[0].odometer.update(e)
                                }
                            }());
                            return n
                        }
                    })(), setTimeout(w, 0), v.prototype.renderInside = function() {
                        return this.inside = document.createElement("div"), this.inside.className = "odometer-inside", this.el.innerHTML = "", this.el.appendChild(this.inside)
                    }, v.prototype.watchForMutations = function() {
                        var i = this;
                        if (null != e) try {
                            return null == this.observer && (this.observer = new e(function(e) {
                                var t = i.el.innerText;
                                return i.renderInside(), i.render(i.value), i.update(t)
                            })), this.watchMutations = !0, this.startWatchingMutations()
                        } catch (e) {}
                    }, v.prototype.startWatchingMutations = function() {
                        if (this.watchMutations) return this.observer.observe(this.el, {
                            childList: !0
                        })
                    }, v.prototype.stopWatchingMutations = function() {
                        var e;
                        return null != (e = this.observer) ? e.disconnect() : void 0
                    }, v.prototype.cleanValue = function(e) {
                        var t;
                        return "string" == typeof e && (e = (e = (e = e.replace(null != (t = this.format.radix) ? t : ".", "<radix>")).replace(/[.,]/g, "")).replace("<radix>", "."), e = parseFloat(e, 10) || 0), i(e, this.format.precision)
                    }, v.prototype.bindTransitionEnd = function() {
                        var e, t, i, s, n, o, r = this;
                        if (!this.transitionEndBound) {
                            for (this.transitionEndBound = !0, t = !1, o = [], i = 0, s = (n = "transitionend webkitTransitionEnd oTransitionEnd otransitionend MSTransitionEnd".split(" ")).length; i < s; i++) e = n[i], o.push(this.el.addEventListener(e, function() {
                                return t || (t = !0, setTimeout(function() {
                                    return r.render(), t = !1, g(r.el, "odometerdone")
                                }, 0)), !0
                            }, !1));
                            return o
                        }
                    }, v.prototype.resetFormat = function() {
                        var e, t, i = null != (i = this.options.format) ? i : "(,ddd).dd";
                        if (i = s.exec(i = i || "d")) return t = (i = i.slice(1, 4))[0], e = i[1], i = (null != (i = i[2]) ? i.length : void 0) || 0, this.format = {
                            repeating: t,
                            radix: e,
                            precision: i
                        };
                        throw new Error("Odometer: Unparsable digit format")
                    }, v.prototype.render = function(e) {
                        var t, i, s, n, o, r, a;
                        for (null == e && (e = this.value), this.stopWatchingMutations(), this.resetFormat(), this.inside.innerHTML = "", o = this.options.theme, n = [], r = 0, a = (t = this.el.className.split(" ")).length; r < a; r++)(i = t[r]).length && ((s = /^odometer-theme-(.+)$/.exec(i)) ? o = s[1] : /^odometer(-|$)/.test(i) || n.push(i));
                        return n.push("odometer"), l || n.push("odometer-no-transitions"), n.push(o ? "odometer-theme-" + o : "odometer-auto-theme"), this.el.className = n.join(" "), this.ribbons = {}, this.formatDigits(e), this.startWatchingMutations()
                    }, v.prototype.formatDigits = function(e) {
                        var t, i, s, n, o, r, a, l, h;
                        if (this.digits = [], this.options.formatFunction)
                            for (n = 0, r = (l = this.options.formatFunction(e).split("").reverse()).length; n < r; n++)(i = l[n]).match(/0-9/) ? ((t = this.renderDigit()).querySelector(".odometer-value").innerHTML = i, this.digits.push(t), this.insertDigit(t)) : this.addSpacer(i);
                        else
                            for (s = !this.format.precision || !m(e) || !1, o = 0, a = (h = e.toString().split("").reverse()).length; o < a; o++) t = h[o], this.addDigit(t, s = "." === t ? !0 : s)
                    }, v.prototype.update = function(e) {
                        var t, i = this;
                        if (t = (e = this.cleanValue(e)) - this.value) return o(this.el, "odometer-animating-up odometer-animating-down odometer-animating"), S(this.el, 0 < t ? "odometer-animating-up" : "odometer-animating-down"), this.stopWatchingMutations(), this.animate(e), this.startWatchingMutations(), setTimeout(function() {
                            return i.el.offsetHeight, S(i.el, "odometer-animating")
                        }, 0), this.value = e
                    }, v.prototype.renderDigit = function() {
                        return n('<span class="odometer-digit"><span class="odometer-digit-spacer">8</span><span class="odometer-digit-inner"><span class="odometer-ribbon"><span class="odometer-ribbon-inner"><span class="odometer-value"></span></span></span></span></span>')
                    }, v.prototype.insertDigit = function(e, t) {
                        return null != t ? this.inside.insertBefore(e, t) : this.inside.children.length ? this.inside.insertBefore(e, this.inside.children[0]) : this.inside.appendChild(e)
                    }, v.prototype.addSpacer = function(e, t, i) {
                        var s = n('<span class="odometer-formatting-mark"></span>');
                        return s.innerHTML = e, i && S(s, i), this.insertDigit(s, t)
                    }, v.prototype.addDigit = function(e, t) {
                        var i, s, n;
                        if (null == t && (t = !0), "-" === e) return this.addSpacer(e, null, "odometer-negation-mark");
                        if ("." === e) return this.addSpacer(null != (n = this.format.radix) ? n : ".", null, "odometer-radix-mark");
                        if (t)
                            for (s = !1;;) {
                                if (!this.format.repeating.length) {
                                    if (s) throw new Error("Bad odometer format without digits");
                                    this.resetFormat(), s = !0
                                }
                                if (i = this.format.repeating[this.format.repeating.length - 1], this.format.repeating = this.format.repeating.substring(0, this.format.repeating.length - 1), "d" === i) break;
                                this.addSpacer(i)
                            }
                        return (n = this.renderDigit()).querySelector(".odometer-value").innerHTML = e, this.digits.push(n), this.insertDigit(n)
                    }, v.prototype.animate = function(e) {
                        return l && "count" !== this.options.animation ? this.animateSlide(e) : this.animateCount(e)
                    }, v.prototype.animateCount = function(t) {
                        var i, s, n, o, r, a = this;
                        if (s = +t - this.value) return o = n = u(), i = this.value, (r = function() {
                            var e;
                            if (!(u() - o > a.options.duration)) return 50 < (e = u() - n) && (n = u(), e = e / a.options.duration, i += s * e, a.render(Math.round(i))), null != p ? p(r) : setTimeout(r, 50);
                            a.value = t, a.render(), g(a.el, "odometerdone")
                        })()
                    }, v.prototype.getDigitCount = function() {
                        for (var e, t, i, s = 1 <= arguments.length ? b.call(arguments, 0) : [], n = i = 0, o = s.length; i < o; n = ++i) t = s[n], s[n] = Math.abs(t);
                        return e = Math.max.apply(Math, s), Math.ceil(Math.log(e + 1) / Math.log(10))
                    }, v.prototype.getFractionalDigitCount = function() {
                        for (var e, t, i = 1 <= arguments.length ? b.call(arguments, 0) : [], s = /^\-?\d*\.(\d*?)0*$/, n = t = 0, o = i.length; t < o; n = ++t) e = i[n], i[n] = e.toString(), e = s.exec(i[n]), i[n] = null == e ? 0 : e[1].length;
                        return Math.max.apply(Math, i)
                    }, v.prototype.resetDigits = function() {
                        return this.digits = [], this.ribbons = [], this.inside.innerHTML = "", this.resetFormat()
                    }, v.prototype.animateSlide = function(e) {
                        var t, i, s, n, o, r, a, l, h, c, d, m, u, p, g, w, b, v, f, y, _, x, L, T, k, E = this.value,
                            q = this.getFractionalDigitCount(E, e);
                        if (q && (e *= Math.pow(10, q), E *= Math.pow(10, q)), s = e - E) {
                            for (this.bindTransitionEnd(), n = this.getDigitCount(E, e), o = [], c = b = t = 0; 0 <= n ? b < n : n < b; c = 0 <= n ? ++b : --b) {
                                if (g = M(E / Math.pow(10, n - c - 1)), r = (a = M(e / Math.pow(10, n - c - 1))) - g, Math.abs(r) > this.MAX_VALUES) {
                                    for (h = [], d = r / (this.MAX_VALUES + this.MAX_VALUES * t * .5), i = g; 0 < r && i < a || r < 0 && a < i;) h.push(Math.round(i)), i += d;
                                    h[h.length - 1] !== a && h.push(a), t++
                                } else h = function() {
                                    k = [];
                                    for (var e = g; g <= a ? e <= a : a <= e; g <= a ? e++ : e--) k.push(e);
                                    return k
                                }.apply(this);
                                for (c = v = 0, y = h.length; v < y; c = ++v) l = h[c], h[c] = Math.abs(l % 10);
                                o.push(h)
                            }
                            for (this.resetDigits(), c = f = 0, _ = (T = o.reverse()).length; f < _; c = ++f)
                                for (h = T[c], this.digits[c] || this.addDigit(" ", q <= c), null == (w = this.ribbons)[c] && (w[c] = this.digits[c].querySelector(".odometer-ribbon-inner")), this.ribbons[c].innerHTML = "", x = (h = s < (m = L = 0) ? h.reverse() : h).length; L < x; m = ++L) l = h[m], (p = document.createElement("div")).className = "odometer-value", p.innerHTML = l, this.ribbons[c].appendChild(p), m === h.length - 1 && S(p, "odometer-last-value"), 0 === m && S(p, "odometer-first-value");
                            return g < 0 && this.addDigit("-"), null != (u = this.inside.querySelector(".odometer-radix-mark")) && u.parent.removeChild(u), q ? this.addSpacer(this.format.radix, this.digits[q - 1], "odometer-radix-mark") : void 0
                        }
                    }, (r = v).options = null != (w = window.odometerOptions) ? w : {}, setTimeout(function() {
                        var e, t, i, s, n;
                        if (window.odometerOptions) {
                            for (e in n = [], s = window.odometerOptions) t = s[e], n.push(null != (i = r.options)[e] ? (i = r.options)[e] : i[e] = t);
                            return n
                        }
                    }, 0), r.init = function() {
                        var e, t, i, s, n, o;
                        if (null != document.querySelectorAll) {
                            for (o = [], i = 0, s = (t = document.querySelectorAll(r.options.selector || ".odometer")).length; i < s; i++) e = t[i], o.push(e.odometer = new r({
                                el: e,
                                value: null != (n = e.innerText) ? n : e.textContent
                            }));
                            return o
                        }
                    }, null != (null != (w = document.documentElement) ? w.doScroll : void 0) && null != document.createEventObject ? (t = document.onreadystatechange, document.onreadystatechange = function() {
                        return "complete" === document.readyState && !1 !== r.options.auto && r.init(), null != t ? t.apply(this, arguments) : void 0
                    }) : document.addEventListener("DOMContentLoaded", function() {
                        if (!1 !== r.options.auto) return r.init()
                    }, !1), void 0 !== (_ = function() {
                        return r
                    }.apply(y, [])) && (f.exports = _)
                }.call(this)
            },
            2273: function(e) {
                var n = "undefined" != typeof document ? document.createElement("p").style : {},
                    o = ["O", "ms", "Moz", "Webkit"],
                    t = /([A-Z])/g,
                    i = {};

                function s(e) {
                    if (e = e.replace(/-([a-z])/g, function(e, t) {
                            return t.toUpperCase()
                        }), void 0 === n[e])
                        for (var t = e.charAt(0).toUpperCase() + e.slice(1), i = o.length; i--;) {
                            var s = o[i] + t;
                            if (void 0 !== n[s]) return s
                        }
                    return e
                }
                e.exports = function(e) {
                    return e in i ? i[e] : i[e] = s(e)
                }, e.exports.dash = function(e) {
                    return e = s(e), t.test(e) && (e = "-" + e.replace(t, "-$1"), t.lastIndex = 0), e.toLowerCase()
                }
            },
            6168: function(e) {
                e.exports = function(e, t) {
                    for (var i = e.split("."), s = t.split("."), n = 0; n < 3; n++) {
                        var o = Number(i[n]),
                            r = Number(s[n]);
                        if (r < o) return 1;
                        if (o < r) return -1;
                        if (!isNaN(o) && isNaN(r)) return 1;
                        if (isNaN(o) && !isNaN(r)) return -1
                    }
                    return 0
                }
            },
            5116: function(F, X, $) {
                var G;
                ! function(a, d) {
                    "use strict";

                    function e(e) {
                        for (var t = {}, i = 0; i < e.length; i++) t[e[i].toUpperCase()] = e[i];
                        return t
                    }

                    function R(e, t) {
                        return typeof e === w && -1 !== W(t).indexOf(W(e))
                    }

                    function l(e, t) {
                        if (typeof e === w) return e = e.replace(/^\s\s*/, m), typeof t == p ? e : e.substring(0, 350)
                    }

                    function h(e, t) {
                        for (var i, s, n, o, r, a = 0; a < t.length && !o;) {
                            for (var l = t[a], h = t[a + 1], c = i = 0; c < l.length && !o && l[c];)
                                if (o = l[c++].exec(e))
                                    for (s = 0; s < h.length; s++) r = o[++i], typeof(n = h[s]) === g && 0 < n.length ? 2 === n.length ? typeof n[1] == u ? this[n[0]] = n[1].call(this, r) : this[n[0]] = n[1] : 3 === n.length ? typeof n[1] !== u || n[1].exec && n[1].test ? this[n[0]] = r ? r.replace(n[1], n[2]) : d : this[n[0]] = r ? n[1].call(this, r, n[2]) : d : 4 === n.length && (this[n[0]] = r ? n[3].call(this, r.replace(n[1], n[2])) : d) : this[n] = r || d;
                            a += 2
                        }
                    }

                    function t(e, t) {
                        for (var i in t)
                            if (typeof t[i] === g && 0 < t[i].length) {
                                for (var s = 0; s < t[i].length; s++)
                                    if (R(t[i][s], e)) return "?" === i ? d : i
                            } else if (R(t[i], e)) return "?" === i ? d : i;
                        return e
                    }

                    function c(e, t) {
                        var i, s, n, o, r;
                        return typeof e === g && (t = e, e = d), this instanceof c ? (i = typeof a != p && a.navigator ? a.navigator : d, s = e || (i && i.userAgent ? i.userAgent : m), n = i && i.userAgentData ? i.userAgentData : d, o = t ? function(e, t) {
                            var i, s = {};
                            for (i in e) t[i] && t[i].length % 2 == 0 ? s[i] = t[i].concat(e[i]) : s[i] = e[i];
                            return s
                        }(j, t) : j, r = i && i.userAgent == s, this.getBrowser = function() {
                            var e, t = {};
                            return t[v] = d, t[_] = d, h.call(t, s, o.browser), t.major = typeof(e = t[_]) === w ? e.replace(/[^\d\.]/g, m).split(".")[0] : d, r && i && i.brave && typeof i.brave.isBrave == u && (t[v] = "Brave"), t
                        }, this.getCPU = function() {
                            var e = {};
                            return e[x] = d, h.call(e, s, o.cpu), e
                        }, this.getDevice = function() {
                            var e = {};
                            return e[y] = d, e[b] = d, e[f] = d, h.call(e, s, o.device), r && !e[f] && n && n.mobile && (e[f] = L), r && "Macintosh" == e[b] && i && typeof i.standalone != p && i.maxTouchPoints && 2 < i.maxTouchPoints && (e[b] = "iPad", e[f] = T), e
                        }, this.getEngine = function() {
                            var e = {};
                            return e[v] = d, e[_] = d, h.call(e, s, o.engine), e
                        }, this.getOS = function() {
                            var e = {};
                            return e[v] = d, e[_] = d, h.call(e, s, o.os), r && !e[v] && n && "Unknown" != n.platform && (e[v] = n.platform.replace(/chrome os/i, N).replace(/macos/i, "Mac OS")), e
                        }, this.getResult = function() {
                            return {
                                ua: this.getUA(),
                                browser: this.getBrowser(),
                                engine: this.getEngine(),
                                os: this.getOS(),
                                device: this.getDevice(),
                                cpu: this.getCPU()
                            }
                        }, this.getUA = function() {
                            return s
                        }, this.setUA = function(e) {
                            return s = typeof e === w && 350 < e.length ? l(e, 350) : e, this
                        }, this.setUA(s), this) : new c(e, t).getResult()
                    }
                    var s, m = "",
                        u = "function",
                        p = "undefined",
                        g = "object",
                        w = "string",
                        b = "model",
                        v = "name",
                        f = "type",
                        y = "vendor",
                        _ = "version",
                        x = "architecture",
                        i = "console",
                        L = "mobile",
                        T = "tablet",
                        n = "smarttv",
                        o = "wearable",
                        r = "embedded",
                        k = "Amazon",
                        E = "Apple",
                        Z = "BlackBerry",
                        q = "Browser",
                        S = "Chrome",
                        M = "Firefox",
                        P = "Google",
                        A = "Microsoft",
                        B = "Motorola",
                        C = "Opera",
                        D = "Samsung",
                        I = "Sony",
                        H = "Xiaomi",
                        z = "Zebra",
                        U = "Facebook",
                        N = "Chromium OS",
                        W = function(e) {
                            return e.toLowerCase()
                        },
                        V = {
                            ME: "4.90",
                            "NT 3.11": "NT3.51",
                            "NT 4.0": "NT4.0",
                            2e3: "NT 5.0",
                            XP: ["NT 5.1", "NT 5.2"],
                            Vista: "NT 6.0",
                            7: "NT 6.1",
                            8: "NT 6.2",
                            8.1: "NT 6.3",
                            10: ["NT 6.4", "NT 10.0"],
                            RT: "ARM"
                        },
                        j = {
                            browser: [
                                [/\b(?:crmo|crios)\/([\w\.]+)/i],
                                [_, [v, "Chrome"]],
                                [/edg(?:e|ios|a)?\/([\w\.]+)/i],
                                [_, [v, "Edge"]],
                                [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
                                [v, _],
                                [/opios[\/ ]+([\w\.]+)/i],
                                [_, [v, C + " Mini"]],
                                [/\bopr\/([\w\.]+)/i],
                                [_, [v, C]],
                                [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer)[\/ ]?([\w\.]*)/i, /(avant |iemobile|slim)(?:browser)?[\/ ]?([\w\.]*)/i, /(ba?idubrowser)[\/ ]?([\w\.]+)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|bolt|iron|vivaldi|iridium|phantomjs|bowser|quark|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|qq|duckduckgo)\/([-\w\.]+)/i, /(heytap|ovi)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
                                [v, _],
                                [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
                                [_, [v, "UC" + q]],
                                [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i],
                                [_, [v, "WeChat(Win) Desktop"]],
                                [/micromessenger\/([\w\.]+)/i],
                                [_, [v, "WeChat"]],
                                [/konqueror\/([\w\.]+)/i],
                                [_, [v, "Konqueror"]],
                                [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
                                [_, [v, "IE"]],
                                [/ya(?:search)?browser\/([\w\.]+)/i],
                                [_, [v, "Yandex"]],
                                [/(avast|avg)\/([\w\.]+)/i],
                                [
                                    [v, /(.+)/, "$1 Secure " + q], _
                                ],
                                [/\bfocus\/([\w\.]+)/i],
                                [_, [v, M + " Focus"]],
                                [/\bopt\/([\w\.]+)/i],
                                [_, [v, C + " Touch"]],
                                [/coc_coc\w+\/([\w\.]+)/i],
                                [_, [v, "Coc Coc"]],
                                [/dolfin\/([\w\.]+)/i],
                                [_, [v, "Dolphin"]],
                                [/coast\/([\w\.]+)/i],
                                [_, [v, C + " Coast"]],
                                [/miuibrowser\/([\w\.]+)/i],
                                [_, [v, "MIUI " + q]],
                                [/fxios\/([-\w\.]+)/i],
                                [_, [v, M]],
                                [/\bqihu|(qi?ho?o?|360)browser/i],
                                [
                                    [v, "360 " + q]
                                ],
                                [/(oculus|samsung|sailfish|huawei)browser\/([\w\.]+)/i],
                                [
                                    [v, /(.+)/, "$1 " + q], _
                                ],
                                [/(comodo_dragon)\/([\w\.]+)/i],
                                [
                                    [v, /_/g, " "], _
                                ],
                                [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|baiduboxapp|2345Explorer)[\/ ]?([\w\.]+)/i],
                                [v, _],
                                [/(metasr)[\/ ]?([\w\.]+)/i, /(lbbrowser)/i, /\[(linkedin)app\]/i],
                                [v],
                                [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
                                [
                                    [v, U], _
                                ],
                                [/(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(chromium|instagram)[\/ ]([-\w\.]+)/i],
                                [v, _],
                                [/\bgsa\/([\w\.]+) .*safari\//i],
                                [_, [v, "GSA"]],
                                [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
                                [_, [v, "TikTok"]],
                                [/headlesschrome(?:\/([\w\.]+)| )/i],
                                [_, [v, S + " Headless"]],
                                [/ wv\).+(chrome)\/([\w\.]+)/i],
                                [
                                    [v, S + " WebView"], _
                                ],
                                [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
                                [_, [v, "Android " + q]],
                                [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
                                [v, _],
                                [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
                                [_, [v, "Mobile Safari"]],
                                [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
                                [_, v],
                                [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
                                [v, [_, t, {
                                    "1.0": "/8",
                                    1.2: "/1",
                                    1.3: "/3",
                                    "2.0": "/412",
                                    "2.0.2": "/416",
                                    "2.0.3": "/417",
                                    "2.0.4": "/419",
                                    "?": "/"
                                }]],
                                [/(webkit|khtml)\/([\w\.]+)/i],
                                [v, _],
                                [/(navigator|netscape\d?)\/([-\w\.]+)/i],
                                [
                                    [v, "Netscape"], _
                                ],
                                [/mobile vr; rv:([\w\.]+)\).+firefox/i],
                                [_, [v, M + " Reality"]],
                                [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror|klar)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(polaris|lynx|dillo|icab|doris|amaya|w3m|netsurf|sleipnir|obigo|mosaic|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /(links) \(([\w\.]+)/i, /panasonic;(viera)/i],
                                [v, _],
                                [/(cobalt)\/([\w\.]+)/i],
                                [v, [_, /master.|lts./, ""]]
                            ],
                            cpu: [
                                [/(?:(amd|x(?:(?:86|64)[-_])?|wow|win)64)[;\)]/i],
                                [
                                    [x, "amd64"]
                                ],
                                [/(ia32(?=;))/i],
                                [
                                    [x, W]
                                ],
                                [/((?:i[346]|x)86)[;\)]/i],
                                [
                                    [x, "ia32"]
                                ],
                                [/\b(aarch64|arm(v?8e?l?|_?64))\b/i],
                                [
                                    [x, "arm64"]
                                ],
                                [/\b(arm(?:v[67])?ht?n?[fl]p?)\b/i],
                                [
                                    [x, "armhf"]
                                ],
                                [/windows (ce|mobile); ppc;/i],
                                [
                                    [x, "arm"]
                                ],
                                [/((?:ppc|powerpc)(?:64)?)(?: mac|;|\))/i],
                                [
                                    [x, /ower/, m, W]
                                ],
                                [/(sun4\w)[;\)]/i],
                                [
                                    [x, "sparc"]
                                ],
                                [/((?:avr32|ia64(?=;))|68k(?=\))|\barm(?=v(?:[1-7]|[5-7]1)l?|;|eabi)|(?=atmel )avr|(?:irix|mips|sparc)(?:64)?\b|pa-risc)/i],
                                [
                                    [x, W]
                                ]
                            ],
                            device: [
                                [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
                                [b, [y, D],
                                    [f, T]
                                ],
                                [/\b((?:s[cgp]h|gt|sm)-\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]([-\w]+)/i, /sec-(sgh\w+)/i],
                                [b, [y, D],
                                    [f, L]
                                ],
                                [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
                                [b, [y, E],
                                    [f, L]
                                ],
                                [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
                                [b, [y, E],
                                    [f, T]
                                ],
                                [/(macintosh);/i],
                                [b, [y, E]],
                                [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
                                [b, [y, "Sharp"],
                                    [f, L]
                                ],
                                [/\b((?:ag[rs][23]?|bah2?|sht?|btv)-a?[lw]\d{2})\b(?!.+d\/s)/i],
                                [b, [y, "Huawei"],
                                    [f, T]
                                ],
                                [/(?:huawei|honor)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
                                [b, [y, "Huawei"],
                                    [f, L]
                                ],
                                [/\b(poco[\w ]+)(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite)?)(?: bui|\))/i],
                                [
                                    [b, /_/g, " "],
                                    [y, H],
                                    [f, L]
                                ],
                                [/\b(mi[-_ ]?(?:pad)(?:[\w_ ]+))(?: bui|\))/i],
                                [
                                    [b, /_/g, " "],
                                    [y, H],
                                    [f, T]
                                ],
                                [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
                                [b, [y, "OPPO"],
                                    [f, L]
                                ],
                                [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
                                [b, [y, "Vivo"],
                                    [f, L]
                                ],
                                [/\b(rmx[12]\d{3})(?: bui|;|\))/i],
                                [b, [y, "Realme"],
                                    [f, L]
                                ],
                                [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
                                [b, [y, B],
                                    [f, L]
                                ],
                                [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
                                [b, [y, B],
                                    [f, T]
                                ],
                                [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
                                [b, [y, "LG"],
                                    [f, T]
                                ],
                                [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv)\w+)/i, /\blg-?([\d\w]+) bui/i],
                                [b, [y, "LG"],
                                    [f, L]
                                ],
                                [/(ideatab[-\w ]+)/i, /lenovo ?(s[56]000[-\w]+|tab(?:[\w ]+)|yt[-\d\w]{6}|tb[-\d\w]{6})/i],
                                [b, [y, "Lenovo"],
                                    [f, T]
                                ],
                                [/(?:maemo|nokia).*(n900|lumia \d+)/i, /nokia[-_ ]?([-\w\.]*)/i],
                                [
                                    [b, /_/g, " "],
                                    [y, "Nokia"],
                                    [f, L]
                                ],
                                [/(pixel c)\b/i],
                                [b, [y, P],
                                    [f, T]
                                ],
                                [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
                                [b, [y, P],
                                    [f, L]
                                ],
                                [/droid.+ (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
                                [b, [y, I],
                                    [f, L]
                                ],
                                [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
                                [
                                    [b, "Xperia Tablet"],
                                    [y, I],
                                    [f, T]
                                ],
                                [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
                                [b, [y, "OnePlus"],
                                    [f, L]
                                ],
                                [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
                                [b, [y, k],
                                    [f, T]
                                ],
                                [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
                                [
                                    [b, /(.+)/g, "Fire Phone $1"],
                                    [y, k],
                                    [f, L]
                                ],
                                [/(playbook);[-\w\),; ]+(rim)/i],
                                [b, y, [f, T]],
                                [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
                                [b, [y, Z],
                                    [f, L]
                                ],
                                [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
                                [b, [y, "ASUS"],
                                    [f, T]
                                ],
                                [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
                                [b, [y, "ASUS"],
                                    [f, L]
                                ],
                                [/(nexus 9)/i],
                                [b, [y, "HTC"],
                                    [f, T]
                                ],
                                [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
                                [y, [b, /_/g, " "],
                                    [f, L]
                                ],
                                [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
                                [b, [y, "Acer"],
                                    [f, T]
                                ],
                                [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
                                [b, [y, "Meizu"],
                                    [f, L]
                                ],
                                [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus|dell|meizu|motorola|polytron)[-_ ]?([-\w]*)/i, /(hp) ([\w ]+\w)/i, /(asus)-?(\w+)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w]+)/i, /(jolla)/i, /(oppo) ?([\w ]+) bui/i],
                                [y, b, [f, L]],
                                [/(kobo)\s(ereader|touch)/i, /(archos) (gamepad2?)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
                                [y, b, [f, T]],
                                [/(surface duo)/i],
                                [b, [y, A],
                                    [f, T]
                                ],
                                [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
                                [b, [y, "Fairphone"],
                                    [f, L]
                                ],
                                [/(u304aa)/i],
                                [b, [y, "AT&T"],
                                    [f, L]
                                ],
                                [/\bsie-(\w*)/i],
                                [b, [y, "Siemens"],
                                    [f, L]
                                ],
                                [/\b(rct\w+) b/i],
                                [b, [y, "RCA"],
                                    [f, T]
                                ],
                                [/\b(venue[\d ]{2,7}) b/i],
                                [b, [y, "Dell"],
                                    [f, T]
                                ],
                                [/\b(q(?:mv|ta)\w+) b/i],
                                [b, [y, "Verizon"],
                                    [f, T]
                                ],
                                [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
                                [b, [y, "Barnes & Noble"],
                                    [f, T]
                                ],
                                [/\b(tm\d{3}\w+) b/i],
                                [b, [y, "NuVision"],
                                    [f, T]
                                ],
                                [/\b(k88) b/i],
                                [b, [y, "ZTE"],
                                    [f, T]
                                ],
                                [/\b(nx\d{3}j) b/i],
                                [b, [y, "ZTE"],
                                    [f, L]
                                ],
                                [/\b(gen\d{3}) b.+49h/i],
                                [b, [y, "Swiss"],
                                    [f, L]
                                ],
                                [/\b(zur\d{3}) b/i],
                                [b, [y, "Swiss"],
                                    [f, T]
                                ],
                                [/\b((zeki)?tb.*\b) b/i],
                                [b, [y, "Zeki"],
                                    [f, T]
                                ],
                                [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
                                [
                                    [y, "Dragon Touch"], b, [f, T]
                                ],
                                [/\b(ns-?\w{0,9}) b/i],
                                [b, [y, "Insignia"],
                                    [f, T]
                                ],
                                [/\b((nxa|next)-?\w{0,9}) b/i],
                                [b, [y, "NextBook"],
                                    [f, T]
                                ],
                                [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
                                [
                                    [y, "Voice"], b, [f, L]
                                ],
                                [/\b(lvtel\-)?(v1[12]) b/i],
                                [
                                    [y, "LvTel"], b, [f, L]
                                ],
                                [/\b(ph-1) /i],
                                [b, [y, "Essential"],
                                    [f, L]
                                ],
                                [/\b(v(100md|700na|7011|917g).*\b) b/i],
                                [b, [y, "Envizen"],
                                    [f, T]
                                ],
                                [/\b(trio[-\w\. ]+) b/i],
                                [b, [y, "MachSpeed"],
                                    [f, T]
                                ],
                                [/\btu_(1491) b/i],
                                [b, [y, "Rotor"],
                                    [f, T]
                                ],
                                [/(shield[\w ]+) b/i],
                                [b, [y, "Nvidia"],
                                    [f, T]
                                ],
                                [/(sprint) (\w+)/i],
                                [y, b, [f, L]],
                                [/(kin\.[onetw]{3})/i],
                                [
                                    [b, /\./g, " "],
                                    [y, A],
                                    [f, L]
                                ],
                                [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
                                [b, [y, z],
                                    [f, T]
                                ],
                                [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
                                [b, [y, z],
                                    [f, L]
                                ],
                                [/smart-tv.+(samsung)/i],
                                [y, [f, n]],
                                [/hbbtv.+maple;(\d+)/i],
                                [
                                    [b, /^/, "SmartTV"],
                                    [y, D],
                                    [f, n]
                                ],
                                [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
                                [
                                    [y, "LG"],
                                    [f, n]
                                ],
                                [/(apple) ?tv/i],
                                [y, [b, E + " TV"],
                                    [f, n]
                                ],
                                [/crkey/i],
                                [
                                    [b, S + "cast"],
                                    [y, P],
                                    [f, n]
                                ],
                                [/droid.+aft(\w)( bui|\))/i],
                                [b, [y, k],
                                    [f, n]
                                ],
                                [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
                                [b, [y, "Sharp"],
                                    [f, n]
                                ],
                                [/(bravia[\w ]+)( bui|\))/i],
                                [b, [y, I],
                                    [f, n]
                                ],
                                [/(mitv-\w{5}) bui/i],
                                [b, [y, H],
                                    [f, n]
                                ],
                                [/Hbbtv.*(technisat) (.*);/i],
                                [y, b, [f, n]],
                                [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
                                [
                                    [y, l],
                                    [b, l],
                                    [f, n]
                                ],
                                [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
                                [
                                    [f, n]
                                ],
                                [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
                                [y, b, [f, i]],
                                [/droid.+; (shield) bui/i],
                                [b, [y, "Nvidia"],
                                    [f, i]
                                ],
                                [/(playstation [345portablevi]+)/i],
                                [b, [y, I],
                                    [f, i]
                                ],
                                [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
                                [b, [y, A],
                                    [f, i]
                                ],
                                [/((pebble))app/i],
                                [y, b, [f, o]],
                                [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
                                [b, [y, E],
                                    [f, o]
                                ],
                                [/droid.+; (glass) \d/i],
                                [b, [y, P],
                                    [f, o]
                                ],
                                [/droid.+; (wt63?0{2,3})\)/i],
                                [b, [y, z],
                                    [f, o]
                                ],
                                [/(quest( 2| pro)?)/i],
                                [b, [y, U],
                                    [f, o]
                                ],
                                [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
                                [y, [f, r]],
                                [/(aeobc)\b/i],
                                [b, [y, k],
                                    [f, r]
                                ],
                                [/droid .+?; ([^;]+?)(?: bui|\) applew).+? mobile safari/i],
                                [b, [f, L]],
                                [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
                                [b, [f, T]],
                                [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
                                [
                                    [f, T]
                                ],
                                [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
                                [
                                    [f, L]
                                ],
                                [/(android[-\w\. ]{0,9});.+buil/i],
                                [b, [y, "Generic"]]
                            ],
                            engine: [
                                [/windows.+ edge\/([\w\.]+)/i],
                                [_, [v, "EdgeHTML"]],
                                [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
                                [_, [v, "Blink"]],
                                [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
                                [v, _],
                                [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
                                [_, v]
                            ],
                            os: [
                                [/microsoft (windows) (vista|xp)/i],
                                [v, _],
                                [/(windows) nt 6\.2; (arm)/i, /(windows (?:phone(?: os)?|mobile))[\/ ]?([\d\.\w ]*)/i, /(windows)[\/ ]?([ntce\d\. ]+\w)(?!.+xbox)/i],
                                [v, [_, t, V]],
                                [/(win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
                                [
                                    [v, "Windows"],
                                    [_, t, V]
                                ],
                                [/ip[honead]{2,4}\b(?:.*os ([\w]+) like mac|; opera)/i, /ios;fbsv\/([\d\.]+)/i, /cfnetwork\/.+darwin/i],
                                [
                                    [_, /_/g, "."],
                                    [v, "iOS"]
                                ],
                                [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
                                [
                                    [v, "Mac OS"],
                                    [_, /_/g, "."]
                                ],
                                [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
                                [_, v],
                                [/(android|webos|qnx|bada|rim tablet os|maemo|meego|sailfish)[-\/ ]?([\w\.]*)/i, /(blackberry)\w*\/([\w\.]*)/i, /(tizen|kaios)[\/ ]([\w\.]+)/i, /\((series40);/i],
                                [v, _],
                                [/\(bb(10);/i],
                                [_, [v, Z]],
                                [/(?:symbian ?os|symbos|s60(?=;)|series60)[-\/ ]?([\w\.]*)/i],
                                [_, [v, "Symbian"]],
                                [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
                                [_, [v, M + " OS"]],
                                [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
                                [_, [v, "webOS"]],
                                [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
                                [_, [v, "watchOS"]],
                                [/crkey\/([\d\.]+)/i],
                                [_, [v, S + "cast"]],
                                [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
                                [
                                    [v, N], _
                                ],
                                [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux) ?([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
                                [v, _],
                                [/(sunos) ?([\w\.\d]*)/i],
                                [
                                    [v, "Solaris"], _
                                ],
                                [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
                                [v, _]
                            ]
                        },
                        O = (c.VERSION = "1.0.35", c.BROWSER = e([v, _, "major"]), c.CPU = e([x]), c.DEVICE = e([b, y, f, i, L, n, T, o, r]), c.ENGINE = c.OS = e([v, _]), typeof X != p ? (X = F.exports ? F.exports = c : X).UAParser = c : "function" === u && $.amdO ? (G = function() {
                            return c
                        }.call(X, $, X, F)) !== d && (F.exports = G) : typeof a != p && (a.UAParser = c), typeof a != p && (a.jQuery || a.Zepto));
                    O && !O.ua && (s = new c, O.ua = s.getResult(), O.ua.get = function() {
                        return s.getUA()
                    }, O.ua.set = function(e) {
                        s.setUA(e);
                        var t, i = s.getResult();
                        for (t in i) O.ua[t] = i[t]
                    })
                }("object" == typeof window ? window : this)
            },
            4917: function() {}
        },
        s = {};

    function d(e) {
        var t = s[e];
        return void 0 !== t || (t = s[e] = {
            id: e,
            loaded: !1,
            exports: {}
        }, i[e].call(t.exports, t, t.exports, d), t.loaded = !0), t.exports
    }

    function e(e, t) {
        var i, s, n, o = t[0],
            r = t[1],
            a = t[2],
            l = 0;
        if (o.some(function(e) {
                return 0 !== c[e]
            })) {
            for (i in r) d.o(r, i) && (d.m[i] = r[i]);
            a && (n = a(d))
        }
        for (e && e(t); l < o.length; l++) s = o[l], d.o(c, s) && c[s] && c[s][0](), c[s] = 0;
        return d.O(n)
    }
    d.m = i, d.amdO = {}, h = [], d.O = function(e, t, i, s) {
        if (!t) {
            for (var n = 1 / 0, o = 0; o < h.length; o++) {
                for (var r, t = h[o][0], i = h[o][1], s = h[o][2], a = !0, l = 0; l < t.length; l++)(!1 & s || s <= n) && Object.keys(d.O).every(function(e) {
                    return d.O[e](t[l])
                }) ? t.splice(l--, 1) : (a = !1, s < n && (n = s));
                a && (h.splice(o--, 1), void 0 !== (r = i())) && (e = r)
            }
            return e
        }
        s = s || 0;
        for (var o = h.length; 0 < o && h[o - 1][2] > s; o--) h[o] = h[o - 1];
        h[o] = [t, i, s]
    }, d.n = function(e) {
        var t = e && e.__esModule ? function() {
            return e.default
        } : function() {
            return e
        };
        return d.d(t, {
            a: t
        }), t
    }, d.d = function(e, t) {
        for (var i in t) d.o(t, i) && !d.o(e, i) && Object.defineProperty(e, i, {
            enumerable: !0,
            get: t[i]
        })
    }, d.g = function() {
        if ("object" == typeof globalThis) return globalThis;
        try {
            return this || new Function("return this")()
        } catch (e) {
            if ("object" == typeof window) return window
        }
    }(), d.o = function(e, t) {
        return Object.prototype.hasOwnProperty.call(e, t)
    }, d.nmd = function(e) {
        return e.paths = [], e.children || (e.children = []), e
    }, c = {
        179: 0
    }, d.O.j = function(e) {
        return 0 === c[e]
    }, (t = self.webpackChunkkafeaterra = self.webpackChunkkafeaterra || []).forEach(e.bind(null, 0)), t.push = e.bind(null, t.push.bind(t)), d.O(void 0, [216], function() {
        return d(6542)
    });
    var t = d.O(void 0, [216], function() {
        return d(4917)
    });
    d.O(t)
}();