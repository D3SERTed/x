__d("PolarisCanvasGradientSpinner", ["FBLogger", "bezier-easing"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = -1,
        s = 270,
        u = 2e3,
        c = 2e3,
        d = 8e3,
        m = 30,
        p = 8e3,
        _ = r("bezier-easing")(1, .25, 1, .25),
        f = "ANIM_MODE_SOLID",
        g = "ANIM_MODE_SPINNING",
        h = "ANIM_MODE_STOPPING",
        y = "ANIM_MODE_HIGHLIGHTING",
        C = (function() {
            function t(e) {
                this.animStartTime = 0, this.lastFrameStartTime = 0, this.animMode = f, this.segments = [], this.invalidated = !1, this.onInvalidate = e
            }
            var n = t.prototype;
            return n.invalidate = function() {
                this.invalidated || (this.invalidated = !0, this.onInvalidate())
            }, n.setAnimMode = function(t) {
                t !== this.animMode && (this.animMode = t, this.invalidate())
            }, n.startSpinning = function(n) {
                var t = n === void 0 ? {} : n,
                    r = t.count,
                    o = r === void 0 ? e : r;
                this.createSegmentsForSpinning({
                    spinCount: o
                }), this.animStartTime = this.lastFrameStartTime = Date.now(), this.setAnimMode(g)
            }, n.stopSpinning = function() {
                this.animMode === f || this.animMode === h || this.setAnimMode(h)
            }, n.spinOnce = function() {
                this.startSpinning({
                    count: 1
                })
            }, n.spinOnceIntoFullRing = function() {
                this.createSegmentsForSpinning({
                    spinCount: 1
                }), this.animStartTime = this.lastFrameStartTime = Date.now() - u / 2, this.setAnimMode(g)
            }, n.draw = function(t, n) {
                var e = n.bounds,
                    o = n.lineWidth,
                    a = Date.now() - this.lastFrameStartTime;
                switch (this.lastFrameStartTime = Date.now(), this.invalidated = !1, t.clearRect(-1, -1, e.width + 2, e.height + 2), this.animMode) {
                    case g: {
                        var i = a / u;
                        this.updateAndDrawSegmentsForSpinning(t, {
                            bounds: e,
                            lineWidth: o,
                            progressAmount: i
                        });
                        break
                    }
                    case h: {
                        var l = a / c;
                        this.updateAndDrawSegmentsForStopping(t, {
                            bounds: e,
                            lineWidth: o,
                            progressAmount: l
                        });
                        break
                    }
                    case f:
                        this.drawSolidCircle(t, {
                            bounds: e,
                            lineWidth: o
                        });
                        break;
                    default:
                        r("FBLogger")("ig_web").mustfix("unexpected animMode")
                }
            }, n.drawSolidCircle = function(t, n) {
                var e = n.bounds;
                t.save(), t.beginPath(), t.arc(e.centerX, e.centerY, e.radius, 0, 2 * Math.PI), t.stroke(), t.restore()
            }, n.createSegmentsForSpinning = function(t) {
                var e = t.spinCount,
                    n = 1 / m;
                this.createSegments({
                    delayIncrement: n,
                    spinCount: e,
                    useIterpolator: !0
                })
            }, n.createSegmentsForHighlighting = function() {
                var t = .5 / m;
                this.createSegments({
                    delayIncrement: t,
                    spinCount: e,
                    useIterpolator: !0
                })
            }, n.createSegments = function(t) {
                for (var e = t.delayIncrement, n = t.spinCount, r = t.useIterpolator, o = r === void 0 ? !0 : r, a = [], i = m; --i >= 0;) {
                    var l = o ? _(e * i) : e * i;
                    a.push(new b({
                        maxIterations: n,
                        segmentIndex: i,
                        startDelay: -l
                    }))
                }
                this.segments = a
            }, n.updateAndDrawSegmentsForSpinning = function(t, n) {
                var e = n.bounds,
                    r = n.lineWidth,
                    o = n.progressAmount;
                this.updateAndDrawSegments(t, {
                    bounds: e,
                    gradientRotationDuration: p,
                    lineWidth: r,
                    progressAmount: o,
                    ringRotationDuration: d
                })
            }, n.updateAndDrawSegmentsForStopping = function(t, n) {
                var e = n.bounds,
                    r = n.lineWidth,
                    o = n.progressAmount;
                t.save(), t.beginPath();
                var a = Date.now() - this.animStartTime,
                    i = a / d * 360 % 360,
                    l = !1;
                for (var s of this.segments) s.updateAndDrawForStopping(t, {
                    bounds: e,
                    lineWidth: r,
                    progressAmount: o,
                    ringRotation: i
                }), s.progress !== 1 && (l = !0);
                l || this.setAnimMode(f), t.stroke(), t.restore(), this.invalidate()
            }, n.updateAndDrawSegments = function(t, n) {
                var e = n.bounds,
                    o = n.lineWidth,
                    a = n.progressAmount,
                    i = n.ringRotationDuration;
                t.save(), t.beginPath();
                var l = Date.now() - this.animStartTime,
                    s = l / i * 360 % 360,
                    u = !1;
                for (var c of this.segments) {
                    switch (this.animMode) {
                        case g:
                            c.updateAndDrawForSpinning(t, {
                                bounds: e,
                                lineWidth: o,
                                progressAmount: a,
                                ringRotation: s
                            });
                            break;
                        default:
                            r("FBLogger")("ig_web").mustfix("unexpected animMode")
                    }
                    c.isTerminated() || (u = !0)
                }
                u || this.stopSpinning(), t.stroke(), t.restore(), this.invalidate()
            }, t
        })(),
        b = (function() {
            function t(t) {
                var n = t.segmentIndex,
                    r = t.startDelay,
                    o = t.maxIterations,
                    a = o === void 0 ? e : o;
                this.progress = 0, this.segmentIndex = n, this.startDelay = r, this.maxIterations = a
            }
            var n = t.prototype;
            return n.isTerminated = function() {
                return this.maxIterations === 0 && this.progress === 1
            }, n.updateAndDrawForSpinning = function(t, n) {
                var e = n.bounds,
                    r = n.lineWidth,
                    o = n.progressAmount,
                    a = n.ringRotation;
                this.startDelay < 0 && (this.startDelay += o), this.startDelay > 0 ? (this.progress += this.startDelay, this.startDelay = 0) : this.startDelay === 0 && (this.progress += o), this.progress > 1 && (this.maxIterations > 0 && this.maxIterations--, this.maxIterations !== 0 ? this.progress %= 1 : this.progress = 1);
                var i;
                this.progress < 0 ? i = 0 : this.progress < .5 ? (i = this.progress * 2, i = 1 - _(1 - i)) : (i = this.progress * 2 - 1, i = 1 - i, i = _(i)), this.drawSegment(t, {
                    activeStrokeWidth: r,
                    allowShrinkToZero: !0,
                    bounds: e,
                    ringRotation: a,
                    segmentSizeProgress: i
                })
            }, n.updateAndDrawForStopping = function(t, n) {
                var e = n.bounds,
                    r = n.lineWidth,
                    o = n.progressAmount,
                    a = n.ringRotation;
                this.progress < .5 && (this.progress = 1 - this.progress), this.progress += o, this.progress > 1 && (this.progress = 1);
                var i = this.progress * 2 - 1;
                i = 1 - i, i = _(i), this.drawSegment(t, {
                    activeStrokeWidth: r,
                    allowShrinkToZero: !0,
                    bounds: e,
                    ringRotation: a,
                    segmentSizeProgress: i
                })
            }, n.drawSegment = function(t, n) {
                var e = n.activeStrokeWidth,
                    r = n.allowShrinkToZero,
                    o = n.bounds,
                    a = n.ringRotation,
                    i = n.segmentSizeProgress;
                t.save();
                var l = 360 / m,
                    u = l * (1 - i);
                r || (u = Math.max(u, .1));
                var c = s + l * this.segmentIndex - l / 2,
                    d = a + (c - u / 2);
                if (r) {
                    var p = 2 * Math.PI * o.radius * u / 360;
                    p < e ? t.lineWidth = p : t.lineWidth = e
                }
                t.lineWidth !== e && (t.stroke(), t.beginPath());
                var _ = d * 2 * Math.PI / 360,
                    f = u * 2 * Math.PI / 360;
                t.moveTo(o.centerX + Math.cos(_) * o.radius, o.centerY + Math.sin(_) * o.radius), t.arc(o.centerX, o.centerY, o.radius, _, _ + f), t.lineWidth !== e && (t.stroke(), t.beginPath()), t.restore()
            }, t
        })();
    l.default = C
}), 98)