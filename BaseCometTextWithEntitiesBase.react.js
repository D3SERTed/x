__d("BaseCometTextWithEntitiesBase.react", ["UnicodeUtils", "baseTextWithEntitiesApplyRenderers", "baseTextWithEntitiesApplyTextTransforms", "baseTextWithEntitiesProcessRange", "baseTextWithEntitiesSortRanges", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u = e || (e = o("react")),
        c = u.Fragment;

    function d(e) {
        for (var t, n = e.ranges, a = n === void 0 ? [] : n, i = e.renderers, l = e.transforms, d = l === void 0 ? [] : l, m = e.text, p = e.disableRangeSort, _ = p === void 0 ? !1 : p, f = i != null ? i : {}, g = 0, h = (t = Object.prototype.hasOwnProperty.call(f, "*") ? f["*"] : []) != null ? t : [], y = _ ? a : r("baseTextWithEntitiesSortRanges")(a), C = [{
                entity: {
                    __typename: ""
                },
                entity_is_weak_reference: !1,
                entityType: "",
                length: m.length,
                offset: 0,
                subElements: []
            }], b = 0; b < y.length; ++b) {
            var v = y[b],
                S = v.entity,
                R = v.entity_is_weak_reference,
                L = v.entity_type,
                E = v.length,
                k = v.offset;
            if (g >= m.length || k > m.length) break;
            for (var I = C[C.length - 1], T = I.entity, D = I.entity_is_weak_reference, x = I.entityType, $ = I.length, P = I.offset, N = I.subElements, M = P + $; M <= k && C.length > 1;) {
                r("baseTextWithEntitiesProcessRange")(m, g, M, T, D, x, f, N, C, d, h, b), g = M;
                var w = C[C.length - 1];
                T = w.entity, D = w.entity_is_weak_reference, x = w.entityType, $ = w.length, P = w.offset, N = w.subElements, M = P + $
            }
            if (g < k && (C[C.length - 1].subElements.push(u.jsx(c, {
                    children: r("baseTextWithEntitiesApplyTextTransforms")((s || (s = o("UnicodeUtils"))).substr(m, g, k - g), d)
                }, "c" + g + "_" + C.length)), g = k), P <= k && M >= k + E) C.push({
                entity: S,
                entity_is_weak_reference: R != null ? R : null,
                entityType: L != null ? L : null,
                length: E,
                offset: k,
                subElements: []
            });
            else {
                var A = (s || (s = o("UnicodeUtils"))).substr(m, k, E),
                    F = r("baseTextWithEntitiesApplyTextTransforms")(A, d);
                C[C.length - 1].subElements.push(r("baseTextWithEntitiesApplyRenderers")(S, R != null ? R : null, L != null ? L : null, A, A, F, g + "_" + C.length, f, h)), g = k + E
            }
        }
        for (; C.length > 1;) {
            var O = C[C.length - 1],
                B = O.entity,
                W = O.entity_is_weak_reference,
                q = O.entityType,
                U = O.length,
                V = O.offset,
                H = O.subElements,
                G = V + U;
            r("baseTextWithEntitiesProcessRange")(m, g, G, B, W, q, f, H, C, d, h, C.length), g = G
        }
        if (g < m.length) {
            var z = C[C.length - 1].subElements;
            z.push(u.jsx(c, {
                children: r("baseTextWithEntitiesApplyTextTransforms")((s || (s = o("UnicodeUtils"))).substr(m, g), d)
            }, "c" + g))
        }
        return u.jsx(u.Fragment, {
            children: C[C.length - 1].subElements
        })
    }
    d.displayName = d.name + " [from " + i.id + "]", l.default = d
}), 98)