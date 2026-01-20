__d("VideoPlayerPlaybackControlBase.react", ["fbt", "ix", "FBLogger", "VideoPlayerControlIcon.react", "fbicon", "react"], (function(t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e, c = e || (e = o("react"));

    function d(e) {
        var t = e.onPress,
            n = e.playbackIcon,
            a = e.showTooltip,
            i = a === void 0 ? !0 : a,
            l = e.useOutlineIcons,
            d, m;
        switch (n) {
            case "pause":
                d = s._( /*BTDS*/ "Pause"), m = l === !0 ? o("fbicon")._(u("497677"), 20) : o("fbicon")._(u("497675"), 20);
                break;
            case "replay":
                d = s._( /*BTDS*/ "Replay"), m = l === !0 ? o("fbicon")._(u("534222"), 20) : o("fbicon")._(u("534219"), 20);
                break;
            case "play":
                d = s._( /*BTDS*/ "Play"), m = l === !0 ? o("fbicon")._(u("484866"), 20) : o("fbicon")._(u("484863"), 20);
                break;
            default:
                throw r("FBLogger")("comet_video_player").mustfixThrow("The playback icon is unsupported %s", n)
        }
        return c.jsx(r("VideoPlayerControlIcon.react"), {
            icon: m,
            label: d,
            onPress: t,
            tooltip: i ? d : null
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 226)