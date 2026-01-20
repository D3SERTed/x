__d("PolarisToastWrapper.react", ["cx", "BasePortal.react", "PolarisEventLoop", "PolarisMiniToast.react", "PolarisReactRedux.react", "PolarisSnackbar.react", "joinClasses", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = (function(e) {
            function t(t) {
                var n;
                return n = e.call(this, t) || this, n.$1 = null, n.state = {
                    currentToast: t.toast,
                    hasNextToast: !1,
                    nextToast: null
                }, n
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentWillUnmount = function() {
                r("PolarisEventLoop").clearTimeout(this.$1)
            }, t.getDerivedStateFromProps = function(t, n) {
                return n.currentToast !== t.toast ? {
                    hasNextToast: !0,
                    nextToast: t.toast
                } : null
            }, n.componentDidUpdate = function(t, n) {
                var e = this;
                !n.hasNextToast && this.state.hasNextToast && (r("PolarisEventLoop").clearTimeout(this.$1), this.$1 = r("PolarisEventLoop").setTimeout(function() {
                    e.$1 = null, e.setState(function(e) {
                        return {
                            currentToast: e.nextToast,
                            hasNextToast: !1,
                            nextToast: null
                        }
                    })
                }, 200))
            }, n.render = function() {
                var e = this.state.currentToast,
                    t = r("joinClasses")(this.props.className, "_acb3"),
                    n = "_acb4" + (this.state.hasNextToast ? " _acb5" : ""),
                    o = r("joinClasses")(this.props.className, "_acb6"),
                    a = "_acb7" + (this.state.hasNextToast ? " _acb8" : ""),
                    i = null,
                    l = null;
                if (e) switch (e == null ? void 0 : e.toastType) {
                    case "MINI_TOAST":
                        i = u.jsx(r("PolarisMiniToast.react"), {
                            className: "_acb9",
                            text: e.text
                        });
                        break;
                    case "DEFAULT_TOAST":
                    default:
                        l = u.jsx(r("PolarisSnackbar.react"), {
                            actionText: e.actionText,
                            className: "_acba",
                            onActionClick: e.actionHandler,
                            text: e.text
                        });
                        break
                }
                return u.jsxs(r("BasePortal.react"), {
                    children: [u.jsx("div", {
                        className: t,
                        children: u.jsx("div", {
                            className: n,
                            children: l
                        })
                    }), u.jsx("div", {
                        className: o,
                        children: u.jsx("div", {
                            className: a,
                            children: i
                        })
                    })]
                })
            }, t
        })(u.PureComponent);

    function d(e) {
        return {
            toast: e.toasts.toast
        }
    }
    var m = o("PolarisReactRedux.react").connect(d)(c);
    l.default = m
}), 98)