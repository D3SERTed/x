__d("getFacebookOriginForTarget", ["Log"], function(e, t, n, r, o, a, i) {
    function e(e, t) {
        t === void 0 && (t = top);
        var n = 0,
            o = !1,
            a = 200;
        window.addEventListener("message", function(n) {
            n.source === t && n.data.xdArbiterAck && (/\.facebook\.(com|net)$/.test(n.origin) && /^https:/.test(n.origin) ? o === !1 && (o = !0, r("Log").debug("initXdArbiter got xdArbiterAck from " + n.origin), e(n.origin)) : r("Log").error("xdAbiterAck was not from Facebook: ", n.origin))
        }, !1), t.postMessage({
            xdArbiterSyn: !0
        }, "*"), n = window.setInterval(function() {
            !o && a > 0 ? (a--, r("Log").debug("resending xdArbiterSyn"), t.postMessage({
                xdArbiterSyn: !0
            }, "*")) : window.clearInterval(n)
        }, 200)
    }
    i.default = e
}, 98)