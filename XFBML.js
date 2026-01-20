__d("XFBML", ["Assert", "Log", "runOnce", "sdk.Observable"], function(e, t, n, r, o, a, i) {
    var l = {},
        s = {},
        u = 0,
        d = new(r("sdk.Observable")).Observable;

    function m(e, t) {
        return (e[t] + "").trim()
    }

    function p(e) {
        return l[m(e, "nodeName").toLowerCase()]
    }

    function _(e) {
        var t = m(e, "className").split(/\s+/).filter(function(e) {
            return Object.prototype.hasOwnProperty.call(s, e)
        });
        if (t.length !== 0 && (e.getAttribute("fb-xfbml-state") || !e.childNodes || e.childNodes.length === 0 || e.childNodes.length === 1 && e.childNodes[0].nodeType === 3 || e.children.length === 1 && m(e.children[0], "className") === "fb-xfbml-parse-ignore")) return s[t[0]]
    }

    function f(e) {
        var t = {};
        return c("Array", "from", !1, e.attributes).forEach(function(e) {
            t[m(e, "name")] = m(e, "value")
        }), t
    }

    function g(e, t, o) {
        if (n("Assert").isTrue(e && e.nodeType && e.nodeType === 1 && !!e.getElementsByTagName, "Invalid DOM node passed to FB.XFBML.parse()"), n("Assert").isFunction(t, "Invalid callback passed to FB.XFBML.parse()"), e != null) {
            var a = ++u;
            r("Log").info("XFBML Parsing Start %s", a);
            var i = 1,
                l = 0,
                s = function() {
                    i--, i === 0 && (r("Log").info("XFBML Parsing Finish %s, %s tags found", a, l), t != null && t(), d.inform("render", [a, l])), n("Assert").isTrue(i >= 0, "onrender() has been called too many times")
                };
            c("Array", "from", !1, e.getElementsByTagName("*")).forEach(function(e) {
                if (!(o !== !0 && e.getAttribute("fb-xfbml-state")) && e.nodeType === 1) {
                    var t = p(e) || _(e);
                    if (t != null) {
                        i++, l++;
                        var r = new t.ctor(e, t.xmlns, t.localName, f(e));
                        r.subscribe("render", n("runOnce")(function() {
                            e.setAttribute("fb-xfbml-state", "rendered"), s()
                        })), t = function t() {
                            e.getAttribute("fb-xfbml-state") == "parsed" ? d.subscribe("render.queue", t) : (e.setAttribute("fb-xfbml-state", "parsed"), r.process())
                        }, t()
                    }
                }
            }), d.inform("parse", [a, l]);
            var m = 3e4;
            window.setTimeout(function() {
                i > 0 && r("Log").warn("%s tags failed to render in %s ms", i, m)
            }, m), s()
        }
    }
    d.subscribe("render", function() {
        var e = d.getSubscribers("render.queue");
        d.clearSubscribers("render.queue"), e.forEach(function(e) {
            e([])
        })
    }), e = {
        registerTag: function(t) {
            var e = t.xmlns + ":" + t.localName;
            e === "fb:customerchat" && l[e] != null || (n("Assert").isUndefined(l[e], e + " already registered"), l[e] = t, s[t.xmlns + "-" + t.localName] = t)
        },
        parse: function(t, n) {
            g((t = t) != null ? t : document.body, (t = n) != null ? t : function() {}, !0)
        },
        parseNew: function() {
            g(document.body, function() {}, !1)
        },
        subscribe: d.subscribe,
        unsubscribe: d.unsubscribe
    }, t = e, i.default = t
}, 98)