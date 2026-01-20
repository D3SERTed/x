__d("IGDSControlledUserBlockingDialog.react", ["BaseModal.react", "CometPlaceholder.react", "IGDSDialogLegacy.react", "IGDSDialogPlaceholder.react", "PolarisUA", "react", "react-compiler-runtime"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = ["children", "enablePopInAnimation", "isOverlayTransparent", "isVisible"],
        s, u = s || (s = o("react"));

    function c(t) {
        var n = o("react-compiler-runtime").c(26),
            a, l, s, c, m;
        n[0] !== t ? (a = t.children, s = t.enablePopInAnimation, c = t.isOverlayTransparent, m = t.isVisible, l = babelHelpers.objectWithoutPropertiesLoose(t, e), n[0] = t, n[1] = a, n[2] = l, n[3] = s, n[4] = c, n[5] = m) : (a = n[1], l = n[2], s = n[3], c = n[4], m = n[5]);
        var p = m === !1,
            _;
        n[6] === Symbol.for("react.memo_cache_sentinel") ? (_ = o("PolarisUA").isMobile(), n[6] = _) : _ = n[6];
        var f;
        if (n[7] !== l.onClose) {
            var g;
            f = (g = l.onClose) != null ? g : d, n[7] = l.onClose, n[8] = f
        } else f = n[8];
        var h;
        n[9] !== l.fixedHeight || n[10] !== l.fixedWidth || n[11] !== l.forceTop || n[12] !== l.size || n[13] !== f ? (h = u.jsx(r("IGDSDialogPlaceholder.react"), {
            fixedHeight: l.fixedHeight,
            fixedWidth: l.fixedWidth,
            forceTop: l.forceTop,
            onClose: f,
            size: l.size
        }), n[9] = l.fixedHeight, n[10] = l.fixedWidth, n[11] = l.forceTop, n[12] = l.size, n[13] = f, n[14] = h) : h = n[14];
        var y = s !== !1,
            C;
        n[15] !== a || n[16] !== l || n[17] !== y ? (C = u.jsx(r("IGDSDialogLegacy.react"), babelHelpers.extends({}, l, {
            enablePopInAnimation: y,
            children: a
        })), n[15] = a, n[16] = l, n[17] = y, n[18] = C) : C = n[18];
        var b;
        n[19] !== h || n[20] !== C ? (b = u.jsx(r("CometPlaceholder.react"), {
            fallback: h,
            name: i.id,
            children: C
        }), n[19] = h, n[20] = C, n[21] = b) : b = n[21];
        var v;
        return n[22] !== c || n[23] !== p || n[24] !== b ? (v = u.jsx(r("BaseModal.react"), {
            hidden: p,
            isOverlayTransparent: c,
            shouldUseDvhMinHeight: _,
            stackingBehavior: "above-nav",
            children: b
        }), n[22] = c, n[23] = p, n[24] = b, n[25] = v) : v = n[25], v
    }

    function d() {}
    l.default = c
}), 98)