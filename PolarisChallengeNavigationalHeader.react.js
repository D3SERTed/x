__d("PolarisChallengeNavigationalHeader.react", ["PolarisChallengeActions", "PolarisDesktopNav.react", "PolarisNavigationalHeader.react", "PolarisReactRedux.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = o("react-compiler-runtime").c(10),
            n = e.mobileBorderDisabled,
            a = e.title,
            i = e.backDisabled,
            l;
        t[0] !== n ? (l = {
            0: "",
            1: "x15ozc13"
        } [(n === !0) << 0], t[0] = n, t[1] = l) : l = t[1];
        var u = a !== void 0 ? a : null,
            c;
        return t[2] !== e.backDisabled || t[3] !== e.nextStepLabel || t[4] !== e.onCancel || t[5] !== e.onNextStep || t[6] !== e.onReset || t[7] !== l || t[8] !== u ? (c = s.jsx(r("PolarisNavigationalHeader.react"), {
            backDisabled: i,
            className: l,
            nextStepLabel: e.nextStepLabel,
            onBack: e.onReset,
            onCancel: e.onCancel,
            onNextStep: e.onNextStep,
            title: u
        }), t[2] = e.backDisabled, t[3] = e.nextStepLabel, t[4] = e.onCancel, t[5] = e.onNextStep, t[6] = e.onReset, t[7] = l, t[8] = u, t[9] = c) : c = t[9], c
    }

    function c() {
        return s.jsx(r("PolarisDesktopNav.react"), {
            hideSignUpAndLogInText: !0
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";
    var d = (function(e) {
        function t() {
            for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++) r[a] = arguments[a];
            return t = e.call.apply(e, [this].concat(r)) || this, t.$3 = function() {
                !t.props.backDisabled && t.props.navigation.back != null && t.props.onReset(t.props.navigation.back)
            }, t.$1 = function() {
                !t.props.backDisabled && t.props.navigation.dismiss != null && o("PolarisChallengeActions").dismissChallenge(t.props.navigation.dismiss)
            }, t.$2 = function() {
                t.props.onNextStep && t.props.onNextStep(t.props.navigation.forward)
            }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
        }
        babelHelpers.inheritsLoose(t, e);
        var n = t.prototype;
        return n.render = function() {
            var e = this.props,
                t = e.backDisabled,
                n = e.mobileBorderDisabled,
                r = e.navigation,
                o = e.nextStepLabel,
                a = e.onNextStep,
                i = e.title,
                l = r.back,
                d = r.dismiss,
                m = l != null || d != null || a;
            return s.jsxs("header", {
                className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xtijo5x x1o0tod xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl xixxii4 x13vifvy x11njtxf x1n327nk",
                children: [m && s.jsx("div", {
                    className: "x1gfrbtl",
                    children: s.jsx(u, {
                        backDisabled: l != null ? t : void 0,
                        mobileBorderDisabled: n,
                        nextStepLabel: o,
                        onCancel: d != null ? this.$1 : void 0,
                        onNextStep: a ? this.$2 : void 0,
                        onReset: l != null ? this.$3 : void 0,
                        title: i
                    })
                }), s.jsx("div", {
                    className: "x1s85apg xlmzvte",
                    children: s.jsx(c, {})
                })]
            })
        }, t
    })(s.Component);
    d.defaultProps = {
        mobileBorderDisabled: !0
    };
    var m = {
            onReset: o("PolarisChallengeActions").resetChallenge
        },
        p = o("PolarisReactRedux.react").connect(null, m)(d);
    l.default = p
}), 98)