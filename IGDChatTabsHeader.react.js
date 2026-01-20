__d("IGDChatTabsHeader.react", ["fbt", "IGDSBadge.react", "IGDSBox.react", "IGDSChevronLeftPanoOutlineIcon.react", "IGDSDivider.react", "IGDSFitPanoOutlineIcon.react", "IGDSIconButton.react", "IGDSXPanoOutlineIcon.react", "IGDThreadListNewMessageLoggingDataContext", "MessengerWebUXLogger", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = {
            root: {
                paddingInlineEnd: "xf159sx",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            rootWithBackButton: {
                paddingInlineStart: "x135b78x",
                $$css: !0
            }
        };

    function d(e) {
        var t = o("react-compiler-runtime").c(45),
            n = e.badgeCount,
            a = e["data-testid"],
            i = e.headerContent,
            l = e.headerType,
            d = e.onClose,
            m = e.onExpand,
            p = e.onGoBack,
            _ = o("IGDThreadListNewMessageLoggingDataContext").useFlowInstanceIdContext(),
            f;
        t[0] !== l ? (f = {
            header_type: l
        }, t[0] = l, t[1] = f) : f = t[1];
        var g;
        t[2] !== _ || t[3] !== f ? (g = {
            eventName: "igd_chat_tabs_header",
            extraData: f,
            flowInstanceId: _
        }, t[2] = _, t[3] = f, t[4] = g) : g = t[4];
        var h = r("MessengerWebUXLogger").useImpressionLoggerRef(g),
            y = r("MessengerWebUXLogger").useInteractionLogger(),
            C;
        t[5] !== _ || t[6] !== l || t[7] !== y ? (C = function(t, n) {
            return (function() {
                t == null || t(), y == null || y({
                    eventName: "igd_chat_tabs_header_clicked",
                    extraData: {
                        action: n,
                        header_type: l
                    },
                    flowInstanceId: _
                })
            })
        }, t[5] = _, t[6] = l, t[7] = y, t[8] = C) : C = t[8];
        var b = C,
            v;
        t[9] !== p || t[10] !== b ? (v = b(p, "go_back"), t[9] = p, t[10] = b, t[11] = v) : v = t[11];
        var S = v,
            R;
        t[12] !== m || t[13] !== b ? (R = b(m, "expand"), t[12] = m, t[13] = b, t[14] = R) : R = t[14];
        var L = R,
            E;
        t[15] !== d || t[16] !== b ? (E = b(d, "close"), t[15] = d, t[16] = b, t[17] = E) : E = t[17];
        var k = E,
            I = p != null,
            T = I && c.rootWithBackButton,
            D;
        t[18] !== T ? (D = [c.root, T], t[18] = T, t[19] = D) : D = t[19];
        var x;
        t[20] !== I || t[21] !== S ? (x = I && u.jsx(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            marginEnd: 0,
            children: u.jsx(r("IGDSIconButton.react"), {
                onClick: S,
                children: u.jsx(r("IGDSChevronLeftPanoOutlineIcon.react"), {
                    alt: s._( /*BTDS*/ "Go back"),
                    color: "ig-primary-text",
                    size: 20
                })
            })
        }), t[20] = I, t[21] = S, t[22] = x) : x = t[22];
        var $;
        t[23] !== n || t[24] !== i ? ($ = i != null && u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            flex: "grow",
            children: [i, n != null && u.jsx(r("IGDSBox.react"), {
                marginStart: 2,
                children: u.jsx(r("IGDSBadge.react"), {
                    children: n
                })
            })]
        }), t[23] = n, t[24] = i, t[25] = $) : $ = t[25];
        var P;
        t[26] !== m || t[27] !== L ? (P = m && u.jsx(r("IGDSIconButton.react"), {
            onClick: L,
            padding: 12,
            children: u.jsx(r("IGDSFitPanoOutlineIcon.react"), {
                alt: s._( /*BTDS*/ "Expand"),
                color: "ig-primary-text",
                size: 20
            })
        }), t[26] = m, t[27] = L, t[28] = P) : P = t[28];
        var N;
        t[29] === Symbol.for("react.memo_cache_sentinel") ? (N = u.jsx(r("IGDSXPanoOutlineIcon.react"), {
            alt: s._( /*BTDS*/ "Close"),
            color: "ig-primary-text",
            size: 20
        }), t[29] = N) : N = t[29];
        var M;
        t[30] !== k ? (M = u.jsx(r("IGDSIconButton.react"), {
            onClick: k,
            children: N
        }), t[30] = k, t[31] = M) : M = t[31];
        var w;
        t[32] !== P || t[33] !== M ? (w = u.jsxs(r("IGDSBox.react"), {
            direction: "row",
            justifyContent: "end",
            marginStart: 3,
            children: [P, M]
        }), t[32] = P, t[33] = M, t[34] = w) : w = t[34];
        var A;
        t[35] !== $ || t[36] !== w || t[37] !== D || t[38] !== x ? (A = u.jsxs(r("IGDSBox.react"), {
            alignItems: "center",
            direction: "row",
            height: 56,
            justifyContent: "between",
            paddingY: 2,
            xstyle: D,
            children: [x, $, w]
        }), t[35] = $, t[36] = w, t[37] = D, t[38] = x, t[39] = A) : A = t[39];
        var F;
        t[40] === Symbol.for("react.memo_cache_sentinel") ? (F = u.jsx(r("IGDSDivider.react"), {}), t[40] = F) : F = t[40];
        var O;
        return t[41] !== a || t[42] !== h || t[43] !== A ? (O = u.jsxs(r("IGDSBox.react"), {
            containerRef: h,
            "data-testid": void 0,
            children: [A, F]
        }), t[41] = a, t[42] = h, t[43] = A, t[44] = O) : O = t[44], O
    }
    l.default = d
}), 226)