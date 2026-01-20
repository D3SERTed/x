__d("VideoPlayerCaptionsArea.react", ["VideoPlayerCaptions.react", "VideoPlayerContexts", "VideoPlayerHooks", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c = e || (e = o("react")),
        d = e,
        m = d.useReducer,
        p = d.useState;

    function _(e, t) {
        switch (t.type) {
            case "reserve":
                return e.concat(t.reservation);
            case "release":
                return e.filter(function(e) {
                    return e !== t.reservation
                });
            default:
                return e
        }
    }

    function f(e) {
        var t = e.children,
            n = m(_, []),
            a = n[0],
            i = n[1],
            l = p({
                release: function(t) {
                    i({
                        reservation: t,
                        type: "release"
                    })
                },
                reserve: function(t) {
                    return i({
                        reservation: t,
                        type: "reserve"
                    }), t
                }
            }),
            d = l[0],
            f = (s || (s = o("VideoPlayerHooks"))).useCaptionsVisible();
        return c.jsx((u || (u = o("VideoPlayerContexts"))).VideoPlayerCaptionsReservationActionsContext.Provider, {
            value: d,
            children: c.jsxs(u.VideoPlayerCaptionsReservationsContext.Provider, {
                value: a,
                children: [f ? c.jsx(r("VideoPlayerCaptions.react"), {}) : null, t]
            })
        })
    }
    f.displayName = f.name + " [from " + i.id + "]", l.default = f
}), 98)