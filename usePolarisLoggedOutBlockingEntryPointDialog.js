__d("usePolarisLoggedOutBlockingEntryPointDialog", ["PolarisIsLoggedIn", "react-compiler-runtime", "usePolarisGetStarterPackDataFromSession", "usePolarisLoggedOutAppSheetEntryPointDialog", "usePolarisLoggedOutAppUpsellEntryPointDialog", "usePolarisLoggedOutAuthFormEntryPointDialog", "usePolarisLoggedOutContentWallEntryPointDialog", "usePolarisLoggedOutDynamicEntryPointDialog", "usePolarisLoggedOutOptimizedEntrypointDialogs", "usePolarisStarterPackCustomData"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = "button_aggressive";

    function s(t) {
        var n = o("react-compiler-runtime").c(27),
            a;
        n[0] !== t ? (a = t === void 0 ? {} : t, n[0] = t, n[1] = a) : a = n[1];
        var i = a,
            l = r("usePolarisGetStarterPackDataFromSession")(),
            s = l == null ? void 0 : l.starterPackCreatorsProfilePicArray,
            u = l == null ? void 0 : l.starterPackCreatorsUserIds,
            c = l == null ? void 0 : l.starterPackName,
            d = l == null ? void 0 : l.starterPackShortcode,
            m;
        n[2] !== s || n[3] !== u || n[4] !== c || n[5] !== d ? (m = {
            creatorsProfilePicArray: s,
            creatorUserIds: u,
            starterPackName: c,
            starterPackShortcode: d
        }, n[2] = s, n[3] = u, n[4] = c, n[5] = d, n[6] = m) : m = n[6];
        var p = r("usePolarisStarterPackCustomData")(m),
            _ = p.customData,
            f = r("usePolarisLoggedOutContentWallEntryPointDialog")(i, e),
            g = f[0],
            h = f[1],
            y = o("usePolarisLoggedOutDynamicEntryPointDialog").usePolarisLoggedOutDynamicBlockingEntryPointDialog(i, e),
            C = y[0],
            b = y[1],
            v = r("usePolarisLoggedOutAppSheetEntryPointDialog")(e),
            S = v[0],
            R = v[1],
            L = i == null ? void 0 : i.triggeringUserId,
            E;
        n[7] !== L ? (E = {
            triggeringUserId: L
        }, n[7] = L, n[8] = E) : E = n[8];
        var k = r("usePolarisLoggedOutAppUpsellEntryPointDialog")(E, e),
            I = k[0],
            T = k[1],
            D = o("usePolarisLoggedOutAuthFormEntryPointDialog").usePolarisLoggedOutAuthFormEntryPointDialog(e),
            x = D[0],
            $ = D[1],
            P = r("usePolarisLoggedOutOptimizedEntrypointDialogs")();
        if (o("PolarisIsLoggedIn").isLoggedIn()) {
            var N;
            return n[9] === Symbol.for("react.memo_cache_sentinel") ? (N = [null, null], n[9] = N) : N = n[9], N
        }
        var M;
        n[10] !== _ || n[11] !== S || n[12] !== I || n[13] !== x || n[14] !== g || n[15] !== C ? (M = function(t, n) {
            if (g) return g(babelHelpers.extends({}, t, {
                variant: "content_wall"
            }), n);
            var e = t.contentReportingLink,
                r = t.nextUrl,
                o = t.source;
            return C ? C({
                source: o
            }, n) : S ? S({
                source: o
            }, n) : I ? I({
                customData: _,
                isDismissible: !1,
                source: o
            }, n) : x({
                contentReportingLink: e,
                isDismissible: !1,
                nextUrl: r,
                source: o
            }, n)
        }, n[10] = _, n[11] = S, n[12] = I, n[13] = x, n[14] = g, n[15] = C, n[16] = M) : M = n[16];
        var w = M,
            A;
        n[17] !== R || n[18] !== T || n[19] !== $ || n[20] !== h || n[21] !== b || n[22] !== P ? (A = function(t) {
            var e = t === void 0 ? !0 : t;
            if (P()) return h ? h(e) : (b && b(e), R ? R(e) : T ? T(e) : $(e))
        }, n[17] = R, n[18] = T, n[19] = $, n[20] = h, n[21] = b, n[22] = P, n[23] = A) : A = n[23];
        var F = A,
            O;
        return n[24] !== F || n[25] !== w ? (O = [w, F], n[24] = F, n[25] = w, n[26] = O) : O = n[26], O
    }
    l.default = s
}), 98)