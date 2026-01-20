__d("WebBloksIGPushBottomSheet", ["WebBloksBooleanUtils", "WebBloksScreen"], (function(t, n, r, o, a, i, l) {
    "use strict";

    function e(e, t, n) {
        e.objectSet.navigationManager.push(o("WebBloksScreen").WebBloksScreen.fromBloksModel(e.objectSet, t, e.treeManager.initialTreeResources, {
            addToBackStack: o("WebBloksBooleanUtils").isTrue(n),
            isModal: !0
        }))
    }
    l.default = e
}), 98)