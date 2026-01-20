__d("IGWebPreCallProvider.react", ["CometRelay", "IGWebPreCallContext", "IGWebPreCallContextSingleton", "react", "react-compiler-runtime", "useStable"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useEffect;

    function c(e) {
        var t = o("react-compiler-runtime").c(9),
            n = e.children,
            a = o("CometRelay").useRelayEnvironment(),
            i;
        t[0] !== a ? (i = function() {
            return o("IGWebPreCallContextSingleton").create({
                relayEnvironment: a
            })
        }, t[0] = a, t[1] = i) : i = t[1];
        var l = r("useStable")(i),
            c, d;
        t[2] !== l || t[3] !== a ? (c = function() {
            l && (o("IGWebPreCallContextSingleton").init(a), l.callInviteModel.startListening({
                callsBlocked: !1
            }))
        }, d = [l, a], t[2] = l, t[3] = a, t[4] = c, t[5] = d) : (c = t[4], d = t[5]), u(c, d);
        var m;
        return t[6] !== n || t[7] !== l ? (m = s.jsx(r("IGWebPreCallContext").Provider, {
            value: l,
            children: n
        }), t[6] = n, t[7] = l, t[8] = m) : m = t[8], m
    }
    l.default = c
}), 98)