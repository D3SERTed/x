__d("PolarisViewpointManager", ["FBLogger", "PolarisDOMRect", "PolarisDOMRectUtils", "PolarisLayoutIntervals", "PolarisViewpointSnapshot", "PolarisViewpointUtils", "debounce", "intersectionObserverEntryIsIntersecting"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 2e3;

    function s() {}
    var u = typeof IntersectionObserver == "function",
        c = {
            PERCENT: "percent",
            POSITION: "position"
        },
        d = (function() {
            function t(t) {
                var n = this,
                    a = t === void 0 ? {} : t,
                    i = a.intersectionObserverTickRate,
                    l = i === void 0 ? e : i,
                    u = a.intersectionThresholds,
                    d = u === void 0 ? [0, o("PolarisViewpointUtils").EPSILON, .25, .5, .75, 1 - o("PolarisViewpointUtils").EPSILON, 1] : u,
                    m = a.isIntersectionObserverEnabled,
                    p = m === void 0 ? !0 : m,
                    _ = a.onStart,
                    f = _ === void 0 ? s : _,
                    g = a.tickRate,
                    h = g === void 0 ? 100 : g,
                    y = a.trackingType,
                    C = y === void 0 ? c.PERCENT : y;
                this.$1 = new Map, this.$3 = new Map, this.$4 = new Map, this.$5 = null, this.$6 = null, this.$7 = null, this.$8 = new Set, this.$10 = function() {
                    document.hidden ? (n.stopIntersectionObserver(), n.stopTimer(), n.unmeasureAll()) : (n.$9(), n.startTimer(), n.measureAll())
                }, this.$13 = function(e) {
                    for (var t of e) {
                        var o = r("intersectionObserverEntryIsIntersecting")(t) ? t.intersectionRect : null;
                        n.measure(t.target, o, t.boundingClientRect)
                    }
                }, this.$9 = r("debounce")(function() {
                    return n.startIntersectionObserver()
                }, 32), this.$2 = {
                    intersectionObserverTickRate: l,
                    intersectionThresholds: d,
                    isIntersectionObserverEnabled: p,
                    onStart: f,
                    tickRate: h,
                    trackingType: C
                }
            }
            var n = t.prototype;
            return n.start = function() {
                this.$9(), this.startTimer(), document.addEventListener("visibilitychange", this.$10), this.$2.onStart()
            }, n.stop = function() {
                this.stopIntersectionObserver(), this.stopTimer(), document.removeEventListener("visibilitychange", this.$10)
            }, n.track = function(t, n) {
                var e = this,
                    r = this.$3.get(t),
                    a = r == null ? void 0 : r.element,
                    i = Array.isArray(n) ? n : [n];
                if (r) r.actions = i, r.element = t, r.rect = r == null ? void 0 : r.rect, r.snapshot = r == null ? void 0 : r.snapshot;
                else {
                    var l = {
                        actions: i,
                        element: t,
                        rect: r == null ? void 0 : r.rect,
                        snapshot: r == null ? void 0 : r.snapshot
                    };
                    this.$3.set(t, l)
                }
                this.$4.has(t) || window.requestAnimationFrame(function() {
                    if (!e.$4.has(t)) {
                        var n = o("PolarisViewpointUtils").getOverflowRoots(t);
                        e.$4.set(t, n)
                    }
                });
                var s = this.$5;
                s && t !== a && (a != null && s.unobserve(a), s.observe(t))
            }, n.untrack = function(t) {
                this.measure(t, null, null), this.$3.delete(t), this.$4.delete(t), this.$5 && this.$5.unobserve(t)
            }, n.measure = function(t, n, a) {
                var e, i, l, s, u = this.$3.get(t);
                if (u) {
                    var d = o("PolarisViewpointUtils").isElementHidden(t) || this.$8.has(t) ? 0 : o("PolarisDOMRectUtils").computeRectVisibility(n, a);
                    u.rect = n;
                    var m, p = u.snapshot,
                        _ = (p == null ? void 0 : p.percentVisible) || 0,
                        f = !this.$8.has(t) && (this.$2.trackingType === c.POSITION ? (p == null || (e = p.visibleRect) == null ? void 0 : e.top) === (n == null ? void 0 : n.top) && (p == null || (i = p.visibleRect) == null ? void 0 : i.bottom) === (n == null ? void 0 : n.bottom) && (p == null || (l = p.visibleRect) == null ? void 0 : l.left) === (n == null ? void 0 : n.left) && (p == null || (s = p.visibleRect) == null ? void 0 : s.right) === (n == null ? void 0 : n.right) : p && p.percentVisible === d);
                    if (f !== !0) {
                        if (_ <= o("PolarisViewpointUtils").EPSILON && d > o("PolarisViewpointUtils").EPSILON) m = "entered";
                        else if (_ > o("PolarisViewpointUtils").EPSILON && d <= o("PolarisViewpointUtils").EPSILON) m = "exited";
                        else if (d > o("PolarisViewpointUtils").EPSILON) m = "updated";
                        else return;
                        var g, h = p == null ? void 0 : p.enterTime;
                        if (m === "entered" ? g = Date.now() : h != null && (g = h), g == null) throw r("FBLogger")("instagram_web").mustfixThrow("[viewpoint.js] Tried to trigger an update without a start time");
                        if (n == null && m !== "exited") throw r("FBLogger")("instagram_web").mustfixThrow("[viewpoint.js] The rect doesnt exist, but the state is not exited");
                        var y = new(o("PolarisViewpointSnapshot")).ViewpointSnapshot(babelHelpers.extends({}, p, {
                            element: t,
                            enterTime: g,
                            percentVisible: d,
                            snapshotTime: Date.now(),
                            state: m,
                            visibleRect: n
                        }));
                        for (var C of u.actions) C(y);
                        m === "exited" ? u.snapshot = null : u.snapshot = y
                    }
                }
            }, n.measureAll = function() {
                for (var e of this.$3.keys()) {
                    var t = o("PolarisDOMRectUtils").getRect(e),
                        n = this.getVisibleRect(e);
                    this.measure(e, n, t)
                }
            }, n.unmeasureAll = function() {
                for (var e of this.$3.keys()) this.measure(e, null)
            }, n.getViewport = function() {
                if (!this.$7) {
                    var e = this.$11();
                    for (var t of this.$1.values()) e = o("PolarisDOMRectUtils").computeRectVerticalSubtraction(e, t);
                    if (!e) throw r("FBLogger")("instagram_web").mustfixThrow("[viewpoint.js] no viewport could be made");
                    this.$7 = e
                }
                return this.$7
            }, n.getVisibleRect = function(t) {
                var e = this.getViewport(),
                    n = this.$4.get(t) || [];
                for (var r of n) e = o("PolarisDOMRectUtils").computeRectIntersection(e, o("PolarisDOMRectUtils").getRect(r));
                return e = o("PolarisDOMRectUtils").computeRectIntersection(e, o("PolarisDOMRectUtils").getRect(t)), e
            }, n.addClippingRect = function(t, n) {
                this.$7 = null, this.$1.set(t, n), this.restartIntersectionObserver()
            }, n.removeClippingRect = function(t) {
                this.$7 = null, this.$1.delete(t), this.restartIntersectionObserver()
            }, n.addOcculudedElement = function(t) {
                this.$8.add(t)
            }, n.removeOcculudedElement = function(t) {
                this.$8.delete(t)
            }, n.$11 = function() {
                return new(r("PolarisDOMRect"))(0, 0, window.innerWidth, window.innerHeight)
            }, n.startTimer = function() {
                var e = this;
                o("PolarisLayoutIntervals").clearLayoutInterval(this.$6);
                var t = this.$12() ? this.$2.intersectionObserverTickRate : this.$2.tickRate;
                t > 0 && (this.$6 = o("PolarisLayoutIntervals").setLayoutInterval(function() {
                    return e.measureAll()
                }, t))
            }, n.stopTimer = function() {
                o("PolarisLayoutIntervals").clearLayoutInterval(this.$6), this.$6 = null
            }, n.startIntersectionObserver = function() {
                var e = this;
                this.$12() && window.requestAnimationFrame(function() {
                    var t = new IntersectionObserver(e.$13, e.$14());
                    for (var n of e.$3.keys()) t.observe(n);
                    e.$5 = t
                })
            }, n.stopIntersectionObserver = function() {
                var e = this.$5;
                if (e) {
                    if (typeof e.disconnect == "function") e.disconnect();
                    else
                        for (var t of this.$3.keys()) e.unobserve(t);
                    this.$5 = null
                }
            }, n.restartIntersectionObserver = function() {
                this.$5 != null && (this.stopIntersectionObserver(), this.$9())
            }, n.$12 = function() {
                return u && this.$2.isIntersectionObserverEnabled
            }, n.$14 = function() {
                var e = this.getViewport(),
                    t = e.bottom,
                    n = e.top;
                return {
                    rootMargin: -n + "px 0px " + -1 * (window.innerHeight - t) + "px 0px",
                    threshold: this.$2.intersectionThresholds
                }
            }, n.getData_DEBUG = function() {
                return this.$3.values()
            }, t
        })();
    l.ViewpointManager = d
}), 98)