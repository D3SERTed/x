__d("PolarisIGVirtualList.react", ["Locale", "PolarisBatchDOM", "PolarisDOMListener.react", "PolarisSizeCache", "Promise", "hero-tracing", "polarisScrollTo", "react", "requestIdleCallback"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = s || (s = o("react")),
        c = (function(t) {
            function a() {
                for (var e, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return e = t.call.apply(t, [this].concat(r)) || this, e.state = {
                    renderEnd: e.props.initialRenderCount || 0,
                    renderStart: 0,
                    visibleEnd: 0,
                    visibleStart: 0
                }, e.$4 = !1, e.scrollBy = function(t, n) {
                    n === void 0 && (n = {}), e.$10().then(function(r) {
                        e.scrollTo(r.scrollStart + t, n)
                    })
                }, e.$5 = function() {
                    e.$6().then(e.props.onInitialize)
                }, e.$16 = function() {
                    e.$4 || (e.$4 = !0), e.$7()
                }, e.$17 = function(t) {
                    e.$2 = t;
                    var n = e.props.listRef;
                    if (n != null) {
                        if (typeof n == "function") {
                            n(t);
                            return
                        }
                        n.current = t
                    }
                }, babelHelpers.assertThisInitialized(e) || babelHelpers.assertThisInitialized(e)
            }
            babelHelpers.inheritsLoose(a, t);
            var i = a.prototype;
            return i.componentDidMount = function() {
                typeof this.props.initialRenderCount != "number" ? this.$5() : r("requestIdleCallback")(this.$5)
            }, i.componentDidUpdate = function(t) {
                this.props.itemCount !== t.itemCount && this.$6(), this.props.containerSize !== t.containerSize && this.$7(), this.$8()
            }, i.getItemOffset = function(t) {
                return t >= this.props.itemCount || t < 0 ? -1 : this.$9().getOffset(t)
            }, i.scrollToItem = function(t, n, r) {
                n === void 0 && (n = {}), r === void 0 && (r = "root");
                var e = this.$2;
                if (e != null) {
                    var o = this.getItemOffset(t);
                    o < 0 || this.scrollTo(o, n, r)
                }
            }, i.scrollTo = function(t, n, a) {
                var e = this;
                n === void 0 && (n = {}), a === void 0 && (a = "root"), o("PolarisBatchDOM").mutate(function() {
                    var o = a === "window" ? window : e.$2;
                    if (o != null) {
                        var i = t;
                        if (e.props.direction === "vertical") {
                            if (a === "window") {
                                var l, s;
                                i = t + ((l = (s = e.$3) == null ? void 0 : s.getBoundingClientRect().top) != null ? l : 0) + window.scrollY + 1, i = i < 0 ? 0 : i
                            }
                            r("polarisScrollTo")(o, babelHelpers.extends({
                                top: i
                            }, n))
                        } else {
                            if (a === "window") {
                                var u, c;
                                i = t + ((u = (c = e.$3) == null ? void 0 : c.getBoundingClientRect().left) != null ? u : 0)
                            }
                            r("polarisScrollTo")(o, babelHelpers.extends({
                                left: t
                            }, n))
                        }
                    }
                })
            }, i.$6 = function() {
                var e = this;
                return this.$10().then(function(t) {
                    e.$11(t);
                    var n = t.scrollSize,
                        r = t.scrollStart,
                        o = t.viewportSize,
                        a = Math.abs(r),
                        i = (n - a) / o - 1,
                        l = a / o,
                        s = e.props.itemCount - e.state.visibleEnd;
                    return {
                        numItemsFromEnd: s,
                        numScreensFromEnd: i,
                        numScreensFromStart: l
                    }
                })
            }, i.$11 = function(t) {
                var e = this.$12(t),
                    n = e.renderEnd === this.state.renderEnd && e.renderStart === this.state.renderStart && e.visibleEnd === this.state.visibleEnd && e.visibleStart === this.state.visibleStart;
                n || this.setState(e)
            }, i.$13 = function() {
                return !this.$4 && this.props.overscanCountBeforeScroll != null ? this.props.overscanCountBeforeScroll : this.props.overscanCount
            }, i.$14 = function(t, n) {
                for (var e = 0, r = t; r < n; r++) this.$9().getSize(r) === 0 && e++;
                return e
            }, i.$12 = function(t) {
                var e = t.scrollStart,
                    n = t.viewportSize,
                    r = Math.abs(e),
                    o = this.props.itemCount,
                    a = this.$13(),
                    i = r + n,
                    l = this.$9().getIndex(r, o),
                    s = this.$9().getLastIndex(i, o) + 1,
                    u = this.$14(0, l),
                    c = this.$14(s, o),
                    d = Math.max(0, l - a - u),
                    m = s + a + c;
                return {
                    renderEnd: m,
                    renderStart: d,
                    visibleEnd: s,
                    visibleStart: l
                }
            }, i.$10 = function() {
                var t = this;
                return new(e || (e = n("Promise")))(function(e, n) {
                    o("PolarisBatchDOM").measure(function() {
                        var n = t.$2;
                        if (n) {
                            var r = t.props,
                                a = r.containerSize,
                                i = r.direction,
                                l = 0,
                                s = 0,
                                u = 0;
                            a != null ? i === "vertical" ? (l = n.scrollTop, s = typeof a == "number" ? a : n.offsetHeight, u = n.scrollHeight) : (l = n.scrollLeft, s = typeof a == "number" ? a : n.offsetWidth, u = n.scrollWidth) : (l = -n.getBoundingClientRect().top, s = window.innerHeight, u = n.scrollHeight), l = i === "horizontal" && o("Locale").isRTL() ? Math.min(0, l) : Math.max(0, l), e({
                                scrollSize: u,
                                scrollStart: l,
                                viewportSize: s
                            })
                        }
                    })
                })
            }, i.$9 = function() {
                var e = this.props,
                    t = e.estimatedItemSize,
                    n = e.sizeCache;
                return n || (this.$1 || (this.$1 = new(r("PolarisSizeCache"))({
                    estimatedSize: t
                })), this.$1)
            }, i.$15 = function(t) {
                var e = t.getBoundingClientRect(),
                    n = t.nextElementSibling,
                    r = this.$3,
                    a = 0,
                    i = o("Locale").isRTL();
                return this.props.direction === "horizontal" ? e.width === 0 ? a = 0 : n ? a = i ? Math.abs(n.getBoundingClientRect().right - e.right) : n.getBoundingClientRect().left - e.left : r && r.style ? a = i ? Math.abs(r.getBoundingClientRect().left) - parseFloat(r.style.paddingLeft) - Math.abs(e.right) : r.getBoundingClientRect().right - parseFloat(r.style.paddingRight) - e.left : a = e.width : e.height === 0 ? a = 0 : n ? a = n.getBoundingClientRect().top - e.top : r && r.style ? a = r.getBoundingClientRect().bottom - parseFloat(r.style.paddingBottom) - e.top : a = e.height, a
            }, i.$8 = function() {
                var e = this;
                this.props.skipChildMeasurement !== !0 && o("PolarisBatchDOM").measure(function() {
                    var t = e.$3;
                    if (t != null) {
                        for (var n = e.state, r = n.renderStart, a = n.visibleStart, i = 0, l = 0; l < t.children.length; l++) {
                            var s = t.children[l],
                                u = e.$15(s),
                                c = e.$9().getSize(r + l);
                            c !== u && (e.$9().setSize(r + l, u), r + l <= a && (i += u - c))
                        }
                        e.props.direction === "vertical" && e.props.containerSize != null && i !== 0 && o("PolarisBatchDOM").mutate(function() {
                            window.scrollTo(0, window.scrollY + i)
                        })
                    }
                })
            }, i.$7 = function() {
                this.$6().then(this.props.onScroll)
            }, i.$18 = function() {
                var e = this.props,
                    t = e.containerSize,
                    n = e.direction,
                    r = e.style;
                return t == null ? r : n === "vertical" ? babelHelpers.extends({
                    height: t,
                    overflowX: "hidden",
                    overflowY: "auto"
                }, r) : babelHelpers.extends({
                    overflowX: "auto",
                    overflowY: "hidden",
                    width: t
                }, r)
            }, i.$19 = function() {
                var e = this.props,
                    t = e.direction,
                    n = e.itemCount,
                    r = this.state,
                    a = r.renderEnd,
                    i = r.renderStart,
                    l = this.$9().getDistance(0, i),
                    s = this.$9().getDistance(a, n);
                if (t === "vertical") return {
                    display: "flex",
                    flexDirection: "column",
                    paddingBottom: s,
                    paddingTop: l,
                    position: "relative"
                };
                var u = o("Locale").isRTL();
                return {
                    display: "flex",
                    flexDirection: "row",
                    paddingLeft: u ? s : l,
                    paddingRight: u ? l : s,
                    position: "relative"
                }
            }, i.$20 = function() {
                for (var e = this.props, t = e.itemCount, n = e.renderer, r = this.state, o = r.renderEnd, a = r.renderStart, i = r.visibleEnd, l = r.visibleStart, s = [], u = 0, c = Math.min(o, t), d = a; d < c; d++) {
                    var m = l <= d && d < i,
                        p = m ? u : null;
                    s.push(n({
                        index: d,
                        isVisible: m,
                        visibleIndex: p
                    })), m && u++
                }
                return s
            }, i.scrollToItemAfterVisibleStart = function(t) {
                var e = t.scrollBehavior,
                    n = t.scrollTarget;
                this.scrollToItem(this.state.visibleStart + 1, {
                    behavior: e
                }, n)
            }, i.scrollToItemBeforeVisibleStart = function(t) {
                var e = t.scrollBehavior,
                    n = t.scrollTarget;
                if (this.state.visibleStart === 1) {
                    var o = n === "window" ? window : this.$2;
                    if (!o) return;
                    this.props.direction === "vertical" ? r("polarisScrollTo")(o, {
                        behavior: e,
                        top: 0
                    }) : r("polarisScrollTo")(o, {
                        behavior: e,
                        left: 0
                    })
                } else this.scrollToItem(this.state.visibleStart - 1, {
                    behavior: e
                }, n)
            }, i.render = function() {
                var e = this,
                    t = this.props,
                    n = t.className,
                    a = t.containerSize,
                    i = t["data-testid"],
                    l = t.pageletName;
                return u.jsx(o("hero-tracing").HeroPagelet, {
                    name: l != null ? l : "IGVirtualList",
                    ref: this.$17,
                    children: function(o, i) {
                        return u.jsxs("div", {
                            className: n,
                            "data-testid": void 0,
                            onScroll: e.$16,
                            ref: o,
                            style: e.$18(),
                            children: [a == null && u.jsx(r("PolarisDOMListener.react"), {
                                capture: !0,
                                event: "scroll",
                                handler: e.$16,
                                passive: !0,
                                target: window
                            }), u.jsx("div", {
                                ref: function(n) {
                                    return e.$3 = n
                                },
                                style: e.$19(),
                                children: e.$20()
                            }), u.jsx(i, {})]
                        })
                    }
                })
            }, a
        })(u.Component);
    c.defaultProps = {
        direction: "vertical",
        estimatedItemSize: 100,
        onInitialize: function() {},
        onScroll: function() {},
        overscanCount: 5,
        skipChildMeasurement: !1,
        style: Object.freeze({})
    }, l.default = c
}), 98)