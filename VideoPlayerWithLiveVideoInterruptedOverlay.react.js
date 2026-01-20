__d("VideoPlayerWithLiveVideoInterruptedOverlay.react", ["fbt", "FDSLoadingAnimation.react", "FDSTextPairing.react", "VideoPlayerHooks", "VideoPlayerInteractionOverlay.react", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u, c = e || (e = o("react"));

    function d() {
        var e = (u || (u = o("VideoPlayerHooks"))).useStreamInterrupted(),
            t = u.useIsLiveRewindActive();
        return !e || t ? null : c.jsx(o("VideoPlayerInteractionOverlay.react").VideoPlayerInteractionOverlay, {
            children: c.jsxs("div", {
                className: "x6s0dn4 x18l40ae x1ey2m1c x9f619 x78zum5 xdt5ytf xtijo5x x1o0tod xl56j7k x10l6tqk x13vifvy",
                children: [c.jsx("div", {
                    children: c.jsx(r("FDSTextPairing.react"), {
                        body: s._( /*BTDS*/ "The broadcast is waiting for a signal. It should resume shortly."),
                        bodyColor: "white",
                        headline: s._( /*BTDS*/ "Waiting for Live Video Signal"),
                        headlineColor: "white",
                        level: 2,
                        textAlign: "center"
                    })
                }), c.jsx("div", {
                    className: "xc9qbxq x1sy10c2 x1n2onr6 x14qfxbe",
                    children: c.jsx(r("FDSLoadingAnimation.react"), {
                        size: 36
                    })
                })]
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)