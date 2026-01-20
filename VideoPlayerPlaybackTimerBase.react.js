__d("VideoPlayerPlaybackTimerBase.react", ["getFormattedTimestamp", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react"));

    function u(e) {
        var t = e.currentTime,
            n = e.duration;
        return s.jsxs("div", {
            className: "x14ctfv x1rg5ohu x1pg5gke xss6m8b x7h9g57 xf6vk7d xpcyujq x9hgts1 x2b8uid x27saw0 x3ajldb",
            children: [s.jsx("span", {
                className: "x1s688f x15hfatp",
                children: r("getFormattedTimestamp")(t)
            }), n != null && s.jsxs(s.Fragment, {
                children: [s.jsx("span", {
                    children: " / "
                }), s.jsx("span", {
                    children: r("getFormattedTimestamp")(n)
                })]
            })]
        })
    }
    u.displayName = u.name + " [from " + i.id + "]", l.default = u
}), 98)