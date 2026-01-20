__d("VideoPlayerGlobalComponents.react", ["CometAudioManager.react", "GlobalVideoPorts.react", "VideoAutoplayManagerX.react", "cr:1049", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.Fragment,
        c = n("cr:1049") != null ? n("cr:1049") : u;

    function d(e) {
        var t = e.children;
        return s.jsx(r("GlobalVideoPorts.react"), {
            children: s.jsx(r("CometAudioManager.react"), {
                children: s.jsx(r("VideoAutoplayManagerX.react"), {
                    children: s.jsx(c, {
                        children: t
                    })
                })
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)