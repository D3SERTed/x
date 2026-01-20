__d("VideoPlayerX.react", ["VideoPlayerErrorBoundary.react", "VideoPlayerXImpl.react", "defaultErrorBoundaryFallback", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["doNotRenderErrorBoundaryIUnderstandIMustProvideMyOwn", "errorBoundaryFallback"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = t.doNotRenderErrorBoundaryIUnderstandIMustProvideMyOwn,
            o = n === void 0 ? !1 : n,
            a = t.errorBoundaryFallback,
            i = babelHelpers.objectWithoutPropertiesLoose(t, e),
            l = u.jsx(r("VideoPlayerXImpl.react"), babelHelpers.extends({
                VideoPlayerShakaPerformanceLoggerClass: null,
                isSpherical: i.videoPlayerSpherical != null
            }, i));
        return o ? l : u.jsx(r("VideoPlayerErrorBoundary.react"), {
            description: "VideoPlayerX",
            fallback: a != null ? a : r("defaultErrorBoundaryFallback"),
            children: l
        })
    }
    c.displayName = c.name + " [from " + i.id + "]", l.default = c
}), 98)