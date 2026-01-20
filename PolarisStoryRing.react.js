__d("PolarisStoryRing.react", ["CometErrorBoundary.react", "Locale", "PolarisCanvasGradientSpinner", "PolarisGradientSpinnerSpecs", "PolarisIGTheme.react", "PolarisMediaConstants", "polarisMemoizeLast", "react", "react-compiler-runtime", "shouldUseIGDSPrismAvatar", "usePolarisDisplayProperties"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 2,
        c = (function(e) {
            function t(t) {
                var n;
                return n = e.call(this, t) || this, n.$1 = null, n.$2 = null, n.$3 = o("PolarisGradientSpinnerSpecs").getLiveGradientStorySpec(), n.$4 = o("PolarisGradientSpinnerSpecs").getRainbowGradientStorySpec(), n.$5 = o("PolarisGradientSpinnerSpecs").getFanClubStorySpec(), n.$6 = o("PolarisGradientSpinnerSpecs").getUnseenStorySpec(), n.$7 = null, n.$9 = function() {
                    n.$7 == null && (n.$7 = window.requestAnimationFrame(n.$10))
                }, n.$15 = r("polarisMemoizeLast")(function(e) {
                    return e.getContext("2d")
                }), n.$10 = function() {
                    n.$7 = null;
                    var e = n.$16();
                    if (e) {
                        var t = n.$14(),
                            r = n.$12();
                        e.strokeStyle = r.strokeStyle(e, t.drawableCanvasSize, t.drawableCanvasSize), e.lineWidth = t.lineWidth, e.lineCap = "round", e.lineJoin = "round", e.save(), e.scale(n.props.pixelRatio, n.props.pixelRatio), n.$8.draw(e, {
                            bounds: {
                                centerX: t.canvasCenter,
                                centerY: t.canvasCenter,
                                height: t.drawableCanvasSize,
                                radius: t.radius,
                                width: t.drawableCanvasSize
                            },
                            lineWidth: t.lineWidth
                        }), e.restore()
                    }
                }, n.$8 = new(r("PolarisCanvasGradientSpinner"))(n.$9), n
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentDidMount = function() {
                this.props.isLoading === !0 ? this.$8.startSpinning() : this.props.showRing === !0 && this.$10()
            }, n.componentDidUpdate = function(t) {
                t.isLoading !== !0 && this.props.isLoading === !0 ? this.$8.startSpinning() : t.isLoading === !0 && this.props.isLoading !== !0 ? this.$8.stopSpinning() : this.props.animateOnLoad === !0 && t.showRing !== !0 && this.props.showRing === !0 && this.props.seen !== !0 ? this.$8.spinOnceIntoFullRing() : this.props.showRing === !0 ? this.$10() : t.showRing === !0 && this.props.showRing !== !0 && this.$11()
            }, n.componentWillUnmount = function() {
                this.$1 = null, this.$7 != null && (window.cancelAnimationFrame(this.$7), this.$7 = null)
            }, n.$12 = function() {
                return this.props.seen === !0 ? o("PolarisGradientSpinnerSpecs").getSeenStorySpec(this.context.getTheme()) : this.props.isFanClubStory === !0 ? this.$5 : this.props.isCloseFriends === !0 || this.props.isLive === !0 && this.props.visibility === o("PolarisMediaConstants").MediaVisibility.CLOSE_FRIENDS ? (this.$2 == null && (this.$2 = o("PolarisGradientSpinnerSpecs").getCloseFriendsStorySpec(this.context.getTheme())), this.$2) : this.props.hasPrideMedia === !0 ? this.$4 : this.props.isLive === !0 && this.props.visibility === o("PolarisMediaConstants").MediaVisibility.FAN_CLUB ? this.$5 : this.props.isLive === !0 ? this.$3 : this.$6
            }, n.$13 = function(t, n) {
                return n ? t <= 42 ? 2 : t <= 56 ? 2.5 : t <= 64 ? 3 : 3.5 : t <= 56 ? 2 : t <= 118 ? 4 : 5
            }, n.$14 = function() {
                var e = r("shouldUseIGDSPrismAvatar")(),
                    t = this.props,
                    n = t.isCenterOnAvatar,
                    o = t.pixelRatio,
                    a = t.size,
                    i = this.$13(a, e),
                    l = a / 2 + i,
                    s = this.$12().lineWidth(l, e),
                    c = l + s / 2,
                    d = Math.floor(l * 2 + s * 2),
                    m = d + u,
                    p = Math.ceil(m * o),
                    _ = p / o / 2,
                    f = n === !0 ? (m - a) / 2 : 0;
                return {
                    canvasCenter: _,
                    displayCanvasSize: m,
                    drawableCanvasSize: d,
                    elementCenterOffset: f,
                    lineWidth: s,
                    physicalCanvasSize: p,
                    radius: c
                }
            }, n.$16 = function() {
                if (this.$1 != null) return this.$15(this.$1)
            }, n.$11 = function() {
                var e = this.$16();
                if (e) {
                    var t = this.$14();
                    e.save(), e.scale(this.props.pixelRatio, this.props.pixelRatio), e.clearRect(0, 0, t.physicalCanvasSize, t.physicalCanvasSize), e.restore()
                }
            }, n.render = function() {
                var e, t = this,
                    n = this.$14(),
                    r = o("Locale").isRTL() ? "right" : "left",
                    a = this.props.isCenterOnAvatar === !0 ? (e = {}, e[r] = -n.elementCenterOffset, e.position = "absolute", e.top = -n.elementCenterOffset, e) : {};
                return s.jsx("canvas", {
                    className: this.props.className,
                    "data-testid": void 0,
                    height: n.physicalCanvasSize,
                    ref: function(n) {
                        return t.$1 = n
                    },
                    style: babelHelpers.extends({}, a, {
                        height: n.displayCanvasSize,
                        width: n.displayCanvasSize
                    }),
                    width: n.physicalCanvasSize
                })
            }, t
        })(s.Component);
    c.defaultProps = {
        hasPrideMedia: !1,
        isCenterOnAvatar: !1,
        isCloseFriends: !1,
        isFanClubStory: !1,
        isLoading: !1,
        size: 30,
        visibility: null
    }, c.contextType = o("PolarisIGTheme.react").IGThemeContext;

    function d(e) {
        var t = o("react-compiler-runtime").c(3),
            n = r("usePolarisDisplayProperties")(),
            a = n.pixelRatio,
            i;
        return t[0] !== a || t[1] !== e ? (i = s.jsx(r("CometErrorBoundary.react"), {
            fallback: m,
            type: "warn",
            children: s.jsx(c, babelHelpers.extends({}, e, {
                pixelRatio: a
            }))
        }), t[0] = a, t[1] = e, t[2] = i) : i = t[2], i
    }

    function m() {
        return null
    }
    l.default = d
}), 98)