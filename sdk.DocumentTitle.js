__d("sdk.DocumentTitle", [], function(m, _, n, r, o, a) {
    var e = document.title,
        t = null,
        i = 1500,
        l = null,
        s = !1;

    function u() {
        t !== null ? s ? d() : c(t) : (clearInterval(l), l = null, d())
    }

    function c(e) {
        document.title = e, s = !0
    }

    function d() {
        p(e), s = !1
    }

    function m() {
        return e
    }

    function p(e) {
        document.title = e
    }

    function _(e) {
        return t = e, l === null && (l = setInterval(u, i)), {
            stop: function() {
                t = null
            }
        }
    }
    a.get = m, a.set = p, a.blink = _
}, 66)