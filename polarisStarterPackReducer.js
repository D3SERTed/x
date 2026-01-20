__d("polarisStarterPackReducer", ["PolarisStarterPackSession"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = {
        starterPackCreatorsProfilePicArray: (e = o("PolarisStarterPackSession")).getStarterPackCreatorsProfilePicArrayFromSession(),
        starterPackCreatorsUserIds: e.getStarterPackCreatorsUserIdsFromSession(),
        starterPackId: e.getStarterPackIdFromSession(),
        starterPackName: e.getStarterPackNameFromSession(),
        starterPackShortcode: e.getStarterPackShortcodeFromSession()
    };

    function u(e, t) {
        e === void 0 && (e = null);
        var n = e;
        if (n == null) {
            var r;
            n = {
                starterPackCreatorsProfilePicArray: (r = o("PolarisStarterPackSession")).getStarterPackCreatorsProfilePicArrayFromSession(),
                starterPackCreatorsUserIds: r.getStarterPackCreatorsUserIdsFromSession(),
                starterPackId: r.getStarterPackIdFromSession(),
                starterPackName: r.getStarterPackNameFromSession(),
                starterPackShortcode: r.getStarterPackShortcodeFromSession()
            }
        }
        switch (t.type) {
            case "SET_STARTER_PACK_ID":
                return o("PolarisStarterPackSession").setStarterPackIdInSession(t.starterPackId), babelHelpers.extends({}, n, {
                    starterPackId: t.starterPackId
                });
            case "SET_STARTER_PACK_NAME":
                return o("PolarisStarterPackSession").setStarterPackNameInSession(t.starterPackName), babelHelpers.extends({}, n, {
                    starterPackName: t.starterPackName
                });
            case "SET_STARTER_PACK_CREATORS_PROFILE_PIC_ARRAY":
                return o("PolarisStarterPackSession").setStarterPackCreatorsProfilePicArrayInSession(t.starterPackCreatorsProfilePicArray), babelHelpers.extends({}, n, {
                    starterPackCreatorsProfilePicArray: t.starterPackCreatorsProfilePicArray
                });
            case "SET_STARTER_PACK_CREATORS_USER_IDS":
                return o("PolarisStarterPackSession").setStarterPackCreatorsUserIdsInSession(t.starterPackCreatorsUserIds), babelHelpers.extends({}, n, {
                    starterPackCreatorsUserIds: t.starterPackCreatorsUserIds
                });
            case "SET_STARTER_PACK_SHORTCODE":
                return o("PolarisStarterPackSession").setStarterPackShortcodeInSession(t.starterPackShortcode), babelHelpers.extends({}, n, {
                    starterPackShortcode: t.starterPackShortcode
                });
            case "CLEAR_STARTER_PACK":
                return o("PolarisStarterPackSession").clearStarterPackSession(), babelHelpers.extends({}, n, {
                    starterPackCreatorsProfilePicArray: null,
                    starterPackCreatorsUserIds: null,
                    starterPackId: null,
                    starterPackName: null,
                    starterPackShortcode: null
                });
            default:
                return n
        }
    }
    l.INITIAL_STATE = s, l.starterPackReducer = u
}), 98)