__d("PolarisClearSearchHistoryButton.react", ["ClearSearchHistoryFalcoEvent", "IGDSBox.react", "IGDSButton.react", "IGDSTextVariants.react", "PolarisAccessDataStrings", "PolarisConfirmDialog.react", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e.useState;

    function c(e) {
        var t = o("react-compiler-runtime").c(17),
            n = e.clearSearchHistoryDescription,
            a = e.clearSearchHistoryText,
            i = e.onClearUserSearchHistory,
            l = u(!1),
            c = l[0],
            m = l[1],
            p;
        t[0] === Symbol.for("react.memo_cache_sentinel") ? (p = function() {
            m(!0)
        }, t[0] = p) : p = t[0];
        var _ = p,
            f;
        t[1] !== i ? (f = function() {
            r("ClearSearchHistoryFalcoEvent").log(d), i(), m(!1)
        }, t[1] = i, t[2] = f) : f = t[2];
        var g = f,
            h;
        t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = function() {
            m(!1)
        }, t[3] = h) : h = t[3];
        var y = h,
            C;
        t[4] !== a ? (C = s.jsx(r("IGDSButton.react"), {
            display: "block",
            label: a,
            onClick: _,
            variant: "primary_link"
        }), t[4] = a, t[5] = C) : C = t[5];
        var b = C,
            v;
        t[6] !== n ? (v = s.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
            color: "secondaryText",
            zeroMargin: !0,
            children: n
        }), t[6] = n, t[7] = v) : v = t[7];
        var S;
        t[8] !== b || t[9] !== v ? (S = s.jsxs(r("IGDSBox.react"), {
            alignItems: "start",
            direction: "column",
            marginBottom: 6,
            position: "relative",
            children: [b, v]
        }), t[8] = b, t[9] = v, t[10] = S) : S = t[10];
        var R = S,
            L;
        t[11] !== g || t[12] !== c ? (L = c && s.jsx(r("PolarisConfirmDialog.react"), {
            body: o("PolarisAccessDataStrings").ACCESS_DATA_CLEAR_SEARCH_DIALOG_BODY_V2,
            cancelLabel: o("PolarisAccessDataStrings").ACCESS_DATA_CLEAR_SEARCH_DIALOG_CANCEL_BUTTON_TEXT_V2,
            confirmLabel: o("PolarisAccessDataStrings").ACCESS_DATA_CLEAR_SEARCH_DIALOG_CONFIRM_BUTTON_TEXT_V2,
            destructiveConfirm: !0,
            onClose: y,
            onConfirm: g,
            title: o("PolarisAccessDataStrings").ACCESS_DATA_CLEAR_SEARCH_DIALOG_HEADER_V2
        }), t[11] = g, t[12] = c, t[13] = L) : L = t[13];
        var E = n !== void 0 ? R : b,
            k;
        return t[14] !== L || t[15] !== E ? (k = s.jsxs(s.Fragment, {
            children: [L, E]
        }), t[14] = L, t[15] = E, t[16] = k) : k = t[16], k
    }

    function d() {
        return {
            pigeon_reserved_keyword_module: "clear_search_history_page"
        }
    }
    l.default = c
}), 98)