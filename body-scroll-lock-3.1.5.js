__d("body-scroll-lock-3.1.5", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {},
        l = {
            exports: e
        };

    function s() {
        (function(t, n) {
            if (typeof e != "undefined") n(e);
            else {
                var r = {};
                n(r), t.bodyScrollLock = r
            }
        })(this, function(e) {
            Object.defineProperty(e, "__esModule", {
                value: !0
            });
            var t = !1;
            if (typeof window != "undefined") {
                var n = {
                    get passive() {
                        t = !0
                    }
                };
                window.addEventListener("testPassive", null, n), window.removeEventListener("testPassive", null, n)
            }

            function r(e) {
                return l.some(function(t) {
                    return !(!t.options.allowTouchMove || !t.options.allowTouchMove(e))
                })
            }

            function o(e) {
                var t = e || window.event;
                return !!r(t.target) || 1 < t.touches.length || (t.preventDefault && t.preventDefault(), !1)
            }

            function a() {
                d !== void 0 && (document.body.style.paddingRight = d, d = void 0), c !== void 0 && (document.body.style.overflow = c, c = void 0)
            }
            var i = typeof window != "undefined" && window.navigator && window.navigator.platform && (/iP(ad|hone|od)/.test(window.navigator.platform) || window.navigator.platform === "MacIntel" && 1 < window.navigator.maxTouchPoints),
                l = [],
                s = !1,
                u = -1,
                c = void 0,
                d = void 0;
            e.disableBodyScroll = function(e, n) {
                if (e && !l.some(function(t) {
                        return t.targetElement === e
                    })) {
                    var a = {
                        targetElement: e,
                        options: n || {}
                    };
                    l = [].concat((function(e) {
                        if (Array.isArray(e)) {
                            for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
                            return n
                        }
                        return Array.from(e)
                    })(l), [a]), i ? (e.ontouchstart = function(e) {
                        e.targetTouches.length === 1 && (u = e.targetTouches[0].clientY)
                    }, e.ontouchmove = function(t) {
                        var n, a, i, l;
                        t.targetTouches.length === 1 && (a = e, l = (n = t).targetTouches[0].clientY - u, r(n.target) || (a && a.scrollTop === 0 && 0 < l || (i = a) && i.scrollHeight - i.scrollTop <= i.clientHeight && l < 0 ? o(n) : n.stopPropagation()))
                    }, s || (document.addEventListener("touchmove", o, t ? {
                        passive: !1
                    } : void 0), s = !0)) : (function(e) {
                        if (d === void 0) {
                            var t = !!e && e.reserveScrollBarGap === !0,
                                n = window.innerWidth - document.documentElement.clientWidth;
                            t && 0 < n && (d = document.body.style.paddingRight, document.body.style.paddingRight = n + "px")
                        }
                        c === void 0 && (c = document.body.style.overflow, document.body.style.overflow = "hidden")
                    })(n)
                }
            }, e.clearAllBodyScrollLocks = function() {
                i ? (l.forEach(function(e) {
                    e.targetElement.ontouchstart = null, e.targetElement.ontouchmove = null
                }), s && (document.removeEventListener("touchmove", o, t ? {
                    passive: !1
                } : void 0), s = !1), u = -1) : a(), l = []
            }, e.enableBodyScroll = function(e) {
                e && (l = l.filter(function(t) {
                    return t.targetElement !== e
                }), i ? (e.ontouchstart = null, e.ontouchmove = null, s && l.length === 0 && (document.removeEventListener("touchmove", o, t ? {
                    passive: !1
                } : void 0), s = !1)) : l.length || a())
            }
        })
    }
    var u = !1;

    function c() {
        return u || (u = !0, s()), l.exports
    }

    function d(e) {
        switch (e) {
            case void 0:
                return c()
        }
    }
    a.exports = d
}), null)