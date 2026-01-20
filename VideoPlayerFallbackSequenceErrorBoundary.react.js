__d("VideoPlayerFallbackSequenceErrorBoundary.react", ["react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), o = 0; o < n; o++) r[o] = arguments[o];
                return t = e.call.apply(e, [this].concat(r)) || this, t.state = {
                    allErrors: [],
                    attemptIndex: 0,
                    lastError: null,
                    state: "attempt"
                }, t.suppressReactDefaultErrorLoggingIUnderstandThisWillMakeBugsHarderToFindAndFix = !0, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e), t.getDerivedStateFromError = function(t) {
                return {
                    lastError: t,
                    state: "caught"
                }
            };
            var n = t.prototype;
            return n.componentDidCatch = function() {
                var e = this.props,
                    t = e.logFallbackOnError,
                    n = e.shouldAttemptAgain,
                    r = this.state;
                switch (r.state) {
                    case "attempt":
                        break;
                    case "caught":
                        n(r) ? (t(r), this.setState({
                            allErrors: [].concat(r.allErrors, [r.lastError]),
                            attemptIndex: r.attemptIndex + 1,
                            lastError: null,
                            state: "attempt"
                        })) : this.setState({
                            allErrors: [].concat(r.allErrors, [r.lastError]),
                            state: "fatal"
                        });
                        break;
                    case "fatal":
                        break
                }
            }, n.render = function() {
                var e = this.props,
                    t = e.renderAttempt,
                    n = e.selectErrorToRethrow,
                    r = this.state;
                switch (r.state) {
                    case "attempt":
                        return t(r);
                    case "caught":
                        return null;
                    case "fatal":
                        throw n(r)
                }
            }, t
        })(s.PureComponent);
    l.default = u
}), 98)