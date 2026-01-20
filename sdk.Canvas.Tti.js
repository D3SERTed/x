__d("sdk.Canvas.Tti", ["sdk.RPC", "sdk.Runtime"], function(t, r, n, l, o, a, i) {
    function e(e, t) {
        t = {
            appId: n("sdk.Runtime").getClientID(),
            time: Date.now(),
            name: t
        }, t = [t], e && t.push(function(t) {
            e(t.result)
        }), n("sdk.RPC").remote.logTtiMessage.apply(null, t)
    }

    function t() {
        e(null, "StartIframeAppTtiTimer")
    }

    function r(t) {
        e(t, "StopIframeAppTtiTimer")
    }

    function l(t) {
        e(t, "RecordIframeAppTti")
    }
    n("sdk.RPC").stub("logTtiMessage"), o = {
        setDoneLoading: l,
        startTimer: t,
        stopTimer: r
    }, a = o, i.default = a
}, 98)