__d("PolarisLayoutIntervals", [], (function(t, n, r, o, a, i) {
    "use strict";

    function e(e, t) {
        var n = {
            animationFrameId: null,
            intervalId: null
        };
        return n.intervalId = window.setInterval(function() {
            n.animationFrameId = window.requestAnimationFrame(e)
        }, t), n
    }

    function l(e) {
        if (e != null) {
            var t = e.animationFrameId,
                n = e.intervalId;
            t != null && window.cancelAnimationFrame(t), n != null && window.clearInterval(n)
        }
    }
    i.setLayoutInterval = e, i.clearLayoutInterval = l
}), 66)