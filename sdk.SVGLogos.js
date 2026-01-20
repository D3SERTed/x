__d("sdk.SVGLogos", ["guid"], function(e, t, n, r, o, a, i) {
    "use strict";
    var l = "M90,212v-75h-27v-31h27v-25q0,-40 40,-40q15,0 24,2v26h-14q-16,0 -16,16v21h30l-5,31h-27v75",
        s = "a106 106,0,1,0,-32 0",
        u = "a106 106,1,0,1,-32 0";

    function d(e, t) {
        return Object.getOwnPropertyNames(t).forEach(function(n) {
            return e.setAttribute(n, t[n])
        }), e
    }

    function m(e, t, n) {
        return t = d(document.createElementNS("http://www.w3.org/2000/svg", t), n), e == null || e.appendChild(t), t
    }
    e = function(t) {
        return t = m(null, "svg", c("Object", "assign", !1, {
            viewBox: "0 0 100 100",
            preserveAspectRatio: "xMinYMin"
        }, t)), m(t, "line", {
            x1: "0",
            y1: "100",
            x2: "100",
            y2: "0",
            "stroke-width": "12"
        }), m(t, "line", {
            x1: "0",
            y1: "0",
            x2: "100",
            y2: "100",
            "stroke-width": "12"
        }), t
    }, t = function(t) {
        return t = m(null, "svg", c("Object", "assign", !1, {
            viewBox: "0 0 213 213",
            preserveAspectRatio: "xMinYMin"
        }, t)), m(t, "path", {
            d: l + s,
            class: "f_logo_circle"
        }), m(t, "path", {
            d: l + u,
            class: "f_logo_f"
        }), t
    }, r = function(t) {
        return t = m(null, "svg", c("Object", "assign", !1, {
            viewBox: "0 0 213 213",
            preserveAspectRatio: "xMinYMin"
        }, t)), m(t, "path", {
            d: l + s,
            class: "f_logo_circle",
            fill: "white"
        }), m(t, "path", {
            d: l + u,
            class: "f_logo_f",
            fill: "white"
        }), t
    }, o = function(t) {
        return t = m(null, "svg", c("Object", "assign", !1, {
            viewBox: "-2 -2 104 104",
            preserveAspectRatio: "xMinYMin"
        }, t)), m(t, "rect", {
            x: "5",
            y: "5",
            width: "91",
            height: "91",
            "stroke-width": "9",
            rx: "23",
            class: "ig_logo_body"
        }), m(t, "circle", {
            cx: "77",
            cy: "23",
            r: "6",
            class: "ig_logo_flash"
        }), m(t, "circle", {
            cx: "50",
            cy: "50",
            r: "21",
            "stroke-width": "9",
            class: "ig_logo_lens"
        }), t
    }, a = function(t) {
        var e = n("guid")();
        t = m(null, "svg", c("Object", "assign", !1, {
            viewBox: "-2 -2 104 104",
            preserveAspectRatio: "xMinYMin"
        }, t));
        var r = m(t, "defs", {}),
            o = m(r, "mask", {
                id: e
            });
        return m(o, "circle", {
            cx: "77",
            cy: "23",
            r: "6",
            fill: "white"
        }), m(o, "circle", {
            cx: "50",
            cy: "50",
            r: "21",
            "stroke-width": "9",
            stroke: "white"
        }), m(o, "rect", {
            x: "5",
            y: "5",
            width: "91",
            height: "91",
            "stroke-width": "9",
            rx: "23",
            stroke: "white",
            fill: "none"
        }), o = m(r, "linearGradient", {
            id: "purplepink",
            x1: "0",
            x2: ".15",
            y1: "0",
            y2: ".6"
        }), m(o, "stop", {
            offset: "12%",
            "stop-color": "rgb(88,85,214)"
        }), m(o, "stop", {
            offset: "85%",
            "stop-color": "rgb(215,27,122)"
        }), o = m(r, "radialGradient", {
            id: "yelloworange",
            cx: ".35",
            cy: "1",
            r: "2"
        }), m(o, "stop", {
            offset: "7%",
            "stop-color": "rgb(252,215,114)"
        }), m(o, "stop", {
            offset: "20%",
            "stop-color": "rgb(244,102,37)"
        }), m(o, "stop", {
            offset: "38%",
            "stop-color": "rgb(225,37,122)",
            "stop-opacity": "0"
        }), m(t, "rect", {
            x: "1",
            y: "1",
            width: "99",
            height: "99",
            "stroke-width": "0",
            rx: "23",
            fill: "url(#purplepink)",
            style: "mask: url(#" + e + ")"
        }), m(t, "rect", {
            x: "1",
            y: "1",
            width: "99",
            height: "99",
            "stroke-width": "0",
            rx: "23",
            fill: "url(#yelloworange)",
            style: "mask: url(#" + e + ")"
        }), t
    }, i.close = e, i.facebook = t, i.facebookWhite = r, i.instagram = o, i.instagramColor = a
}, 98)