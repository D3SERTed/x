__d("LegacyIGCoreModal.react", ["cx", "IGCoreModalLocation.react", "IGDSIconButton.react", "IGDSXPanoFilledIcon.react", "PolarisAutoplayViewpointManager.react", "PolarisBodyScrollLock.react", "PolarisGenericStrings", "PolarisIGCoreModalBackdrop.react", "PolarisUA", "joinClasses", "polarisGetAppPlatform", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useRef;

    function d(e) {
        var t = o("react-compiler-runtime").c(31),
            n = e.aboveContent,
            a = e["aria-label"],
            i = e.backdropColor,
            l = e.backgroundColor,
            s = e.children,
            d = e.closeButtonPosition,
            m = e.dangerouslySetClassName,
            p = e.disablePopInAnimation,
            _ = e.fixedHeight,
            f = e.fixedWidth,
            g = e.isClosingRef,
            h = e.isCriticalToPrivacyControls,
            y = e.isMobileFullScreen,
            C = e.isVisible,
            b = e.onClose,
            v = e.size,
            S = i === void 0 ? "default" : i,
            R = l === void 0 ? "DEPRECATED_white" : l,
            L = d === void 0 ? "hidden" : d,
            E = f === void 0 ? !0 : f,
            k = h === void 0 ? !1 : h,
            I = y === void 0 ? !0 : y,
            T = C === void 0 ? !0 : C,
            D = v === void 0 ? "default" : v,
            x = c(!1),
            $ = c(null),
            P;
        t[0] !== g || t[1] !== b ? (P = function() {
            var e = g != null ? g.current : x.current;
            if (!e) {
                x.current = !0;
                var t = $.current;
                t != null && t.returnToEntry(), b && b()
            }
        }, t[0] = g, t[1] = b, t[2] = P) : P = t[2];
        var N = P,
            M = "_a9yp" + (R === "DEPRECATED_transparent" ? " _a9yq" : "") + (E === !0 && D === "default" && !o("PolarisUA").isMobile() ? " _a9yr" : "") + (E === !0 && D === "default" && o("PolarisUA").isMobile() ? " _a9ys" : "") + (E === !0 && D === "extraLarge" ? " _a9yt" : "") + (E === !0 && D === "large" ? " _a9yu" : "") + (E === !0 && D === "large" && I === !0 ? " _a9yv" : "") + (E === !0 && D === "large" && I === !1 ? " _a9yw" : "") + (D === "fullscreenResponsive" ? " _a9yx" : "") + (_ === !0 ? " _a9yy" : "") + (p === !0 ? " _a9yz" : ""),
            w = m == null ? void 0 : m.__className,
            A;
        t[3] !== M || t[4] !== w ? (A = r("joinClasses")(M, w), t[3] = M, t[4] = w, t[5] = A) : A = t[5];
        var F = A,
            O = n != null ? "center" : "space-around",
            B;
        t[6] !== L || t[7] !== N ? (B = L === "background" && u.jsx("div", {
            className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu xo2ifbc xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x10l6tqk x1eu8d0j x11njtxf x1vjfegm",
            children: u.jsx(r("IGDSIconButton.react"), {
                onClick: N,
                children: u.jsx(r("IGDSXPanoFilledIcon.react"), {
                    alt: o("PolarisGenericStrings").CLOSE_TEXT,
                    color: "web-always-white",
                    size: 24
                })
            })
        }), t[6] = L, t[7] = N, t[8] = B) : B = t[8];
        var W;
        t[9] === Symbol.for("react.memo_cache_sentinel") ? (W = u.jsx(o("PolarisAutoplayViewpointManager.react").FullscreenAutoplayViewpointClipRegion, {
            id: "ig-core-modal"
        }), t[9] = W) : W = t[9];
        var q;
        t[10] !== T ? (q = T && o("polarisGetAppPlatform").isIOS(), t[10] = T, t[11] = q) : q = t[11];
        var U;
        t[12] !== n || t[13] !== a || t[14] !== s || t[15] !== L || t[16] !== F || t[17] !== N || t[18] !== D ? (U = function(t) {
            return u.jsxs(u.Fragment, {
                children: [n, u.jsxs("div", {
                    "aria-label": a,
                    className: F,
                    ref: t,
                    role: "dialog",
                    children: [L === "body" && u.jsx("div", {
                        className: "x1qjc9v5 x972fbf x10w94by x1qhh985 x14e42zd x9f619 x78zum5 xdt5ytf x2lah0s xln7xf2 xk390pu x1ryjf5s xdj266r x14z9mp xat24cr x1lziwak xexx8yu xyri2b x18d9i69 x1c1uobl x10l6tqk xndqk7f x11njtxf",
                        children: u.jsx(r("IGDSIconButton.react"), {
                            onClick: N,
                            children: u.jsx(r("IGDSXPanoFilledIcon.react"), {
                                alt: o("PolarisGenericStrings").CLOSE_TEXT,
                                color: "web-always-white",
                                size: 18
                            })
                        })
                    }), u.jsx("div", {
                        className: "_a9z0" + (D === "creation" ? " _a9z1" : "") + (D === "fullscreenResponsive" ? " _a9z2" : ""),
                        children: u.Children.map(s, function(e) {
                            return (e == null ? void 0 : e.type) === r("IGCoreModalLocation.react") ? u.cloneElement(e, {
                                ref: $
                            }) : e
                        })
                    })]
                })]
            })
        }, t[12] = n, t[13] = a, t[14] = s, t[15] = L, t[16] = F, t[17] = N, t[18] = D, t[19] = U) : U = t[19];
        var V;
        t[20] !== q || t[21] !== U ? (V = u.jsx(o("PolarisBodyScrollLock.react").BodyScrollLock, {
            isEnabled: q,
            children: U
        }), t[20] = q, t[21] = U, t[22] = V) : V = t[22];
        var H;
        return t[23] !== S || t[24] !== N || t[25] !== k || t[26] !== T || t[27] !== O || t[28] !== B || t[29] !== V ? (H = u.jsxs(r("PolarisIGCoreModalBackdrop.react"), {
            color: S,
            isCriticalToPrivacyControls: k,
            isVisible: T,
            justifyContent: O,
            onClose: N,
            children: [B, W, V]
        }), t[23] = S, t[24] = N, t[25] = k, t[26] = T, t[27] = O, t[28] = B, t[29] = V, t[30] = H) : H = t[30], H
    }
    l.default = d
}), 98)