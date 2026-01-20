__d("FBPixelEndpoint", ["invariant", "FBEventsParamList", "FBEventsUtils"], function(m, t, n, r, o, a, i, l) {
    "use strict";
    var e = "https://www.facebook.com/tr/",
        s = location.href,
        u = window.top !== window,
        c = document.referrer;

    function d(e, t, r, o) {
        o === void 0 && (o = {});
        var a = new(n("FBEventsParamList"));
        a.append("id", e), a.append("ev", t), a.append("dl", s), a.append("rl", c), a.append("if", u), a.append("ts", new Date().valueOf()), a.append("cd", r), a.append("sw", window.screen.width), a.append("sh", window.screen.height);
        for (e in o) a.append(e, o[e]);
        return a
    }

    function m(t, n, r, o) {
        t = d(t, n, r, o), n = t.toQueryString(), 2048 > (e + "?" + n).length ? p(e, n) : _(e, t)
    }

    function p(e, t) {
        var n = new Image;
        n.src = e + "?" + t
    }

    function _(e, t) {
        var n = "fb" + Math.random().toString().replace(".", ""),
            o = document.createElement("form");
        o.method = "post", o.action = e, o.target = n, o.acceptCharset = "utf-8", o.style.display = "none", e = !!(window.attachEvent && !window.addEventListener), e = e ? '<iframe name="' + n + '">' : "iframe";
        var a = document.createElement(e);
        a instanceof HTMLIFrameElement || l(0, 20659), a.src = "javascript:false", a.id = n, a.name = n, o.appendChild(a), r("FBEventsUtils").listenOnce(a, "load", function() {
            t.each(function(e, t) {
                var n = document.createElement("input");
                n.name = e, n.value = t, o.appendChild(n)
            }), r("FBEventsUtils").listenOnce(a, "load", function() {
                var e;
                (e = o.parentNode) == null || e.removeChild(o)
            }), o.submit()
        }), (e = document.body) == null || e.appendChild(o)
    }
    i.sendEvent = m
}, 98)