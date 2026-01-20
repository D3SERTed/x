__d("IGRouter_DO_NOT_USE.react", ["browserHistory_DO_NOT_USE", "mapObject", "path-to-regexp", "react", "react-compiler-runtime", "useCurrentRoute"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["ref"],
        s, u, c = u || (u = o("react"));

    function d(e, t) {
        var n = t.exact,
            r = n === void 0 ? !1 : n,
            a = t.path,
            i = t.strict,
            l = i === void 0 ? !1 : i,
            s = [],
            u = o("path-to-regexp").pathToRegexp(a, s, {
                end: r,
                strict: l
            }),
            c = u.exec(e);
        if (c == null) return null;
        var d = c[0],
            m = babelHelpers.arrayLikeToArray(c).slice(1),
            p = e === d;
        return r && !p ? null : {
            params: s.reduce(function(e, t, n) {
                return e[t.name] = m[n], e
            }, {}),
            path: a
        }
    }

    function m() {
        return o("browserHistory_DO_NOT_USE").browserHistory
    }

    function p() {
        return o("browserHistory_DO_NOT_USE").browserHistory.location
    }

    function _(t) {
        function n(n) {
            var i, l = o("react-compiler-runtime").c(15),
                u, d;
            l[0] !== n ? (d = n.ref, u = babelHelpers.objectWithoutPropertiesLoose(n, e), l[0] = n, l[1] = u, l[2] = d) : (u = l[1], d = l[2]);
            var m = (i = r("useCurrentRoute")()) != null ? i : {
                    params: {},
                    url: "/"
                },
                _ = p(),
                f;
            l[3] !== m.params ? (f = (s || (s = r("mapObject")))(m.params, a), l[3] = m.params, l[4] = f) : f = l[4];
            var g = f,
                h;
            l[5] !== g || l[6] !== m.url ? (h = {
                params: g,
                path: m.url
            }, l[5] = g, l[6] = m.url, l[7] = h) : h = l[7];
            var y;
            l[8] !== _ || l[9] !== h ? (y = {
                history: o("browserHistory_DO_NOT_USE").browserHistory,
                location: _,
                match: h
            }, l[8] = _, l[9] = h, l[10] = y) : y = l[10];
            var C = y,
                b;
            return l[11] !== u || l[12] !== d || l[13] !== C ? (b = c.jsx(t, babelHelpers.extends({
                ref: d
            }, u, C)), l[11] = u, l[12] = d, l[13] = C, l[14] = b) : b = l[14], b
        }

        function a(e) {
            return e != null ? String(e) : e
        }
        return n
    }
    l.igMatchPath = d, l.useIGHistory = m, l.useIGLocation = p, l.withIGRouter = _
}), 98)