__d("sdk.Content", ["Log", "sdk.UA", "sdk.domReady"], function(c, t, n, r, o, a, i) {
    "use strict";
    var e, l;

    function s(t, o) {
        return o || (e ? o = e : (e = o = document.getElementById("fb-root"), o || (r("Log").warn('The "fb-root" div has not been created, auto-creating'), e = o = document.createElement("div"), o.id = "fb-root", n("sdk.UA").ie() || !document.body ? n("sdk.domReady")(function() {
            o && document.body && document.body.appendChild(o)
        }) : document.body.appendChild(o)), o.className += " fb_reset")), o.appendChild(t), t
    }

    function u(e) {
        if (!l) {
            l = document.createElement("div");
            var t = l.style;
            t.position = "absolute", t.top = "-10000px", t.width = "0", t.height = "0", l = s(l)
        }
        return s(e, l)
    }

    function c(e, t) {
        var n = document.createElement("form");
        n.action = e.url, n.target = e.target, n.method = t ? "GET" : "POST", u(n);
        for (t in e.params)
            if (Object.prototype.hasOwnProperty.call(e.params, t)) {
                var r = e.params[t];
                if (r != null) {
                    var o = document.createElement("input");
                    o.name = t, o.value = r, n.appendChild(o)
                }
            } n.submit(), n.parentNode && n.parentNode.removeChild(n)
    }
    i.append = s, i.appendHidden = u, i.submitToTarget = c
}, 98)