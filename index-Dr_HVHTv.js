function $5(n, e) {
    for (var t = 0; t < e.length; t++) {
        const i = e[t];
        if (typeof i != "string" && !Array.isArray(i)) {
            for (const r in i)
                if (r !== "default" && !(r in n)) {
                    const a = Object.getOwnPropertyDescriptor(i, r);
                    a && Object.defineProperty(n, r, a.get ? a : {
                        enumerable: !0,
                        get: () => i[r]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload"))
        return;
    for (const r of document.querySelectorAll('link[rel="modulepreload"]'))
        i(r);
    new MutationObserver(r => {
        for (const a of r)
            if (a.type === "childList")
                for (const l of a.addedNodes)
                    l.tagName === "LINK" && l.rel === "modulepreload" && i(l)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function t(r) {
        const a = {};
        return r.integrity && (a.integrity = r.integrity),
        r.referrerPolicy && (a.referrerPolicy = r.referrerPolicy),
        r.crossOrigin === "use-credentials" ? a.credentials = "include" : r.crossOrigin === "anonymous" ? a.credentials = "omit" : a.credentials = "same-origin",
        a
    }
    function i(r) {
        if (r.ep)
            return;
        r.ep = !0;
        const a = t(r);
        fetch(r.href, a)
    }
}
)();
function mD(n) {
    return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n
}
var o_ = {
    exports: {}
}
  , Nf = {};
var AA;
function Z5() {
    if (AA)
        return Nf;
    AA = 1;
    var n = Symbol.for("react.transitional.element")
      , e = Symbol.for("react.fragment");
    function t(i, r, a) {
        var l = null;
        if (a !== void 0 && (l = "" + a),
        r.key !== void 0 && (l = "" + r.key),
        "key" in r) {
            a = {};
            for (var c in r)
                c !== "key" && (a[c] = r[c])
        } else
            a = r;
        return r = a.ref,
        {
            $$typeof: n,
            type: i,
            key: l,
            ref: r !== void 0 ? r : null,
            props: a
        }
    }
    return Nf.Fragment = e,
    Nf.jsx = t,
    Nf.jsxs = t,
    Nf
}
var CA;
function Q5() {
    return CA || (CA = 1,
    o_.exports = Z5()),
    o_.exports
}
var v = Q5()
  , l_ = {
    exports: {}
}
  , Df = {}
  , c_ = {
    exports: {}
}
  , u_ = {};
var RA;
function J5() {
    return RA || (RA = 1,
    (function(n) {
        function e(F, B) {
            var X = F.length;
            F.push(B);
            e: for (; 0 < X; ) {
                var te = X - 1 >>> 1
                  , N = F[te];
                if (0 < r(N, B))
                    F[te] = B,
                    F[X] = N,
                    X = te;
                else
                    break e
            }
        }
        function t(F) {
            return F.length === 0 ? null : F[0]
        }
        function i(F) {
            if (F.length === 0)
                return null;
            var B = F[0]
              , X = F.pop();
            if (X !== B) {
                F[0] = X;
                e: for (var te = 0, N = F.length, Q = N >>> 1; te < Q; ) {
                    var ce = 2 * (te + 1) - 1
                      , xe = F[ce]
                      , Re = ce + 1
                      , ve = F[Re];
                    if (0 > r(xe, X))
                        Re < N && 0 > r(ve, xe) ? (F[te] = ve,
                        F[Re] = X,
                        te = Re) : (F[te] = xe,
                        F[ce] = X,
                        te = ce);
                    else if (Re < N && 0 > r(ve, X))
                        F[te] = ve,
                        F[Re] = X,
                        te = Re;
                    else
                        break e
                }
            }
            return B
        }
        function r(F, B) {
            var X = F.sortIndex - B.sortIndex;
            return X !== 0 ? X : F.id - B.id
        }
        if (n.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var a = performance;
            n.unstable_now = function() {
                return a.now()
            }
        } else {
            var l = Date
              , c = l.now();
            n.unstable_now = function() {
                return l.now() - c
            }
        }
        var d = []
          , f = []
          , h = 1
          , m = null
          , g = 3
          , y = !1
          , _ = !1
          , S = !1
          , b = !1
          , T = typeof setTimeout == "function" ? setTimeout : null
          , M = typeof clearTimeout == "function" ? clearTimeout : null
          , w = typeof setImmediate < "u" ? setImmediate : null;
        function C(F) {
            for (var B = t(f); B !== null; ) {
                if (B.callback === null)
                    i(f);
                else if (B.startTime <= F)
                    i(f),
                    B.sortIndex = B.expirationTime,
                    e(d, B);
                else
                    break;
                B = t(f)
            }
        }
        function R(F) {
            if (S = !1,
            C(F),
            !_)
                if (t(d) !== null)
                    _ = !0,
                    P || (P = !0,
                    z());
                else {
                    var B = t(f);
                    B !== null && W(R, B.startTime - F)
                }
        }
        var P = !1
          , O = -1
          , A = 5
          , U = -1;
        function k() {
            return b ? !0 : !(n.unstable_now() - U < A)
        }
        function j() {
            if (b = !1,
            P) {
                var F = n.unstable_now();
                U = F;
                var B = !0;
                try {
                    e: {
                        _ = !1,
                        S && (S = !1,
                        M(O),
                        O = -1),
                        y = !0;
                        var X = g;
                        try {
                            t: {
                                for (C(F),
                                m = t(d); m !== null && !(m.expirationTime > F && k()); ) {
                                    var te = m.callback;
                                    if (typeof te == "function") {
                                        m.callback = null,
                                        g = m.priorityLevel;
                                        var N = te(m.expirationTime <= F);
                                        if (F = n.unstable_now(),
                                        typeof N == "function") {
                                            m.callback = N,
                                            C(F),
                                            B = !0;
                                            break t
                                        }
                                        m === t(d) && i(d),
                                        C(F)
                                    } else
                                        i(d);
                                    m = t(d)
                                }
                                if (m !== null)
                                    B = !0;
                                else {
                                    var Q = t(f);
                                    Q !== null && W(R, Q.startTime - F),
                                    B = !1
                                }
                            }
                            break e
                        } finally {
                            m = null,
                            g = X,
                            y = !1
                        }
                        B = void 0
                    }
                } finally {
                    B ? z() : P = !1
                }
            }
        }
        var z;
        if (typeof w == "function")
            z = function() {
                w(j)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var K = new MessageChannel
              , Y = K.port2;
            K.port1.onmessage = j,
            z = function() {
                Y.postMessage(null)
            }
        } else
            z = function() {
                T(j, 0)
            }
            ;
        function W(F, B) {
            O = T(function() {
                F(n.unstable_now())
            }, B)
        }
        n.unstable_IdlePriority = 5,
        n.unstable_ImmediatePriority = 1,
        n.unstable_LowPriority = 4,
        n.unstable_NormalPriority = 3,
        n.unstable_Profiling = null,
        n.unstable_UserBlockingPriority = 2,
        n.unstable_cancelCallback = function(F) {
            F.callback = null
        }
        ,
        n.unstable_forceFrameRate = function(F) {
            0 > F || 125 < F ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : A = 0 < F ? Math.floor(1e3 / F) : 5
        }
        ,
        n.unstable_getCurrentPriorityLevel = function() {
            return g
        }
        ,
        n.unstable_next = function(F) {
            switch (g) {
            case 1:
            case 2:
            case 3:
                var B = 3;
                break;
            default:
                B = g
            }
            var X = g;
            g = B;
            try {
                return F()
            } finally {
                g = X
            }
        }
        ,
        n.unstable_requestPaint = function() {
            b = !0
        }
        ,
        n.unstable_runWithPriority = function(F, B) {
            switch (F) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                F = 3
            }
            var X = g;
            g = F;
            try {
                return B()
            } finally {
                g = X
            }
        }
        ,
        n.unstable_scheduleCallback = function(F, B, X) {
            var te = n.unstable_now();
            switch (typeof X == "object" && X !== null ? (X = X.delay,
            X = typeof X == "number" && 0 < X ? te + X : te) : X = te,
            F) {
            case 1:
                var N = -1;
                break;
            case 2:
                N = 250;
                break;
            case 5:
                N = 1073741823;
                break;
            case 4:
                N = 1e4;
                break;
            default:
                N = 5e3
            }
            return N = X + N,
            F = {
                id: h++,
                callback: B,
                priorityLevel: F,
                startTime: X,
                expirationTime: N,
                sortIndex: -1
            },
            X > te ? (F.sortIndex = X,
            e(f, F),
            t(d) === null && F === t(f) && (S ? (M(O),
            O = -1) : S = !0,
            W(R, X - te))) : (F.sortIndex = N,
            e(d, F),
            _ || y || (_ = !0,
            P || (P = !0,
            z()))),
            F
        }
        ,
        n.unstable_shouldYield = k,
        n.unstable_wrapCallback = function(F) {
            var B = g;
            return function() {
                var X = g;
                g = B;
                try {
                    return F.apply(this, arguments)
                } finally {
                    g = X
                }
            }
        }
    }
    )(u_)),
    u_
}
var NA;
function ek() {
    return NA || (NA = 1,
    c_.exports = J5()),
    c_.exports
}
var d_ = {
    exports: {}
}
  , jt = {};
var DA;
function tk() {
    if (DA)
        return jt;
    DA = 1;
    var n = Symbol.for("react.transitional.element")
      , e = Symbol.for("react.portal")
      , t = Symbol.for("react.fragment")
      , i = Symbol.for("react.strict_mode")
      , r = Symbol.for("react.profiler")
      , a = Symbol.for("react.consumer")
      , l = Symbol.for("react.context")
      , c = Symbol.for("react.forward_ref")
      , d = Symbol.for("react.suspense")
      , f = Symbol.for("react.memo")
      , h = Symbol.for("react.lazy")
      , m = Symbol.iterator;
    function g(N) {
        return N === null || typeof N != "object" ? null : (N = m && N[m] || N["@@iterator"],
        typeof N == "function" ? N : null)
    }
    var y = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , _ = Object.assign
      , S = {};
    function b(N, Q, ce) {
        this.props = N,
        this.context = Q,
        this.refs = S,
        this.updater = ce || y
    }
    b.prototype.isReactComponent = {},
    b.prototype.setState = function(N, Q) {
        if (typeof N != "object" && typeof N != "function" && N != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, N, Q, "setState")
    }
    ,
    b.prototype.forceUpdate = function(N) {
        this.updater.enqueueForceUpdate(this, N, "forceUpdate")
    }
    ;
    function T() {}
    T.prototype = b.prototype;
    function M(N, Q, ce) {
        this.props = N,
        this.context = Q,
        this.refs = S,
        this.updater = ce || y
    }
    var w = M.prototype = new T;
    w.constructor = M,
    _(w, b.prototype),
    w.isPureReactComponent = !0;
    var C = Array.isArray
      , R = {
        H: null,
        A: null,
        T: null,
        S: null,
        V: null
    }
      , P = Object.prototype.hasOwnProperty;
    function O(N, Q, ce, xe, Re, ve) {
        return ce = ve.ref,
        {
            $$typeof: n,
            type: N,
            key: Q,
            ref: ce !== void 0 ? ce : null,
            props: ve
        }
    }
    function A(N, Q) {
        return O(N.type, Q, void 0, void 0, void 0, N.props)
    }
    function U(N) {
        return typeof N == "object" && N !== null && N.$$typeof === n
    }
    function k(N) {
        var Q = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + N.replace(/[=:]/g, function(ce) {
            return Q[ce]
        })
    }
    var j = /\/+/g;
    function z(N, Q) {
        return typeof N == "object" && N !== null && N.key != null ? k("" + N.key) : Q.toString(36)
    }
    function K() {}
    function Y(N) {
        switch (N.status) {
        case "fulfilled":
            return N.value;
        case "rejected":
            throw N.reason;
        default:
            switch (typeof N.status == "string" ? N.then(K, K) : (N.status = "pending",
            N.then(function(Q) {
                N.status === "pending" && (N.status = "fulfilled",
                N.value = Q)
            }, function(Q) {
                N.status === "pending" && (N.status = "rejected",
                N.reason = Q)
            })),
            N.status) {
            case "fulfilled":
                return N.value;
            case "rejected":
                throw N.reason
            }
        }
        throw N
    }
    function W(N, Q, ce, xe, Re) {
        var ve = typeof N;
        (ve === "undefined" || ve === "boolean") && (N = null);
        var Z = !1;
        if (N === null)
            Z = !0;
        else
            switch (ve) {
            case "bigint":
            case "string":
            case "number":
                Z = !0;
                break;
            case "object":
                switch (N.$$typeof) {
                case n:
                case e:
                    Z = !0;
                    break;
                case h:
                    return Z = N._init,
                    W(Z(N._payload), Q, ce, xe, Re)
                }
            }
        if (Z)
            return Re = Re(N),
            Z = xe === "" ? "." + z(N, 0) : xe,
            C(Re) ? (ce = "",
            Z != null && (ce = Z.replace(j, "$&/") + "/"),
            W(Re, Q, ce, "", function(Be) {
                return Be
            })) : Re != null && (U(Re) && (Re = A(Re, ce + (Re.key == null || N && N.key === Re.key ? "" : ("" + Re.key).replace(j, "$&/") + "/") + Z)),
            Q.push(Re)),
            1;
        Z = 0;
        var De = xe === "" ? "." : xe + ":";
        if (C(N))
            for (var Me = 0; Me < N.length; Me++)
                xe = N[Me],
                ve = De + z(xe, Me),
                Z += W(xe, Q, ce, ve, Re);
        else if (Me = g(N),
        typeof Me == "function")
            for (N = Me.call(N),
            Me = 0; !(xe = N.next()).done; )
                xe = xe.value,
                ve = De + z(xe, Me++),
                Z += W(xe, Q, ce, ve, Re);
        else if (ve === "object") {
            if (typeof N.then == "function")
                return W(Y(N), Q, ce, xe, Re);
            throw Q = String(N),
            Error("Objects are not valid as a React child (found: " + (Q === "[object Object]" ? "object with keys {" + Object.keys(N).join(", ") + "}" : Q) + "). If you meant to render a collection of children, use an array instead.")
        }
        return Z
    }
    function F(N, Q, ce) {
        if (N == null)
            return N;
        var xe = []
          , Re = 0;
        return W(N, xe, "", "", function(ve) {
            return Q.call(ce, ve, Re++)
        }),
        xe
    }
    function B(N) {
        if (N._status === -1) {
            var Q = N._result;
            Q = Q(),
            Q.then(function(ce) {
                (N._status === 0 || N._status === -1) && (N._status = 1,
                N._result = ce)
            }, function(ce) {
                (N._status === 0 || N._status === -1) && (N._status = 2,
                N._result = ce)
            }),
            N._status === -1 && (N._status = 0,
            N._result = Q)
        }
        if (N._status === 1)
            return N._result.default;
        throw N._result
    }
    var X = typeof reportError == "function" ? reportError : function(N) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var Q = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof N == "object" && N !== null && typeof N.message == "string" ? String(N.message) : String(N),
                error: N
            });
            if (!window.dispatchEvent(Q))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", N);
            return
        }
        console.error(N)
    }
    ;
    function te() {}
    return jt.Children = {
        map: F,
        forEach: function(N, Q, ce) {
            F(N, function() {
                Q.apply(this, arguments)
            }, ce)
        },
        count: function(N) {
            var Q = 0;
            return F(N, function() {
                Q++
            }),
            Q
        },
        toArray: function(N) {
            return F(N, function(Q) {
                return Q
            }) || []
        },
        only: function(N) {
            if (!U(N))
                throw Error("React.Children.only expected to receive a single React element child.");
            return N
        }
    },
    jt.Component = b,
    jt.Fragment = t,
    jt.Profiler = r,
    jt.PureComponent = M,
    jt.StrictMode = i,
    jt.Suspense = d,
    jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = R,
    jt.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(N) {
            return R.H.useMemoCache(N)
        }
    },
    jt.cache = function(N) {
        return function() {
            return N.apply(null, arguments)
        }
    }
    ,
    jt.cloneElement = function(N, Q, ce) {
        if (N == null)
            throw Error("The argument must be a React element, but you passed " + N + ".");
        var xe = _({}, N.props)
          , Re = N.key
          , ve = void 0;
        if (Q != null)
            for (Z in Q.ref !== void 0 && (ve = void 0),
            Q.key !== void 0 && (Re = "" + Q.key),
            Q)
                !P.call(Q, Z) || Z === "key" || Z === "__self" || Z === "__source" || Z === "ref" && Q.ref === void 0 || (xe[Z] = Q[Z]);
        var Z = arguments.length - 2;
        if (Z === 1)
            xe.children = ce;
        else if (1 < Z) {
            for (var De = Array(Z), Me = 0; Me < Z; Me++)
                De[Me] = arguments[Me + 2];
            xe.children = De
        }
        return O(N.type, Re, void 0, void 0, ve, xe)
    }
    ,
    jt.createContext = function(N) {
        return N = {
            $$typeof: l,
            _currentValue: N,
            _currentValue2: N,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        N.Provider = N,
        N.Consumer = {
            $$typeof: a,
            _context: N
        },
        N
    }
    ,
    jt.createElement = function(N, Q, ce) {
        var xe, Re = {}, ve = null;
        if (Q != null)
            for (xe in Q.key !== void 0 && (ve = "" + Q.key),
            Q)
                P.call(Q, xe) && xe !== "key" && xe !== "__self" && xe !== "__source" && (Re[xe] = Q[xe]);
        var Z = arguments.length - 2;
        if (Z === 1)
            Re.children = ce;
        else if (1 < Z) {
            for (var De = Array(Z), Me = 0; Me < Z; Me++)
                De[Me] = arguments[Me + 2];
            Re.children = De
        }
        if (N && N.defaultProps)
            for (xe in Z = N.defaultProps,
            Z)
                Re[xe] === void 0 && (Re[xe] = Z[xe]);
        return O(N, ve, void 0, void 0, null, Re)
    }
    ,
    jt.createRef = function() {
        return {
            current: null
        }
    }
    ,
    jt.forwardRef = function(N) {
        return {
            $$typeof: c,
            render: N
        }
    }
    ,
    jt.isValidElement = U,
    jt.lazy = function(N) {
        return {
            $$typeof: h,
            _payload: {
                _status: -1,
                _result: N
            },
            _init: B
        }
    }
    ,
    jt.memo = function(N, Q) {
        return {
            $$typeof: f,
            type: N,
            compare: Q === void 0 ? null : Q
        }
    }
    ,
    jt.startTransition = function(N) {
        var Q = R.T
          , ce = {};
        R.T = ce;
        try {
            var xe = N()
              , Re = R.S;
            Re !== null && Re(ce, xe),
            typeof xe == "object" && xe !== null && typeof xe.then == "function" && xe.then(te, X)
        } catch (ve) {
            X(ve)
        } finally {
            R.T = Q
        }
    }
    ,
    jt.unstable_useCacheRefresh = function() {
        return R.H.useCacheRefresh()
    }
    ,
    jt.use = function(N) {
        return R.H.use(N)
    }
    ,
    jt.useActionState = function(N, Q, ce) {
        return R.H.useActionState(N, Q, ce)
    }
    ,
    jt.useCallback = function(N, Q) {
        return R.H.useCallback(N, Q)
    }
    ,
    jt.useContext = function(N) {
        return R.H.useContext(N)
    }
    ,
    jt.useDebugValue = function() {}
    ,
    jt.useDeferredValue = function(N, Q) {
        return R.H.useDeferredValue(N, Q)
    }
    ,
    jt.useEffect = function(N, Q, ce) {
        var xe = R.H;
        if (typeof ce == "function")
            throw Error("useEffect CRUD overload is not enabled in this build of React.");
        return xe.useEffect(N, Q)
    }
    ,
    jt.useId = function() {
        return R.H.useId()
    }
    ,
    jt.useImperativeHandle = function(N, Q, ce) {
        return R.H.useImperativeHandle(N, Q, ce)
    }
    ,
    jt.useInsertionEffect = function(N, Q) {
        return R.H.useInsertionEffect(N, Q)
    }
    ,
    jt.useLayoutEffect = function(N, Q) {
        return R.H.useLayoutEffect(N, Q)
    }
    ,
    jt.useMemo = function(N, Q) {
        return R.H.useMemo(N, Q)
    }
    ,
    jt.useOptimistic = function(N, Q) {
        return R.H.useOptimistic(N, Q)
    }
    ,
    jt.useReducer = function(N, Q, ce) {
        return R.H.useReducer(N, Q, ce)
    }
    ,
    jt.useRef = function(N) {
        return R.H.useRef(N)
    }
    ,
    jt.useState = function(N) {
        return R.H.useState(N)
    }
    ,
    jt.useSyncExternalStore = function(N, Q, ce) {
        return R.H.useSyncExternalStore(N, Q, ce)
    }
    ,
    jt.useTransition = function() {
        return R.H.useTransition()
    }
    ,
    jt.version = "19.1.0",
    jt
}
var PA;
function P0() {
    return PA || (PA = 1,
    d_.exports = tk()),
    d_.exports
}
var f_ = {
    exports: {}
}
  , Xi = {};
var OA;
function nk() {
    if (OA)
        return Xi;
    OA = 1;
    var n = P0();
    function e(d) {
        var f = "https://react.dev/errors/" + d;
        if (1 < arguments.length) {
            f += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var h = 2; h < arguments.length; h++)
                f += "&args[]=" + encodeURIComponent(arguments[h])
        }
        return "Minified React error #" + d + "; visit " + f + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function t() {}
    var i = {
        d: {
            f: t,
            r: function() {
                throw Error(e(522))
            },
            D: t,
            C: t,
            L: t,
            m: t,
            X: t,
            S: t,
            M: t
        },
        p: 0,
        findDOMNode: null
    }
      , r = Symbol.for("react.portal");
    function a(d, f, h) {
        var m = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: r,
            key: m == null ? null : "" + m,
            children: d,
            containerInfo: f,
            implementation: h
        }
    }
    var l = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function c(d, f) {
        if (d === "font")
            return "";
        if (typeof f == "string")
            return f === "use-credentials" ? f : ""
    }
    return Xi.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i,
    Xi.createPortal = function(d, f) {
        var h = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!f || f.nodeType !== 1 && f.nodeType !== 9 && f.nodeType !== 11)
            throw Error(e(299));
        return a(d, f, null, h)
    }
    ,
    Xi.flushSync = function(d) {
        var f = l.T
          , h = i.p;
        try {
            if (l.T = null,
            i.p = 2,
            d)
                return d()
        } finally {
            l.T = f,
            i.p = h,
            i.d.f()
        }
    }
    ,
    Xi.preconnect = function(d, f) {
        typeof d == "string" && (f ? (f = f.crossOrigin,
        f = typeof f == "string" ? f === "use-credentials" ? f : "" : void 0) : f = null,
        i.d.C(d, f))
    }
    ,
    Xi.prefetchDNS = function(d) {
        typeof d == "string" && i.d.D(d)
    }
    ,
    Xi.preinit = function(d, f) {
        if (typeof d == "string" && f && typeof f.as == "string") {
            var h = f.as
              , m = c(h, f.crossOrigin)
              , g = typeof f.integrity == "string" ? f.integrity : void 0
              , y = typeof f.fetchPriority == "string" ? f.fetchPriority : void 0;
            h === "style" ? i.d.S(d, typeof f.precedence == "string" ? f.precedence : void 0, {
                crossOrigin: m,
                integrity: g,
                fetchPriority: y
            }) : h === "script" && i.d.X(d, {
                crossOrigin: m,
                integrity: g,
                fetchPriority: y,
                nonce: typeof f.nonce == "string" ? f.nonce : void 0
            })
        }
    }
    ,
    Xi.preinitModule = function(d, f) {
        if (typeof d == "string")
            if (typeof f == "object" && f !== null) {
                if (f.as == null || f.as === "script") {
                    var h = c(f.as, f.crossOrigin);
                    i.d.M(d, {
                        crossOrigin: h,
                        integrity: typeof f.integrity == "string" ? f.integrity : void 0,
                        nonce: typeof f.nonce == "string" ? f.nonce : void 0
                    })
                }
            } else
                f == null && i.d.M(d)
    }
    ,
    Xi.preload = function(d, f) {
        if (typeof d == "string" && typeof f == "object" && f !== null && typeof f.as == "string") {
            var h = f.as
              , m = c(h, f.crossOrigin);
            i.d.L(d, h, {
                crossOrigin: m,
                integrity: typeof f.integrity == "string" ? f.integrity : void 0,
                nonce: typeof f.nonce == "string" ? f.nonce : void 0,
                type: typeof f.type == "string" ? f.type : void 0,
                fetchPriority: typeof f.fetchPriority == "string" ? f.fetchPriority : void 0,
                referrerPolicy: typeof f.referrerPolicy == "string" ? f.referrerPolicy : void 0,
                imageSrcSet: typeof f.imageSrcSet == "string" ? f.imageSrcSet : void 0,
                imageSizes: typeof f.imageSizes == "string" ? f.imageSizes : void 0,
                media: typeof f.media == "string" ? f.media : void 0
            })
        }
    }
    ,
    Xi.preloadModule = function(d, f) {
        if (typeof d == "string")
            if (f) {
                var h = c(f.as, f.crossOrigin);
                i.d.m(d, {
                    as: typeof f.as == "string" && f.as !== "script" ? f.as : void 0,
                    crossOrigin: h,
                    integrity: typeof f.integrity == "string" ? f.integrity : void 0
                })
            } else
                i.d.m(d)
    }
    ,
    Xi.requestFormReset = function(d) {
        i.d.r(d)
    }
    ,
    Xi.unstable_batchedUpdates = function(d, f) {
        return d(f)
    }
    ,
    Xi.useFormState = function(d, f, h) {
        return l.H.useFormState(d, f, h)
    }
    ,
    Xi.useFormStatus = function() {
        return l.H.useHostTransitionStatus()
    }
    ,
    Xi.version = "19.1.0",
    Xi
}
var LA;
function gD() {
    if (LA)
        return f_.exports;
    LA = 1;
    function n() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
            } catch (e) {
                console.error(e)
            }
    }
    return n(),
    f_.exports = nk(),
    f_.exports
}
var IA;
function ik() {
    if (IA)
        return Df;
    IA = 1;
    var n = ek()
      , e = P0()
      , t = gD();
    function i(s) {
        var o = "https://react.dev/errors/" + s;
        if (1 < arguments.length) {
            o += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var u = 2; u < arguments.length; u++)
                o += "&args[]=" + encodeURIComponent(arguments[u])
        }
        return "Minified React error #" + s + "; visit " + o + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function r(s) {
        return !(!s || s.nodeType !== 1 && s.nodeType !== 9 && s.nodeType !== 11)
    }
    function a(s) {
        var o = s
          , u = s;
        if (s.alternate)
            for (; o.return; )
                o = o.return;
        else {
            s = o;
            do
                o = s,
                (o.flags & 4098) !== 0 && (u = o.return),
                s = o.return;
            while (s)
        }
        return o.tag === 3 ? u : null
    }
    function l(s) {
        if (s.tag === 13) {
            var o = s.memoizedState;
            if (o === null && (s = s.alternate,
            s !== null && (o = s.memoizedState)),
            o !== null)
                return o.dehydrated
        }
        return null
    }
    function c(s) {
        if (a(s) !== s)
            throw Error(i(188))
    }
    function d(s) {
        var o = s.alternate;
        if (!o) {
            if (o = a(s),
            o === null)
                throw Error(i(188));
            return o !== s ? null : s
        }
        for (var u = s, p = o; ; ) {
            var x = u.return;
            if (x === null)
                break;
            var E = x.alternate;
            if (E === null) {
                if (p = x.return,
                p !== null) {
                    u = p;
                    continue
                }
                break
            }
            if (x.child === E.child) {
                for (E = x.child; E; ) {
                    if (E === u)
                        return c(x),
                        s;
                    if (E === p)
                        return c(x),
                        o;
                    E = E.sibling
                }
                throw Error(i(188))
            }
            if (u.return !== p.return)
                u = x,
                p = E;
            else {
                for (var I = !1, H = x.child; H; ) {
                    if (H === u) {
                        I = !0,
                        u = x,
                        p = E;
                        break
                    }
                    if (H === p) {
                        I = !0,
                        p = x,
                        u = E;
                        break
                    }
                    H = H.sibling
                }
                if (!I) {
                    for (H = E.child; H; ) {
                        if (H === u) {
                            I = !0,
                            u = E,
                            p = x;
                            break
                        }
                        if (H === p) {
                            I = !0,
                            p = E,
                            u = x;
                            break
                        }
                        H = H.sibling
                    }
                    if (!I)
                        throw Error(i(189))
                }
            }
            if (u.alternate !== p)
                throw Error(i(190))
        }
        if (u.tag !== 3)
            throw Error(i(188));
        return u.stateNode.current === u ? s : o
    }
    function f(s) {
        var o = s.tag;
        if (o === 5 || o === 26 || o === 27 || o === 6)
            return s;
        for (s = s.child; s !== null; ) {
            if (o = f(s),
            o !== null)
                return o;
            s = s.sibling
        }
        return null
    }
    var h = Object.assign
      , m = Symbol.for("react.element")
      , g = Symbol.for("react.transitional.element")
      , y = Symbol.for("react.portal")
      , _ = Symbol.for("react.fragment")
      , S = Symbol.for("react.strict_mode")
      , b = Symbol.for("react.profiler")
      , T = Symbol.for("react.provider")
      , M = Symbol.for("react.consumer")
      , w = Symbol.for("react.context")
      , C = Symbol.for("react.forward_ref")
      , R = Symbol.for("react.suspense")
      , P = Symbol.for("react.suspense_list")
      , O = Symbol.for("react.memo")
      , A = Symbol.for("react.lazy")
      , U = Symbol.for("react.activity")
      , k = Symbol.for("react.memo_cache_sentinel")
      , j = Symbol.iterator;
    function z(s) {
        return s === null || typeof s != "object" ? null : (s = j && s[j] || s["@@iterator"],
        typeof s == "function" ? s : null)
    }
    var K = Symbol.for("react.client.reference");
    function Y(s) {
        if (s == null)
            return null;
        if (typeof s == "function")
            return s.$$typeof === K ? null : s.displayName || s.name || null;
        if (typeof s == "string")
            return s;
        switch (s) {
        case _:
            return "Fragment";
        case b:
            return "Profiler";
        case S:
            return "StrictMode";
        case R:
            return "Suspense";
        case P:
            return "SuspenseList";
        case U:
            return "Activity"
        }
        if (typeof s == "object")
            switch (s.$$typeof) {
            case y:
                return "Portal";
            case w:
                return (s.displayName || "Context") + ".Provider";
            case M:
                return (s._context.displayName || "Context") + ".Consumer";
            case C:
                var o = s.render;
                return s = s.displayName,
                s || (s = o.displayName || o.name || "",
                s = s !== "" ? "ForwardRef(" + s + ")" : "ForwardRef"),
                s;
            case O:
                return o = s.displayName || null,
                o !== null ? o : Y(s.type) || "Memo";
            case A:
                o = s._payload,
                s = s._init;
                try {
                    return Y(s(o))
                } catch {}
            }
        return null
    }
    var W = Array.isArray
      , F = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , B = t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , X = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , te = []
      , N = -1;
    function Q(s) {
        return {
            current: s
        }
    }
    function ce(s) {
        0 > N || (s.current = te[N],
        te[N] = null,
        N--)
    }
    function xe(s, o) {
        N++,
        te[N] = s.current,
        s.current = o
    }
    var Re = Q(null)
      , ve = Q(null)
      , Z = Q(null)
      , De = Q(null);
    function Me(s, o) {
        switch (xe(Z, o),
        xe(ve, s),
        xe(Re, null),
        o.nodeType) {
        case 9:
        case 11:
            s = (s = o.documentElement) && (s = s.namespaceURI) ? tA(s) : 0;
            break;
        default:
            if (s = o.tagName,
            o = o.namespaceURI)
                o = tA(o),
                s = nA(o, s);
            else
                switch (s) {
                case "svg":
                    s = 1;
                    break;
                case "math":
                    s = 2;
                    break;
                default:
                    s = 0
                }
        }
        ce(Re),
        xe(Re, s)
    }
    function Be() {
        ce(Re),
        ce(ve),
        ce(Z)
    }
    function tt(s) {
        s.memoizedState !== null && xe(De, s);
        var o = Re.current
          , u = nA(o, s.type);
        o !== u && (xe(ve, s),
        xe(Re, u))
    }
    function We(s) {
        ve.current === s && (ce(Re),
        ce(ve)),
        De.current === s && (ce(De),
        Mf._currentValue = X)
    }
    var ft = Object.prototype.hasOwnProperty
      , je = n.unstable_scheduleCallback
      , ye = n.unstable_cancelCallback
      , Ie = n.unstable_shouldYield
      , $e = n.unstable_requestPaint
      , ne = n.unstable_now
      , Mt = n.unstable_getCurrentPriorityLevel
      , Tt = n.unstable_ImmediatePriority
      , J = n.unstable_UserBlockingPriority
      , ct = n.unstable_NormalPriority
      , lt = n.unstable_LowPriority
      , Ot = n.unstable_IdlePriority
      , qe = n.log
      , Rt = n.unstable_setDisableYieldValue
      , G = null
      , L = null;
    function re(s) {
        if (typeof qe == "function" && Rt(s),
        L && typeof L.setStrictMode == "function")
            try {
                L.setStrictMode(G, s)
            } catch {}
    }
    var q = Math.clz32 ? Math.clz32 : me
      , ae = Math.log
      , Te = Math.LN2;
    function me(s) {
        return s >>>= 0,
        s === 0 ? 32 : 31 - (ae(s) / Te | 0) | 0
    }
    var oe = 256
      , le = 4194304;
    function we(s) {
        var o = s & 42;
        if (o !== 0)
            return o;
        switch (s & -s) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return s & 4194048;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return s & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return s
        }
    }
    function Ce(s, o, u) {
        var p = s.pendingLanes;
        if (p === 0)
            return 0;
        var x = 0
          , E = s.suspendedLanes
          , I = s.pingedLanes;
        s = s.warmLanes;
        var H = p & 134217727;
        return H !== 0 ? (p = H & ~E,
        p !== 0 ? x = we(p) : (I &= H,
        I !== 0 ? x = we(I) : u || (u = H & ~s,
        u !== 0 && (x = we(u))))) : (H = p & ~E,
        H !== 0 ? x = we(H) : I !== 0 ? x = we(I) : u || (u = p & ~s,
        u !== 0 && (x = we(u)))),
        x === 0 ? 0 : o !== 0 && o !== x && (o & E) === 0 && (E = x & -x,
        u = o & -o,
        E >= u || E === 32 && (u & 4194048) !== 0) ? o : x
    }
    function Ae(s, o) {
        return (s.pendingLanes & ~(s.suspendedLanes & ~s.pingedLanes) & o) === 0
    }
    function Pe(s, o) {
        switch (s) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return o + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return o + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function He() {
        var s = oe;
        return oe <<= 1,
        (oe & 4194048) === 0 && (oe = 256),
        s
    }
    function xt() {
        var s = le;
        return le <<= 1,
        (le & 62914560) === 0 && (le = 4194304),
        s
    }
    function Et(s) {
        for (var o = [], u = 0; 31 > u; u++)
            o.push(s);
        return o
    }
    function ee(s, o) {
        s.pendingLanes |= o,
        o !== 268435456 && (s.suspendedLanes = 0,
        s.pingedLanes = 0,
        s.warmLanes = 0)
    }
    function Ve(s, o, u, p, x, E) {
        var I = s.pendingLanes;
        s.pendingLanes = u,
        s.suspendedLanes = 0,
        s.pingedLanes = 0,
        s.warmLanes = 0,
        s.expiredLanes &= u,
        s.entangledLanes &= u,
        s.errorRecoveryDisabledLanes &= u,
        s.shellSuspendCounter = 0;
        var H = s.entanglements
          , $ = s.expirationTimes
          , ge = s.hiddenUpdates;
        for (u = I & ~u; 0 < u; ) {
            var Le = 31 - q(u)
              , ke = 1 << Le;
            H[Le] = 0,
            $[Le] = -1;
            var be = ge[Le];
            if (be !== null)
                for (ge[Le] = null,
                Le = 0; Le < be.length; Le++) {
                    var Ee = be[Le];
                    Ee !== null && (Ee.lane &= -536870913)
                }
            u &= ~ke
        }
        p !== 0 && Ne(s, p, 0),
        E !== 0 && x === 0 && s.tag !== 0 && (s.suspendedLanes |= E & ~(I & ~o))
    }
    function Ne(s, o, u) {
        s.pendingLanes |= o,
        s.suspendedLanes &= ~o;
        var p = 31 - q(o);
        s.entangledLanes |= o,
        s.entanglements[p] = s.entanglements[p] | 1073741824 | u & 4194090
    }
    function Qe(s, o) {
        var u = s.entangledLanes |= o;
        for (s = s.entanglements; u; ) {
            var p = 31 - q(u)
              , x = 1 << p;
            x & o | s[p] & o && (s[p] |= o),
            u &= ~x
        }
    }
    function Ge(s) {
        switch (s) {
        case 2:
            s = 1;
            break;
        case 8:
            s = 4;
            break;
        case 32:
            s = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            s = 128;
            break;
        case 268435456:
            s = 134217728;
            break;
        default:
            s = 0
        }
        return s
    }
    function Fe(s) {
        return s &= -s,
        2 < s ? 8 < s ? (s & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function ze() {
        var s = B.p;
        return s !== 0 ? s : (s = window.event,
        s === void 0 ? 32 : bA(s.type))
    }
    function Xe(s, o) {
        var u = B.p;
        try {
            return B.p = s,
            o()
        } finally {
            B.p = u
        }
    }
    var ut = Math.random().toString(36).slice(2)
      , Oe = "__reactFiber$" + ut
      , st = "__reactProps$" + ut
      , rt = "__reactContainer$" + ut
      , wt = "__reactEvents$" + ut
      , Un = "__reactListeners$" + ut
      , kt = "__reactHandles$" + ut
      , rn = "__reactResources$" + ut
      , Se = "__reactMarker$" + ut;
    function Ze(s) {
        delete s[Oe],
        delete s[st],
        delete s[wt],
        delete s[Un],
        delete s[kt]
    }
    function Ke(s) {
        var o = s[Oe];
        if (o)
            return o;
        for (var u = s.parentNode; u; ) {
            if (o = u[rt] || u[Oe]) {
                if (u = o.alternate,
                o.child !== null || u !== null && u.child !== null)
                    for (s = aA(s); s !== null; ) {
                        if (u = s[Oe])
                            return u;
                        s = aA(s)
                    }
                return o
            }
            s = u,
            u = s.parentNode
        }
        return null
    }
    function gt(s) {
        if (s = s[Oe] || s[rt]) {
            var o = s.tag;
            if (o === 5 || o === 6 || o === 13 || o === 26 || o === 27 || o === 3)
                return s
        }
        return null
    }
    function an(s) {
        var o = s.tag;
        if (o === 5 || o === 26 || o === 27 || o === 6)
            return s.stateNode;
        throw Error(i(33))
    }
    function Bt(s) {
        var o = s[rn];
        return o || (o = s[rn] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        o
    }
    function It(s) {
        s[Se] = !0
    }
    var Vn = new Set
      , Ln = {};
    function hn(s, o) {
        pn(s, o),
        pn(s + "Capture", o)
    }
    function pn(s, o) {
        for (Ln[s] = o,
        s = 0; s < o.length; s++)
            Vn.add(o[s])
    }
    var tr = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , pi = {}
      , un = {};
    function Hn(s) {
        return ft.call(un, s) ? !0 : ft.call(pi, s) ? !1 : tr.test(s) ? un[s] = !0 : (pi[s] = !0,
        !1)
    }
    function Ii(s, o, u) {
        if (Hn(o))
            if (u === null)
                s.removeAttribute(o);
            else {
                switch (typeof u) {
                case "undefined":
                case "function":
                case "symbol":
                    s.removeAttribute(o);
                    return;
                case "boolean":
                    var p = o.toLowerCase().slice(0, 5);
                    if (p !== "data-" && p !== "aria-") {
                        s.removeAttribute(o);
                        return
                    }
                }
                s.setAttribute(o, "" + u)
            }
    }
    function V(s, o, u) {
        if (u === null)
            s.removeAttribute(o);
        else {
            switch (typeof u) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                s.removeAttribute(o);
                return
            }
            s.setAttribute(o, "" + u)
        }
    }
    function se(s, o, u, p) {
        if (p === null)
            s.removeAttribute(u);
        else {
            switch (typeof p) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                s.removeAttribute(u);
                return
            }
            s.setAttributeNS(o, u, "" + p)
        }
    }
    var _e, fe;
    function he(s) {
        if (_e === void 0)
            try {
                throw Error()
            } catch (u) {
                var o = u.stack.trim().match(/\n( *(at )?)/);
                _e = o && o[1] || "",
                fe = -1 < u.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < u.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + _e + s + fe
    }
    var Je = !1;
    function et(s, o) {
        if (!s || Je)
            return "";
        Je = !0;
        var u = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var p = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (o) {
                            var ke = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(ke.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(ke, [])
                                } catch (Ee) {
                                    var be = Ee
                                }
                                Reflect.construct(s, [], ke)
                            } else {
                                try {
                                    ke.call()
                                } catch (Ee) {
                                    be = Ee
                                }
                                s.call(ke.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (Ee) {
                                be = Ee
                            }
                            (ke = s()) && typeof ke.catch == "function" && ke.catch(function() {})
                        }
                    } catch (Ee) {
                        if (Ee && be && typeof Ee.stack == "string")
                            return [Ee.stack, be.stack]
                    }
                    return [null, null]
                }
            };
            p.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var x = Object.getOwnPropertyDescriptor(p.DetermineComponentFrameRoot, "name");
            x && x.configurable && Object.defineProperty(p.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var E = p.DetermineComponentFrameRoot()
              , I = E[0]
              , H = E[1];
            if (I && H) {
                var $ = I.split(`
`)
                  , ge = H.split(`
`);
                for (x = p = 0; p < $.length && !$[p].includes("DetermineComponentFrameRoot"); )
                    p++;
                for (; x < ge.length && !ge[x].includes("DetermineComponentFrameRoot"); )
                    x++;
                if (p === $.length || x === ge.length)
                    for (p = $.length - 1,
                    x = ge.length - 1; 1 <= p && 0 <= x && $[p] !== ge[x]; )
                        x--;
                for (; 1 <= p && 0 <= x; p--,
                x--)
                    if ($[p] !== ge[x]) {
                        if (p !== 1 || x !== 1)
                            do
                                if (p--,
                                x--,
                                0 > x || $[p] !== ge[x]) {
                                    var Le = `
` + $[p].replace(" at new ", " at ");
                                    return s.displayName && Le.includes("<anonymous>") && (Le = Le.replace("<anonymous>", s.displayName)),
                                    Le
                                }
                            while (1 <= p && 0 <= x);
                        break
                    }
            }
        } finally {
            Je = !1,
            Error.prepareStackTrace = u
        }
        return (u = s ? s.displayName || s.name : "") ? he(u) : ""
    }
    function nt(s) {
        switch (s.tag) {
        case 26:
        case 27:
        case 5:
            return he(s.type);
        case 16:
            return he("Lazy");
        case 13:
            return he("Suspense");
        case 19:
            return he("SuspenseList");
        case 0:
        case 15:
            return et(s.type, !1);
        case 11:
            return et(s.type.render, !1);
        case 1:
            return et(s.type, !0);
        case 31:
            return he("Activity");
        default:
            return ""
        }
    }
    function vt(s) {
        try {
            var o = "";
            do
                o += nt(s),
                s = s.return;
            while (s);
            return o
        } catch (u) {
            return `
Error generating stack: ` + u.message + `
` + u.stack
        }
    }
    function at(s) {
        switch (typeof s) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return s;
        case "object":
            return s;
        default:
            return ""
        }
    }
    function Lt(s) {
        var o = s.type;
        return (s = s.nodeName) && s.toLowerCase() === "input" && (o === "checkbox" || o === "radio")
    }
    function zt(s) {
        var o = Lt(s) ? "checked" : "value"
          , u = Object.getOwnPropertyDescriptor(s.constructor.prototype, o)
          , p = "" + s[o];
        if (!s.hasOwnProperty(o) && typeof u < "u" && typeof u.get == "function" && typeof u.set == "function") {
            var x = u.get
              , E = u.set;
            return Object.defineProperty(s, o, {
                configurable: !0,
                get: function() {
                    return x.call(this)
                },
                set: function(I) {
                    p = "" + I,
                    E.call(this, I)
                }
            }),
            Object.defineProperty(s, o, {
                enumerable: u.enumerable
            }),
            {
                getValue: function() {
                    return p
                },
                setValue: function(I) {
                    p = "" + I
                },
                stopTracking: function() {
                    s._valueTracker = null,
                    delete s[o]
                }
            }
        }
    }
    function _t(s) {
        s._valueTracker || (s._valueTracker = zt(s))
    }
    function dn(s) {
        if (!s)
            return !1;
        var o = s._valueTracker;
        if (!o)
            return !0;
        var u = o.getValue()
          , p = "";
        return s && (p = Lt(s) ? s.checked ? "true" : "false" : s.value),
        s = p,
        s !== u ? (o.setValue(s),
        !0) : !1
    }
    function Pn(s) {
        if (s = s || (typeof document < "u" ? document : void 0),
        typeof s > "u")
            return null;
        try {
            return s.activeElement || s.body
        } catch {
            return s.body
        }
    }
    var Fn = /[\n"\\]/g;
    function Vt(s) {
        return s.replace(Fn, function(o) {
            return "\\" + o.charCodeAt(0).toString(16) + " "
        })
    }
    function si(s, o, u, p, x, E, I, H) {
        s.name = "",
        I != null && typeof I != "function" && typeof I != "symbol" && typeof I != "boolean" ? s.type = I : s.removeAttribute("type"),
        o != null ? I === "number" ? (o === 0 && s.value === "" || s.value != o) && (s.value = "" + at(o)) : s.value !== "" + at(o) && (s.value = "" + at(o)) : I !== "submit" && I !== "reset" || s.removeAttribute("value"),
        o != null ? Ui(s, I, at(o)) : u != null ? Ui(s, I, at(u)) : p != null && s.removeAttribute("value"),
        x == null && E != null && (s.defaultChecked = !!E),
        x != null && (s.checked = x && typeof x != "function" && typeof x != "symbol"),
        H != null && typeof H != "function" && typeof H != "symbol" && typeof H != "boolean" ? s.name = "" + at(H) : s.removeAttribute("name")
    }
    function ot(s, o, u, p, x, E, I, H) {
        if (E != null && typeof E != "function" && typeof E != "symbol" && typeof E != "boolean" && (s.type = E),
        o != null || u != null) {
            if (!(E !== "submit" && E !== "reset" || o != null))
                return;
            u = u != null ? "" + at(u) : "",
            o = o != null ? "" + at(o) : u,
            H || o === s.value || (s.value = o),
            s.defaultValue = o
        }
        p = p ?? x,
        p = typeof p != "function" && typeof p != "symbol" && !!p,
        s.checked = H ? s.checked : !!p,
        s.defaultChecked = !!p,
        I != null && typeof I != "function" && typeof I != "symbol" && typeof I != "boolean" && (s.name = I)
    }
    function Ui(s, o, u) {
        o === "number" && Pn(s.ownerDocument) === s || s.defaultValue === "" + u || (s.defaultValue = "" + u)
    }
    function Ht(s, o, u, p) {
        if (s = s.options,
        o) {
            o = {};
            for (var x = 0; x < u.length; x++)
                o["$" + u[x]] = !0;
            for (u = 0; u < s.length; u++)
                x = o.hasOwnProperty("$" + s[u].value),
                s[u].selected !== x && (s[u].selected = x),
                x && p && (s[u].defaultSelected = !0)
        } else {
            for (u = "" + at(u),
            o = null,
            x = 0; x < s.length; x++) {
                if (s[x].value === u) {
                    s[x].selected = !0,
                    p && (s[x].defaultSelected = !0);
                    return
                }
                o !== null || s[x].disabled || (o = s[x])
            }
            o !== null && (o.selected = !0)
        }
    }
    function nr(s, o, u) {
        if (o != null && (o = "" + at(o),
        o !== s.value && (s.value = o),
        u == null)) {
            s.defaultValue !== o && (s.defaultValue = o);
            return
        }
        s.defaultValue = u != null ? "" + at(u) : ""
    }
    function Lr(s, o, u, p) {
        if (o == null) {
            if (p != null) {
                if (u != null)
                    throw Error(i(92));
                if (W(p)) {
                    if (1 < p.length)
                        throw Error(i(93));
                    p = p[0]
                }
                u = p
            }
            u == null && (u = ""),
            o = u
        }
        u = at(o),
        s.defaultValue = u,
        p = s.textContent,
        p === u && p !== "" && p !== null && (s.value = p)
    }
    function ir(s, o) {
        if (o) {
            var u = s.firstChild;
            if (u && u === s.lastChild && u.nodeType === 3) {
                u.nodeValue = o;
                return
            }
        }
        s.textContent = o
    }
    var bo = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function mn(s, o, u) {
        var p = o.indexOf("--") === 0;
        u == null || typeof u == "boolean" || u === "" ? p ? s.setProperty(o, "") : o === "float" ? s.cssFloat = "" : s[o] = "" : p ? s.setProperty(o, u) : typeof u != "number" || u === 0 || bo.has(o) ? o === "float" ? s.cssFloat = u : s[o] = ("" + u).trim() : s[o] = u + "px"
    }
    function kn(s, o, u) {
        if (o != null && typeof o != "object")
            throw Error(i(62));
        if (s = s.style,
        u != null) {
            for (var p in u)
                !u.hasOwnProperty(p) || o != null && o.hasOwnProperty(p) || (p.indexOf("--") === 0 ? s.setProperty(p, "") : p === "float" ? s.cssFloat = "" : s[p] = "");
            for (var x in o)
                p = o[x],
                o.hasOwnProperty(x) && u[x] !== p && mn(s, x, p)
        } else
            for (var E in o)
                o.hasOwnProperty(E) && mn(s, E, o[E])
    }
    function os(s) {
        if (s.indexOf("-") === -1)
            return !1;
        switch (s) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var Tn = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , Ys = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Cs(s) {
        return Ys.test("" + s) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : s
    }
    var Fc = null;
    function lv(s) {
        return s = s.target || s.srcElement || window,
        s.correspondingUseElement && (s = s.correspondingUseElement),
        s.nodeType === 3 ? s.parentNode : s
    }
    var kc = null
      , Bc = null;
    function i1(s) {
        var o = gt(s);
        if (o && (s = o.stateNode)) {
            var u = s[st] || null;
            e: switch (s = o.stateNode,
            o.type) {
            case "input":
                if (si(s, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name),
                o = u.name,
                u.type === "radio" && o != null) {
                    for (u = s; u.parentNode; )
                        u = u.parentNode;
                    for (u = u.querySelectorAll('input[name="' + Vt("" + o) + '"][type="radio"]'),
                    o = 0; o < u.length; o++) {
                        var p = u[o];
                        if (p !== s && p.form === s.form) {
                            var x = p[st] || null;
                            if (!x)
                                throw Error(i(90));
                            si(p, x.value, x.defaultValue, x.defaultValue, x.checked, x.defaultChecked, x.type, x.name)
                        }
                    }
                    for (o = 0; o < u.length; o++)
                        p = u[o],
                        p.form === s.form && dn(p)
                }
                break e;
            case "textarea":
                nr(s, u.value, u.defaultValue);
                break e;
            case "select":
                o = u.value,
                o != null && Ht(s, !!u.multiple, o, !1)
            }
        }
    }
    var cv = !1;
    function r1(s, o, u) {
        if (cv)
            return s(o, u);
        cv = !0;
        try {
            var p = s(o);
            return p
        } finally {
            if (cv = !1,
            (kc !== null || Bc !== null) && (Xp(),
            kc && (o = kc,
            s = Bc,
            Bc = kc = null,
            i1(o),
            s)))
                for (o = 0; o < s.length; o++)
                    i1(s[o])
        }
    }
    function Fd(s, o) {
        var u = s.stateNode;
        if (u === null)
            return null;
        var p = u[st] || null;
        if (p === null)
            return null;
        u = p[o];
        e: switch (o) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (p = !p.disabled) || (s = s.type,
            p = !(s === "button" || s === "input" || s === "select" || s === "textarea")),
            s = !p;
            break e;
        default:
            s = !1
        }
        if (s)
            return null;
        if (u && typeof u != "function")
            throw Error(i(231, o, typeof u));
        return u
    }
    var Pa = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , uv = !1;
    if (Pa)
        try {
            var kd = {};
            Object.defineProperty(kd, "passive", {
                get: function() {
                    uv = !0
                }
            }),
            window.addEventListener("test", kd, kd),
            window.removeEventListener("test", kd, kd)
        } catch {
            uv = !1
        }
    var So = null
      , dv = null
      , lp = null;
    function s1() {
        if (lp)
            return lp;
        var s, o = dv, u = o.length, p, x = "value" in So ? So.value : So.textContent, E = x.length;
        for (s = 0; s < u && o[s] === x[s]; s++)
            ;
        var I = u - s;
        for (p = 1; p <= I && o[u - p] === x[E - p]; p++)
            ;
        return lp = x.slice(s, 1 < p ? 1 - p : void 0)
    }
    function cp(s) {
        var o = s.keyCode;
        return "charCode" in s ? (s = s.charCode,
        s === 0 && o === 13 && (s = 13)) : s = o,
        s === 10 && (s = 13),
        32 <= s || s === 13 ? s : 0
    }
    function up() {
        return !0
    }
    function a1() {
        return !1
    }
    function _r(s) {
        function o(u, p, x, E, I) {
            this._reactName = u,
            this._targetInst = x,
            this.type = p,
            this.nativeEvent = E,
            this.target = I,
            this.currentTarget = null;
            for (var H in s)
                s.hasOwnProperty(H) && (u = s[H],
                this[H] = u ? u(E) : E[H]);
            return this.isDefaultPrevented = (E.defaultPrevented != null ? E.defaultPrevented : E.returnValue === !1) ? up : a1,
            this.isPropagationStopped = a1,
            this
        }
        return h(o.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var u = this.nativeEvent;
                u && (u.preventDefault ? u.preventDefault() : typeof u.returnValue != "unknown" && (u.returnValue = !1),
                this.isDefaultPrevented = up)
            },
            stopPropagation: function() {
                var u = this.nativeEvent;
                u && (u.stopPropagation ? u.stopPropagation() : typeof u.cancelBubble != "unknown" && (u.cancelBubble = !0),
                this.isPropagationStopped = up)
            },
            persist: function() {},
            isPersistent: up
        }),
        o
    }
    var Cl = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(s) {
            return s.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, dp = _r(Cl), Bd = h({}, Cl, {
        view: 0,
        detail: 0
    }), $U = _r(Bd), fv, hv, zd, fp = h({}, Bd, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: mv,
        button: 0,
        buttons: 0,
        relatedTarget: function(s) {
            return s.relatedTarget === void 0 ? s.fromElement === s.srcElement ? s.toElement : s.fromElement : s.relatedTarget
        },
        movementX: function(s) {
            return "movementX" in s ? s.movementX : (s !== zd && (zd && s.type === "mousemove" ? (fv = s.screenX - zd.screenX,
            hv = s.screenY - zd.screenY) : hv = fv = 0,
            zd = s),
            fv)
        },
        movementY: function(s) {
            return "movementY" in s ? s.movementY : hv
        }
    }), o1 = _r(fp), ZU = h({}, fp, {
        dataTransfer: 0
    }), QU = _r(ZU), JU = h({}, Bd, {
        relatedTarget: 0
    }), pv = _r(JU), eF = h({}, Cl, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), tF = _r(eF), nF = h({}, Cl, {
        clipboardData: function(s) {
            return "clipboardData" in s ? s.clipboardData : window.clipboardData
        }
    }), iF = _r(nF), rF = h({}, Cl, {
        data: 0
    }), l1 = _r(rF), sF = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, aF = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, oF = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function lF(s) {
        var o = this.nativeEvent;
        return o.getModifierState ? o.getModifierState(s) : (s = oF[s]) ? !!o[s] : !1
    }
    function mv() {
        return lF
    }
    var cF = h({}, Bd, {
        key: function(s) {
            if (s.key) {
                var o = sF[s.key] || s.key;
                if (o !== "Unidentified")
                    return o
            }
            return s.type === "keypress" ? (s = cp(s),
            s === 13 ? "Enter" : String.fromCharCode(s)) : s.type === "keydown" || s.type === "keyup" ? aF[s.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: mv,
        charCode: function(s) {
            return s.type === "keypress" ? cp(s) : 0
        },
        keyCode: function(s) {
            return s.type === "keydown" || s.type === "keyup" ? s.keyCode : 0
        },
        which: function(s) {
            return s.type === "keypress" ? cp(s) : s.type === "keydown" || s.type === "keyup" ? s.keyCode : 0
        }
    })
      , uF = _r(cF)
      , dF = h({}, fp, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , c1 = _r(dF)
      , fF = h({}, Bd, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: mv
    })
      , hF = _r(fF)
      , pF = h({}, Cl, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , mF = _r(pF)
      , gF = h({}, fp, {
        deltaX: function(s) {
            return "deltaX" in s ? s.deltaX : "wheelDeltaX" in s ? -s.wheelDeltaX : 0
        },
        deltaY: function(s) {
            return "deltaY" in s ? s.deltaY : "wheelDeltaY" in s ? -s.wheelDeltaY : "wheelDelta" in s ? -s.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , vF = _r(gF)
      , yF = h({}, Cl, {
        newState: 0,
        oldState: 0
    })
      , _F = _r(yF)
      , xF = [9, 13, 27, 32]
      , gv = Pa && "CompositionEvent" in window
      , jd = null;
    Pa && "documentMode" in document && (jd = document.documentMode);
    var bF = Pa && "TextEvent" in window && !jd
      , u1 = Pa && (!gv || jd && 8 < jd && 11 >= jd)
      , d1 = " "
      , f1 = !1;
    function h1(s, o) {
        switch (s) {
        case "keyup":
            return xF.indexOf(o.keyCode) !== -1;
        case "keydown":
            return o.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function p1(s) {
        return s = s.detail,
        typeof s == "object" && "data" in s ? s.data : null
    }
    var zc = !1;
    function SF(s, o) {
        switch (s) {
        case "compositionend":
            return p1(o);
        case "keypress":
            return o.which !== 32 ? null : (f1 = !0,
            d1);
        case "textInput":
            return s = o.data,
            s === d1 && f1 ? null : s;
        default:
            return null
        }
    }
    function TF(s, o) {
        if (zc)
            return s === "compositionend" || !gv && h1(s, o) ? (s = s1(),
            lp = dv = So = null,
            zc = !1,
            s) : null;
        switch (s) {
        case "paste":
            return null;
        case "keypress":
            if (!(o.ctrlKey || o.altKey || o.metaKey) || o.ctrlKey && o.altKey) {
                if (o.char && 1 < o.char.length)
                    return o.char;
                if (o.which)
                    return String.fromCharCode(o.which)
            }
            return null;
        case "compositionend":
            return u1 && o.locale !== "ko" ? null : o.data;
        default:
            return null
        }
    }
    var EF = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function m1(s) {
        var o = s && s.nodeName && s.nodeName.toLowerCase();
        return o === "input" ? !!EF[s.type] : o === "textarea"
    }
    function g1(s, o, u, p) {
        kc ? Bc ? Bc.push(p) : Bc = [p] : kc = p,
        o = Qp(o, "onChange"),
        0 < o.length && (u = new dp("onChange","change",null,u,p),
        s.push({
            event: u,
            listeners: o
        }))
    }
    var Vd = null
      , Hd = null;
    function MF(s) {
        $w(s, 0)
    }
    function hp(s) {
        var o = an(s);
        if (dn(o))
            return s
    }
    function v1(s, o) {
        if (s === "change")
            return o
    }
    var y1 = !1;
    if (Pa) {
        var vv;
        if (Pa) {
            var yv = "oninput" in document;
            if (!yv) {
                var _1 = document.createElement("div");
                _1.setAttribute("oninput", "return;"),
                yv = typeof _1.oninput == "function"
            }
            vv = yv
        } else
            vv = !1;
        y1 = vv && (!document.documentMode || 9 < document.documentMode)
    }
    function x1() {
        Vd && (Vd.detachEvent("onpropertychange", b1),
        Hd = Vd = null)
    }
    function b1(s) {
        if (s.propertyName === "value" && hp(Hd)) {
            var o = [];
            g1(o, Hd, s, lv(s)),
            r1(MF, o)
        }
    }
    function wF(s, o, u) {
        s === "focusin" ? (x1(),
        Vd = o,
        Hd = u,
        Vd.attachEvent("onpropertychange", b1)) : s === "focusout" && x1()
    }
    function AF(s) {
        if (s === "selectionchange" || s === "keyup" || s === "keydown")
            return hp(Hd)
    }
    function CF(s, o) {
        if (s === "click")
            return hp(o)
    }
    function RF(s, o) {
        if (s === "input" || s === "change")
            return hp(o)
    }
    function NF(s, o) {
        return s === o && (s !== 0 || 1 / s === 1 / o) || s !== s && o !== o
    }
    var Ir = typeof Object.is == "function" ? Object.is : NF;
    function Gd(s, o) {
        if (Ir(s, o))
            return !0;
        if (typeof s != "object" || s === null || typeof o != "object" || o === null)
            return !1;
        var u = Object.keys(s)
          , p = Object.keys(o);
        if (u.length !== p.length)
            return !1;
        for (p = 0; p < u.length; p++) {
            var x = u[p];
            if (!ft.call(o, x) || !Ir(s[x], o[x]))
                return !1
        }
        return !0
    }
    function S1(s) {
        for (; s && s.firstChild; )
            s = s.firstChild;
        return s
    }
    function T1(s, o) {
        var u = S1(s);
        s = 0;
        for (var p; u; ) {
            if (u.nodeType === 3) {
                if (p = s + u.textContent.length,
                s <= o && p >= o)
                    return {
                        node: u,
                        offset: o - s
                    };
                s = p
            }
            e: {
                for (; u; ) {
                    if (u.nextSibling) {
                        u = u.nextSibling;
                        break e
                    }
                    u = u.parentNode
                }
                u = void 0
            }
            u = S1(u)
        }
    }
    function E1(s, o) {
        return s && o ? s === o ? !0 : s && s.nodeType === 3 ? !1 : o && o.nodeType === 3 ? E1(s, o.parentNode) : "contains" in s ? s.contains(o) : s.compareDocumentPosition ? !!(s.compareDocumentPosition(o) & 16) : !1 : !1
    }
    function M1(s) {
        s = s != null && s.ownerDocument != null && s.ownerDocument.defaultView != null ? s.ownerDocument.defaultView : window;
        for (var o = Pn(s.document); o instanceof s.HTMLIFrameElement; ) {
            try {
                var u = typeof o.contentWindow.location.href == "string"
            } catch {
                u = !1
            }
            if (u)
                s = o.contentWindow;
            else
                break;
            o = Pn(s.document)
        }
        return o
    }
    function _v(s) {
        var o = s && s.nodeName && s.nodeName.toLowerCase();
        return o && (o === "input" && (s.type === "text" || s.type === "search" || s.type === "tel" || s.type === "url" || s.type === "password") || o === "textarea" || s.contentEditable === "true")
    }
    var DF = Pa && "documentMode" in document && 11 >= document.documentMode
      , jc = null
      , xv = null
      , Wd = null
      , bv = !1;
    function w1(s, o, u) {
        var p = u.window === u ? u.document : u.nodeType === 9 ? u : u.ownerDocument;
        bv || jc == null || jc !== Pn(p) || (p = jc,
        "selectionStart" in p && _v(p) ? p = {
            start: p.selectionStart,
            end: p.selectionEnd
        } : (p = (p.ownerDocument && p.ownerDocument.defaultView || window).getSelection(),
        p = {
            anchorNode: p.anchorNode,
            anchorOffset: p.anchorOffset,
            focusNode: p.focusNode,
            focusOffset: p.focusOffset
        }),
        Wd && Gd(Wd, p) || (Wd = p,
        p = Qp(xv, "onSelect"),
        0 < p.length && (o = new dp("onSelect","select",null,o,u),
        s.push({
            event: o,
            listeners: p
        }),
        o.target = jc)))
    }
    function Rl(s, o) {
        var u = {};
        return u[s.toLowerCase()] = o.toLowerCase(),
        u["Webkit" + s] = "webkit" + o,
        u["Moz" + s] = "moz" + o,
        u
    }
    var Vc = {
        animationend: Rl("Animation", "AnimationEnd"),
        animationiteration: Rl("Animation", "AnimationIteration"),
        animationstart: Rl("Animation", "AnimationStart"),
        transitionrun: Rl("Transition", "TransitionRun"),
        transitionstart: Rl("Transition", "TransitionStart"),
        transitioncancel: Rl("Transition", "TransitionCancel"),
        transitionend: Rl("Transition", "TransitionEnd")
    }
      , Sv = {}
      , A1 = {};
    Pa && (A1 = document.createElement("div").style,
    "AnimationEvent" in window || (delete Vc.animationend.animation,
    delete Vc.animationiteration.animation,
    delete Vc.animationstart.animation),
    "TransitionEvent" in window || delete Vc.transitionend.transition);
    function Nl(s) {
        if (Sv[s])
            return Sv[s];
        if (!Vc[s])
            return s;
        var o = Vc[s], u;
        for (u in o)
            if (o.hasOwnProperty(u) && u in A1)
                return Sv[s] = o[u];
        return s
    }
    var C1 = Nl("animationend")
      , R1 = Nl("animationiteration")
      , N1 = Nl("animationstart")
      , PF = Nl("transitionrun")
      , OF = Nl("transitionstart")
      , LF = Nl("transitioncancel")
      , D1 = Nl("transitionend")
      , P1 = new Map
      , Tv = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    Tv.push("scrollEnd");
    function Rs(s, o) {
        P1.set(s, o),
        hn(o, [s])
    }
    var O1 = new WeakMap;
    function ls(s, o) {
        if (typeof s == "object" && s !== null) {
            var u = O1.get(s);
            return u !== void 0 ? u : (o = {
                value: s,
                source: o,
                stack: vt(o)
            },
            O1.set(s, o),
            o)
        }
        return {
            value: s,
            source: o,
            stack: vt(o)
        }
    }
    var cs = []
      , Hc = 0
      , Ev = 0;
    function pp() {
        for (var s = Hc, o = Ev = Hc = 0; o < s; ) {
            var u = cs[o];
            cs[o++] = null;
            var p = cs[o];
            cs[o++] = null;
            var x = cs[o];
            cs[o++] = null;
            var E = cs[o];
            if (cs[o++] = null,
            p !== null && x !== null) {
                var I = p.pending;
                I === null ? x.next = x : (x.next = I.next,
                I.next = x),
                p.pending = x
            }
            E !== 0 && L1(u, x, E)
        }
    }
    function mp(s, o, u, p) {
        cs[Hc++] = s,
        cs[Hc++] = o,
        cs[Hc++] = u,
        cs[Hc++] = p,
        Ev |= p,
        s.lanes |= p,
        s = s.alternate,
        s !== null && (s.lanes |= p)
    }
    function Mv(s, o, u, p) {
        return mp(s, o, u, p),
        gp(s)
    }
    function Gc(s, o) {
        return s.lanes |= o,
        s.alternate !== null && (s.alternate.lanes |= o),
        s
    }
    return Df;
}
