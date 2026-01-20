__d("PolarisVideoHelpers", ["PolarisMediaTypes", "PolarisSizing"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e) {
        if (e.dashInfo == null) return null;
        var t = e.dashInfo,
            n = t.is_dash_eligible,
            r = t.number_of_qualities,
            o = t.video_dash_manifest;
        return !n || o == null ? null : {
            isDashEligible: n,
            numberOfQualities: r,
            videoDashManifest: o
        }
    }

    function s(e, t) {
        var n;
        return (n = e.videoResources) == null ? void 0 : n.find(function(e) {
            return e.type === t
        })
    }

    function u(e) {
        var t, n, r;
        return (t = (n = s(e, o("PolarisMediaTypes").MediaVersionType.VIDEO_480_HIGH)) == null ? void 0 : n.src) != null ? t : (r = s(e, o("PolarisMediaTypes").MediaVersionType.VIDEO_480_LOW)) == null ? void 0 : r.src
    }

    function c(e) {
        var t;
        return (t = s(e, o("PolarisMediaTypes").MediaVersionType.VIDEO_640_HIGH)) == null ? void 0 : t.src
    }

    function d(e, t) {
        return {
            autoplayGatingResult: "unknown",
            autoplaySetting: e === !0 ? "default_autoplay" : "off",
            canAutoplay: e === !0 || t === !0 ? "allow" : "deny"
        }
    }

    function m(e, t) {
        if (e == null) return 100;
        var n = o("PolarisSizing").getHeightPercent(e);
        return t ? Math.min(n, o("PolarisSizing").CAPPED_HEIGHT_PERCENT) : n
    }
    l.getDashInfoFromPost = e, l.getSDVideoSrcFromPost = u, l.getHDVideoSrcFromPost = c, l.getVideoPlayerAutoplayProps = d, l.getVideoPaddingPercentFromDimensions = m
}), 98)