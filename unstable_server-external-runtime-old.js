__d("unstable_server-external-runtime-old", ["Promise"], (function(t, n, r, o, a, i) {
    var e;
    (function() {
        function r(e) {
            e = e.querySelectorAll("template");
            for (var t = 0; t < e.length; t++) a(e[t])
        }

        function o(e) {
            function t(e) {
                for (var t = 0; t < e.length; t++)
                    for (var n = e[t].addedNodes, r = 0; r < n.length; r++) n[r].parentNode && a(n[r])
            }
            var n = new MutationObserver(t);
            n.observe(e, {
                childList: !0
            }), window.addEventListener("DOMContentLoaded", function() {
                t(n.takeRecords()), n.disconnect()
            })
        }

        function a(e) {
            if (e.nodeType === 1 && e.dataset) {
                var t = e.dataset;
                t.rxi != null ? (u(t.bid, t.dgst, t.msg, t.stck, t.cstck), e.remove()) : t.rri != null ? (d(t.bid, t.sid, JSON.parse(t.sty)), e.remove()) : t.rci != null ? (c(t.bid, t.sid), e.remove()) : t.rsi != null && (m(t.sid, t.pid), e.remove())
            }
        }
        var i, l = new Map,
            s = [],
            u = function(t, n, r, o, a) {
                var e = document.getElementById(t);
                e && (t = e.previousSibling, t.data = "$!", e = e.dataset, n && (e.dgst = n), r && (e.msg = r), o && (e.stck = o), a && (e.cstck = a), t._reactRetry && t._reactRetry())
            },
            c = function(n, r) {
                function e() {
                    i = performance.now();
                    var e = s;
                    s = [];
                    for (var n = 0; n < e.length; n += 2) {
                        var r = e[n],
                            o = e[n + 1],
                            a = r.parentNode;
                        if (a) {
                            var l = r.previousSibling,
                                u = 0;
                            do {
                                if (r && r.nodeType === 8) {
                                    var c = r.data;
                                    if (c === "/$" || c === "/&") {
                                        if (u === 0) break;
                                        u--
                                    } else c !== "$" && c !== "$?" && c !== "$~" && c !== "$!" && c !== "&" || u++
                                }
                                c = r.nextSibling, a.removeChild(r), r = c
                            } while (r);
                            for (var d = []; o.firstChild;) d.push(o.firstChild), a.insertBefore(o.firstChild, r);
                            l.data = "$", t.__onSSRInject && t.__onSSRInject(d), l._reactRetry && l._reactRetry()
                        }
                    }
                }(r = document.getElementById(r)) && (r.parentNode.removeChild(r), (n = document.getElementById(n)) && (n.previousSibling.data = "$~", s.push(n, r), s.length === 2 && e()))
            },
            d = function(r, o, a) {
                function t(e) {
                    this._p = null, e()
                }
                for (var i = new Map, s = document, d, m, p = s.querySelectorAll("link[data-precedence],style[data-precedence]"), _ = [], f = 0; m = p[f++];) m.getAttribute("media") === "not all" ? _.push(m) : (m.tagName === "LINK" && l.set(m.getAttribute("href"), m), i.set(m.dataset.precedence, d = m));
                p = 0, m = [];
                var g, h;
                for (f = !0;;) {
                    if (f) {
                        var y = a[p++];
                        if (!y) {
                            f = !1, p = 0;
                            continue
                        }
                        var C = !1,
                            b = 0,
                            v = y[b++];
                        if (h = l.get(v)) {
                            var S = h._p;
                            C = !0
                        } else {
                            for (h = s.createElement("link"), h.href = v, h.rel = "stylesheet", h.dataset.precedence = g = y[b++]; S = y[b++];) h.setAttribute(S, y[b++]);
                            S = h._p = new(e || (e = n("Promise")))(function(e, n) {
                                h.onload = t.bind(h, e), h.onerror = t.bind(h, n)
                            }), l.set(v, h)
                        }
                        if (v = h.getAttribute("media"), !S || v && !window.matchMedia(v).matches || m.push(S), C) continue
                    } else {
                        if (h = _[p++], !h) break;
                        g = h.getAttribute("data-precedence"), h.removeAttribute("media")
                    }
                    C = i.get(g) || d, C === d && (d = h), i.set(g, h), C ? C.parentNode.insertBefore(h, C.nextSibling) : (C = s.head, C.insertBefore(h, C.firstChild))
                }(a = document.getElementById(r)) && (a.previousSibling.data = "$~"), (e || (e = n("Promise"))).all(m).then(c.bind(null, r, o), u.bind(null, r, "CSS failed to load"))
            },
            m = function(t, n) {
                for (t = document.getElementById(t), n = document.getElementById(n), t.parentNode.removeChild(t); t.firstChild;) n.parentNode.insertBefore(t.firstChild, n);
                n.parentNode.removeChild(n)
            };
        (function() {
            addEventListener("submit", function(e) {
                if (!e.defaultPrevented) {
                    var t = e.target,
                        n = e.submitter,
                        r = t.action,
                        o = n;
                    if (n) {
                        var a = n.getAttribute("formAction");
                        a != null && (r = a, o = null)
                    }
                    r === "javascript:throw new Error('React form unexpectedly submitted.')" && (e.preventDefault(), o ? (e = document.createElement("input"), e.name = o.name, e.value = o.value, o.parentNode.insertBefore(e, o), o = new FormData(t), e.parentNode.removeChild(e)) : o = new FormData(t), e = t.ownerDocument || t, (e.$$reactFormReplay = e.$$reactFormReplay || []).push(t, n, o))
                }
            })
        })();
        var p = performance.getEntriesByType ? performance.getEntriesByType("paint") : [];
        if (0 < p.length ? i = p[0].startTime : requestAnimationFrame(function() {
                i = performance.now()
            }), document.body != null) document.readyState === "loading" && o(document.body), r(document.body);
        else {
            var _ = new MutationObserver(function() {
                document.body != null && (document.readyState === "loading" && o(document.body), r(document.body), _.disconnect())
            });
            _.observe(document.documentElement, {
                childList: !0
            })
        }
    })()
}), null)