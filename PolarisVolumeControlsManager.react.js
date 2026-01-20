__d("PolarisVolumeControlsManager.react", ["PolarisVideoConstants", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useContext,
        d = u.useMemo,
        m = u.useState,
        p = {
            audioState: o("PolarisVideoConstants").AUDIO_STATES.on,
            enabled: !1,
            setAudioState: function() {},
            setVolume: function() {},
            toggleAudioState: function() {},
            volume: 0
        },
        _ = s.createContext(p);

    function f(e) {
        var t = o("react-compiler-runtime").c(7),
            n = e.children,
            r = e.enabled,
            a = r === void 0 ? !1 : r,
            i = a ? o("PolarisVideoConstants").AUDIO_STATES.off : o("PolarisVideoConstants").AUDIO_STATES.on,
            l = m(i),
            u = l[0],
            c = l[1],
            d = m(1),
            p = d[0],
            f = d[1],
            g;
        t[0] !== u || t[1] !== a || t[2] !== p ? (g = {
            audioState: u,
            enabled: a,
            setAudioState: c,
            setVolume: f,
            toggleAudioState: function() {
                u !== o("PolarisVideoConstants").AUDIO_STATES.none && (u === o("PolarisVideoConstants").AUDIO_STATES.on ? c(o("PolarisVideoConstants").AUDIO_STATES.off) : u === o("PolarisVideoConstants").AUDIO_STATES.off && c(o("PolarisVideoConstants").AUDIO_STATES.on))
            },
            volume: p
        }, t[0] = u, t[1] = a, t[2] = p, t[3] = g) : g = t[3];
        var h = g,
            y;
        return t[4] !== n || t[5] !== h ? (y = s.jsx(_.Provider, {
            value: h,
            children: n
        }), t[4] = n, t[5] = h, t[6] = y) : y = t[6], y
    }
    var g = _.Consumer;

    function h() {
        return c(_)
    }
    l.VolumeControlsProvider = f, l.VolumeControlsConsumer = g, l.useVolumeControls = h
}), 98)