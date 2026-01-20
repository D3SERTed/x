__d("getIGDSTextHierarchyStyle", ["memoizeWithArgs"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = r("memoizeWithArgs")(function(e) {
        switch (e) {
            case "promotional":
                return {
                    bodyType: "body", headlineType: "headline1", metaType: "footnote"
                };
            case "operational":
                return {
                    bodyType: "body", headlineType: "headline2", metaType: "footnote"
                }
        }
    }, function(e) {
        return e
    });
    l.default = e
}), 98)