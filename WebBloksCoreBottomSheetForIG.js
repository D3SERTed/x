__d("WebBloksCoreBottomSheetForIG", ["InstagramWebBloksDialogContext.react", "PolarisIGCoreSheetOrModal", "WebBloksBooleanUtils", "WebBloksComponentContext", "WebBloksStyle", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = e,
        c = u.useCallback,
        d = u.useContext,
        m = u.useEffect;

    function p(e) {
        var t = e.headerLeftAlign,
            n = e.headerSize,
            a = e.hideBackButton,
            i = a === void 0 ? !1 : a,
            l = e.hideCloseButton,
            u = l === void 0 ? !1 : l,
            p = e.isModalOverlayTransparent,
            _ = p === void 0 ? !1 : p,
            f = e.modalClassName,
            g = e.node,
            h = d(r("InstagramWebBloksDialogContext.react")),
            y = h.onClose,
            C = o("WebBloksComponentContext").useWebBloksContext(),
            b = g.getValues(),
            v = b.disable_popping_all_modals,
            S = g.getExpression("on_dismiss"),
            R = o("WebBloksBooleanUtils").isTrue(v),
            L = c(function() {
                C.objectSet.navigationManager.getModalCount() <= 1 && y(), C.objectSet.navigationManager.pop()
            }, [C.objectSet.navigationManager, y]),
            E = c(function() {
                R ? C.objectSet.navigationManager.pop() : C.objectSet.navigationManager.popAllModals()
            }, [C.objectSet.navigationManager, R]);
        m(function() {
            if (S != null) {
                var e;
                (e = C.objectSet.navigationManager.getCurrentModal()) == null || e.setDismissCallback(S)
            }
        }, [C, S]);
        var k = b.partial_height_percentage != null ? b.partial_height_percentage + "%" : "auto",
            I = [k];
        return o("WebBloksBooleanUtils").isTrue(b.is_full_screen_enabled) && I.push("100%"), s.jsx("div", babelHelpers.extends({}, o("WebBloksStyle").getStyleProps({
            display: "content"
        }), {
            "data-bloks-name": g.styleId,
            children: s.jsx(o("PolarisIGCoreSheetOrModal").IGCoreSheetOrModal, {
                desktopMaxHeight: "100%",
                headerLeftAlign: t,
                headerSize: n,
                hideCloseButton: R || u === !0,
                isModalOverlayTransparent: _,
                modalClassName: f,
                onBack: b.title != null && i !== !0 ? L : null,
                onClose: E,
                stops: I,
                title: b.title,
                children: b.content && C.renderNode(b.content)
            })
        }))
    }
    p.displayName = p.name + " [from " + i.id + "]", l.default = p
}), 98)