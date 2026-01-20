__d("MWPActor.react", ["Actor", "CurrentMessengerUser", "I64", "gkx", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = e,
        d = c.createContext,
        m = c.useContext,
        p = c.useMemo,
        _ = d();

    function f() {
        var e = m(_),
            t = o("Actor").useActor(),
            n = t[0],
            r = p(function() {
                return (s || (s = o("I64"))).of_string(n)
            }, [n]),
            a = o("CurrentMessengerUser").getPageMessagingMailboxId(),
            i = p(function() {
                return a !== "0" ? (s || (s = o("I64"))).of_string(a) : null
            }, [a]),
            l = p(function() {
                return e != null ? e : i != null ? i : r
            }, [r, e, i]);
        return l
    }

    function g() {
        return y() != null
    }

    function h() {
        return r("gkx")("3378")
    }

    function y() {
        var e = o("CurrentMessengerUser").getPageMessagingMailboxId();
        return e === "0" ? null : e
    }

    function C(e) {
        var t = e.actorId,
            n = e.children;
        return t != null ? u.jsx(_.Provider, {
            value: t,
            children: n
        }, (s || (s = o("I64"))).to_string(t)) : n
    }
    C.displayName = C.name + " [from " + i.id + "]", l.useActor = f, l.isAPPlus = g, l.isPromode = h, l.getAPPlusMailboxId = y, l.MWPActorProvider = C
}), 98)