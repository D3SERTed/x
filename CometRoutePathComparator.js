__d("CometRoutePathComparator", ["$InternalEnum", "EnumType", "FBLogger", "nullthrows", "routeBuilderUtils"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored(["TAIL", "NUMERIC", "ASCII", "TOKEN", "ENUM"]);

    function s(e, t, n, r, o) {
        var a = u(e, n),
            i = u(t, r);
        return c(a, i, o)
    }

    function u(t, n) {
        var a = t.replace(/^\/|\/$/g, "");
        if (a === "") return [];
        var i = null,
            l = null,
            s = o("routeBuilderUtils").getPathParts(a).map(function(t, o) {
                if (t.isToken && t.optional ? i === null && (i = o) : l = o, !t.isToken) return d(e.ASCII, t.part, !1);
                if (t.catchAll) return d(e.TAIL, t.token, t.optional);
                var s = n[t.token];
                if (s == null) return r("FBLogger")("comet_infra").mustfix('CometRoutePathComparator is unable to find param "%s" for path "%s"', t.token, a), d(e.TOKEN, t.token, t.optional);
                var u = s.coercibleType;
                if (u != null) {
                    var c = r("EnumType").cast(s.enumType);
                    if (u === "INT" || u === "FLOAT" || u === "FBID" || c === 0) return d(e.NUMERIC, t.token, t.optional);
                    if (u === "ENUM") return d(e.ENUM, t.token, t.optional)
                }
                return d(e.TOKEN, t.token, t.optional)
            });
        if (i !== null && l !== null && i < l) {
            var u = 1,
                c = 10,
                m = {
                    rank: 0,
                    str: "",
                    type: e.TOKEN
                };
            for (var p of s.slice(i)) m.str += p.str + "/", p.type !== e.ENUM && (m.rank += p.rank / u, u *= c);
            m.rank === 0 && (m.rank = .5), s = s.slice(0, i), s.push(m)
        }
        return s
    }

    function c(t, n, o) {
        for (var a = t.toReversed(), i = n.toReversed(); a.length > 0 && i.length > 0;) {
            var l = r("nullthrows")(a.pop()),
                s = r("nullthrows")(i.pop());
            if (!(l.str === s.str && l.type === s.type && l.rank === s.rank)) {
                var u = l.rank - s.rank;
                if (u !== 0) return Math.sign(u);
                if (o || l.type === e.ASCII && s.type === e.ASCII) {
                    var c = m(l.str, s.str);
                    if (c !== 0) return c
                }
            }
        }
        var d = a.length - i.length;
        if (d !== 0 || o) return d;
        var p = t.map(function(e) {
                return e.str
            }).join("/"),
            _ = n.map(function(e) {
                return e.str
            }).join("/");
        return m(p, _)
    }

    function d(t, n, r) {
        var o = 0,
            a = r ? -.1 : 0;
        switch (t) {
            case e.TAIL:
                o = 3 + a;
                break;
            case e.TOKEN:
                o = 2 + a;
                break;
            case e.NUMERIC:
                o = 1 + a;
                break;
            case e.ENUM:
                o = .5;
                break;
            case e.ASCII:
                o = 0;
                break
        }
        return {
            rank: o,
            str: n,
            type: t
        }
    }

    function m(e, t) {
        return e < t ? -1 : e > t ? 1 : 0
    }
    l.PathPartType = e, l.compare = s, l.buildParts = u, l.compareParts = c
}), 98)