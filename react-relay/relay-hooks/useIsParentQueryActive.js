__d("react-relay/relay-hooks/useIsParentQueryActive", ["react-relay/relay-hooks/useIsOperationNodeActive", "react-relay/relay-hooks/useStaticFragmentNodeWarning", "relay-runtime"], (function(t, n, r, o, a, i) {
    "use strict";
    var e = n("relay-runtime").getFragment;

    function l(t, r) {
        var o = e(t);
        return n("react-relay/relay-hooks/useStaticFragmentNodeWarning")(o, "first argument of useIsParentQueryActive()"), n("react-relay/relay-hooks/useIsOperationNodeActive")(o, r)
    }
    a.exports = l
}), null)