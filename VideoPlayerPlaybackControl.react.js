__d("VideoPlayerPlaybackControl.react", ["CometTrackingNodeProvider.react", "VideoHomeTypedLiteLogger", "VideoPlayerHooks", "VideoPlayerPlaybackControlBase.react", "react", "useFeedClickEventHandler", "useMinifiedProductAttribution", "useVideoPlayerControllerSubscription"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = e.useEffect;

    function d(e) {
        var t = e.isNPC,
            n = t === void 0 ? !1 : t,
            a = e.showTooltip,
            i = a === void 0 ? !0 : a,
            l = e.unmuteOnPlay,
            d = l === void 0 ? !1 : l,
            m = e.useOutlineIcons;
        c(function() {
            n && r("VideoHomeTypedLiteLogger").log({
                event: "npc_control_playback_button_impression"
            })
        }, [n]);
        var p = r("useVideoPlayerControllerSubscription")(function(e, t) {
                var n = e.getCurrentState(),
                    r = n.ended,
                    o = n.paused,
                    a = n.playing,
                    i = n.stalling,
                    l = e.getPlayheadPosition(),
                    s = n.duration,
                    u = !o && (a || i),
                    c = !a && r && l >= s;
                return t != null && t.showPauseButton === u && t.showReplayButton === c ? t : {
                    showPauseButton: u,
                    showReplayButton: c
                }
            }),
            _ = p.showPauseButton,
            f = p.showReplayButton,
            g = (s || (s = o("VideoPlayerHooks"))).useController(),
            h = r("useMinifiedProductAttribution")(),
            y = r("useFeedClickEventHandler")(function() {
                n && r("VideoHomeTypedLiteLogger").log({
                    attribution_id_v2: h,
                    click_point: "npc_control_playback_button",
                    event: "click",
                    event_target: "video"
                }), _ ? g.pause("user_initiated") : (d && g.setMuted(!1, "user_initiated"), g.play("user_initiated"))
            }),
            C = _ ? "pause" : f ? "replay" : "play";
        return u.jsx(r("CometTrackingNodeProvider.react"), {
            trackingNode: 592,
            children: u.jsx(r("VideoPlayerPlaybackControlBase.react"), {
                onPress: y,
                playbackIcon: C,
                showTooltip: i,
                useOutlineIcons: m
            })
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)