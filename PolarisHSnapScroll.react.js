__d("PolarisHSnapScroll.react", ["Locale", "OnUseEffectUnmount.react", "PolarisHSnapScrollController", "PolarisPagerButton.react", "PolarisRTLUtils", "PolarisResponsiveBlock.react", "PolarisSwipeArea.react", "PolarisTrayPagerButtonV2.react", "clamp", "debounce", "justknobx", "react", "shallowEqual", "shouldShowStorySUPogs", "stylex", "throttle"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["itemWidth"],
        s = ["itemWidth"],
        u, c, d = c || (c = o("react"));

    function m(e) {
        return Math.pow(Math.abs(e), .75) * 10
    }
    var p = "cubic-bezier(0.215, 0.61, 0.355, 1)",
        _ = 300,
        f = 100,
        g = 5,
        h = 10,
        y = {
            list: {
                alignItems: "x1qjc9v5",
                display: "x78zum5",
                flexDirection: "x1q0g3np",
                height: "x5yr21d",
                overflowX: "xw2csxc",
                overflowY: "x10wlt62",
                position: "x1n2onr6",
                scrollbarWidth: "x1rohswg",
                $$css: !0
            },
            listScrollbar: {
                "::-webkit-scrollbar_display": "xfk6m8",
                $$css: !0
            }
        },
        C = (function(t) {
            function n(e) {
                var n, a, i;
                return i = t.call(this, e) || this, i.$1 = !0, i.$3 = d.createRef(), i.$4 = d.createRef(), i.$5 = 0, i.$6 = null, i.$7 = !1, i.$8 = null, i.$9 = !1, i.$14 = function(e) {
                    var t = e.endPct,
                        n = e.startPct,
                        r = n > 0,
                        o = Math.round(t * 100) / 100,
                        a = o < i.props.itemCount;
                    (i.state.hasPreviousPager !== r || i.state.hasNextPager !== a) && i.setState({
                        hasNextPager: a,
                        hasPreviousPager: r
                    }), i.props.onVisibilityChange(e)
                }, i.$13 = function(e, t, n) {
                    var r = i.props.animationTiming,
                        a = i.$6,
                        l = (a != null ? a : e) - t;
                    i.$16(function(e) {
                        a != null && a !== Math.round(Math.abs(e.scrollLeft)) && (e.scrollLeft = o("Locale").isRTL() ? -a : a)
                    }), i.$21(function(e) {
                        e.style.transition = "transform " + n + "ms " + r, e.style.transform = e.style.transform = o("Locale").isRTL() ? "translateX(" + -l + "px)" : "translateX(" + l + "px)"
                    }), i.$19(!1), i.$9 = !0
                }, i.$12 = function(e) {
                    i.$21(function(e) {
                        e.style.transition = "", e.style.transform = "", e.style.willChange = ""
                    }), i.$16(function(t) {
                        var n = Math.round(e);
                        t.scrollLeft = o("Locale").isRTL() ? -n : n, i.$2.scroll(n)
                    }), i.$6 = null, i.$19(!0), i.$9 = !1
                }, i.$22 = function(e) {
                    if (r("justknobx")._("1192") && e.stopPropagation(), !i.$20()) {
                        var t = i.$6;
                        t != null && i.$16(function(e) {
                            Math.round(Math.abs(e.scrollLeft)) !== t && (e.scrollLeft = o("Locale").isRTL() ? -t : t)
                        });
                        return
                    }
                    i.$16(function(e) {
                        var t = i.$2.getView().getScroll(),
                            n = Math.round(Math.abs(e.scrollLeft));
                        t !== n && (i.$2.scroll(n), i.$2.scrollStart(), i.props.disableScrollSnap !== !0 && i.$23(), i.props.onInteract({
                            interactionType: "scroll"
                        }))
                    })
                }, i.$23 = r("debounce")(function() {
                    i.$2.scrollEnd()
                }, _, i), i.$24 = function() {
                    i.$19(!1)
                }, i.$17 = function(e) {
                    e.cancelable && (i.$9 || i.$6 != null) && e.preventDefault()
                }, i.$18 = function(e) {
                    e.cancelable && (i.$9 || i.$6 != null) && i.props.enableMouseSwipe === !0 && e.stopPropagation(), i.props.onInteract({
                        interactionType: "areaClick"
                    })
                }, i.$25 = function(e, t) {
                    if (!(i.$7 || i.$9)) {
                        var n = i.$6;
                        if (n == null) Math.abs(e.y - t.y) > h ? i.$7 = !0 : Math.abs(e.x - t.x) > g && (i.$16(function(e) {
                            i.$6 = Math.round(Math.abs(e.scrollLeft))
                        }), i.$21(function(e) {
                            return e.style.willChange = "transform"
                        }), i.$2.swipeStart());
                        else {
                            var a = Array.isArray(i.props.itemWidth) ? i.props.itemWidth.reduce(function(e, t) {
                                    return e + t
                                }, 0) : i.props.itemWidth * i.props.itemCount,
                                l = a + i.props.gutterWidth * 2;
                            i.$8 = o("Locale").isRTL() ? Math.round(r("clamp")(t.x - e.x, -n, Math.max(0, -n + l - i.$5))) : Math.round(r("clamp")(t.x - e.x, Math.min(0, n - l + i.$5), n)), window.requestAnimationFrame(function() {
                                var e = i.$8;
                                e != null && (i.$21(function(t) {
                                    t.style.transform = "translateX(" + e + "px)"
                                }), o("Locale").isRTL() ? i.$2.scroll(n + e) : i.$2.scroll(n - e), i.$8 = null)
                            }), i.props.onInteract({
                                interactionType: "scroll"
                            })
                        }
                    }
                }, i.$26 = function(e) {
                    i.$9 || window.requestAnimationFrame(function() {
                        i.$2.swipeEnd(o("PolarisRTLUtils").swipeDirectionToHScrollDirection(e)), i.$7 = !1, e != null && i.props.onInteract({
                            interactionType: "swipe"
                        })
                    })
                }, i.$27 = function(e) {
                    e.stopPropagation(), i.$2.paginate("previous", i.getCurrentIndex()), i.props.onInteract({
                        interactionType: "pagerClick"
                    })
                }, i.$28 = function(e) {
                    e.stopPropagation(), i.$2.paginate("next", i.getCurrentIndex()), i.props.onInteract({
                        interactionType: "pagerClick"
                    })
                }, i.$29 = r("throttle")(function(e) {
                    i.setWidth(e)
                }, f, i), i.$31 = function() {
                    i.props.setScrollRefMounted && i.props.setScrollRefMounted(!1)
                }, i.$10 = e.initialIndex, i.$2 = new(r("PolarisHSnapScrollController"))(i.$11(), {
                    onSnapEnd: i.$12,
                    onSnapStart: i.$13,
                    onVisibilityChange: i.$14
                }, i.$10), i.state = {
                    hasNextPager: (n = e.initialNextPagerVisibleGuess) != null ? n : !1,
                    hasPreviousPager: (a = e.initialPreviousPagerVisibleGuess) != null ? a : !1
                }, i
            }
            babelHelpers.inheritsLoose(n, t);
            var a = n.prototype;
            return a.componentDidMount = function() {
                var e = this;
                this.$2 = new(r("PolarisHSnapScrollController"))(this.$11(), {
                    onSnapEnd: this.$12,
                    onSnapStart: this.$13,
                    onVisibilityChange: this.$14
                }, this.$10), this.$15(), this.$16(function(t) {
                    t.addEventListener("touchmove", e.$17, {
                        passive: !1
                    }), t.addEventListener("click", e.$18, {
                        passive: !1
                    })
                })
            }, a.componentDidUpdate = function(t) {
                this.$15(), t.disabled !== this.props.disabled && this.$19(this.$1)
            }, a.componentWillUnmount = function() {
                var e = this;
                this.$2.end(), this.$16(function(t) {
                    t.removeEventListener("touchmove", e.$17), t.removeEventListener("click", e.$18)
                })
            }, a.snapToIndex = function(t) {
                this.$2.snapToIndex(t)
            }, a.resetToIndex = function(t) {
                this.$2.resetToIndex(t)
            }, a.snapToNext = function() {
                this.$2.paginate("next")
            }, a.snapToPrev = function() {
                this.$2.paginate("previous")
            }, a.getVisible = function() {
                return this.$2.getView().getVisible()
            }, a.getCurrentIndex = function() {
                return this.$2.getIndex()
            }, a.setWidth = function(t) {
                this.$5 = t, this.$15()
            }, a.$11 = function() {
                return {
                    animationDuration: this.props.animationDuration,
                    gutterWidth: this.props.gutterWidth,
                    itemCount: this.props.itemCount,
                    itemWidth: this.props.itemWidth,
                    offsetWidth: this.$5,
                    pageSize: this.props.pageSize,
                    swipeSize: this.props.swipeSize
                }
            }, a.$15 = function() {
                var t = this.$2.getProperties(),
                    n = this.$11(),
                    o = t.itemWidth,
                    a = babelHelpers.objectWithoutPropertiesLoose(t, e),
                    i = n.itemWidth,
                    l = babelHelpers.objectWithoutPropertiesLoose(n, s);
                r("shallowEqual")(o, i) && r("shallowEqual")(a, l) || (this.$2.setProperties(n), this.$2.reset())
            }, a.$19 = function(t) {
                var e = this;
                this.$1 = t, this.$16(function(t) {
                    var n = e.$20() ? "" : "hidden";
                    t.style.overflowX = n
                })
            }, a.$20 = function() {
                return this.$1 && this.props.disabled !== !0
            }, a.$16 = function(t) {
                var e = this.$3.current;
                e != null && t(e)
            }, a.$21 = function(t) {
                var e = this.$4.current;
                e != null && t(e)
            }, a.$30 = function() {
                var e = this.props,
                    t = e.disabled,
                    n = e.pagerDisabled,
                    r = this.state,
                    o = r.hasNextPager,
                    a = r.hasPreviousPager,
                    i = typeof n == "boolean" ? n : n.previous,
                    l = typeof n == "boolean" ? n : n.next;
                return {
                    next: t !== !0 && o && !l,
                    previous: t !== !0 && a && !i
                }
            }, a.render = function() {
                var e = this.props,
                    t = e.children,
                    n = e.elementRef,
                    a = e.pagerVariant,
                    i = this.$30(),
                    l = r("shouldShowStorySUPogs")(),
                    s = l && a === "stories_v2";
                return d.jsxs(d.Fragment, {
                    children: [d.jsx(r("OnUseEffectUnmount.react"), {
                        callback: this.$31
                    }), d.jsxs(r("PolarisResponsiveBlock.react"), {
                        className: "x1qjc9v5 x9f619 x78zum5 xdt5ytf xln7xf2 xk390pu x5yr21d x1n2onr6 x11njtxf xh8yej3",
                        onResize: this.$29,
                        ref: n,
                        children: [d.jsx(r("PolarisSwipeArea.react"), {
                            className: (u || (u = r("stylex")))([y.list, y.listScrollbar, this.props.listContainerXStyle]),
                            enableMouseSwipe: this.props.enableMouseSwipe,
                            onClick: this.$18,
                            onMove: this.$25,
                            onScroll: this.$22,
                            onSwipe: this.$26,
                            onTouchStart: this.$24,
                            ref: this.$3,
                            children: d.jsx("div", {
                                className: "x1qjc9v5 x9f619 x78zum5 x1q0g3np xln7xf2 xk390pu x5yr21d x1n2onr6 x11njtxf",
                                ref: this.$4,
                                children: t
                            })
                        }), s ? d.jsxs(d.Fragment, {
                            children: [d.jsx(r("PolarisTrayPagerButtonV2.react"), {
                                direction: "previous",
                                enabled: i.previous,
                                onClick: this.$27
                            }), d.jsx(r("PolarisTrayPagerButtonV2.react"), {
                                direction: "next",
                                enabled: i.next,
                                onClick: this.$28
                            })]
                        }) : d.jsxs(d.Fragment, {
                            children: [d.jsx(o("PolarisPagerButton.react").PagerButton, {
                                direction: o("PolarisPagerButton.react").PAGER_BUTTON_DIRECTIONS.previous,
                                enabled: i.previous,
                                onClick: this.$27,
                                variant: a
                            }), d.jsx(o("PolarisPagerButton.react").PagerButton, {
                                direction: o("PolarisPagerButton.react").PAGER_BUTTON_DIRECTIONS.next,
                                enabled: i.next,
                                onClick: this.$28,
                                variant: a
                            })]
                        })]
                    })]
                })
            }, n
        })(d.Component);
    C.defaultProps = {
        animationDuration: m,
        animationTiming: p,
        gutterWidth: 0,
        onInteract: function() {},
        onVisibilityChange: function() {},
        pagerDisabled: !1,
        swipeSize: 1
    }, l.default = C
}), 98)