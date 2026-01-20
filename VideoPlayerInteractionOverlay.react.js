__d("VideoPlayerInteractionOverlay.react", ["VideoPlayerHooks", "react", "stylex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = s || (s = o("react")),
        d = {
            hiddenCursor: {
                cursor: "xjfk50j",
                $$css: !0
            },
            pointer: {
                cursor: "x1ypdohk",
                $$css: !0
            },
            root: {
                bottom: "x1ey2m1c",
                boxSizing: "x9f619",
                insetInlineEnd: "xtijo5x",
                insetInlineStart: "x1o0tod",
                position: "x10l6tqk",
                top: "x13vifvy",
                $$css: !0
            }
        };

    function m(t) {
        var n = t.children,
            a = t.pressInteraction,
            i = t.ref,
            l = t.style,
            s = t.xstyle,
            m = a == null ? void 0 : a.handler,
            p = a == null ? void 0 : a.onPressStart,
            _ = a == null ? void 0 : a.onMouseEnter,
            f = a == null ? void 0 : a.onMouseLeave,
            g = (u || (u = o("VideoPlayerHooks"))).useIsFullscreen(),
            h = u.useIsMouseIdle();
        return c.jsx("div", {
            className: (e || (e = r("stylex")))(d.root, !!m && d.pointer, g && h && d.hiddenCursor, s),
            onClick: m,
            onMouseEnter: _,
            onMouseLeave: f,
            onPointerDown: p,
            ref: i,
            role: "presentation",
            style: l,
            children: n
        })
    }
    m.displayName = m.name + " [from " + i.id + "]";
    var p = m;
    l.VideoPlayerInteractionOverlay = p
}), 98)