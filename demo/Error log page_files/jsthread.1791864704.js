self.Thread = (function () {
    class Thread {
        static #private_reportFunction = null;
        static #private_Promise = Promise;
        static generateBlob(params) { return threadGenerateBlob(params); }
        static createFromBlob(params) { return threadCreateFromBlob(params); }
        static createWorkerPool(params) { return (new WorkerPool(new WorkerPoolOptions(params))); }
        static create(params) { return threadCreate(params); }
        static close(workerThread) { threadClose(workerThread); }
        static sleep(ms) { return new core.Promise((resolve, reject) => { core.rawSetTimeout(resolve, ms); }); }
        static hookError(f) { threadHookError(f); }
        static addClockCallback(func) { addClockCallback(func); }
        static addErrorHandler(handler) { return threadAddErrorHandler(handler); }
        static setFileMap(source, dest) { threadSetFileMap(source, dest); }
        static sendError(filename, message, stack) { threadSendError(filename, message, stack); }   //  simulate an error
        static execFunc(func, params) { return core.execFunc(func, params); }
        static call(func, params) { core.call(() => { core.execFunc(func, params ?? []); }); }
        static setTimeout(params) { return threadSetTimeout(params); }
        static wait(waitFunc, callbackfunc, errorHandler) { threadWait(waitFunc, callbackfunc, errorHandler); }
        static waitPromise(waitFunc) { return threadWaitPromise(waitFunc); }
        static exec(func, callbackfunc, errorHandler) { threadExec(func, callbackfunc, errorHandler); }
        static execPromise(func) { return threadExecPromise(func); }
        static serialize(params) { threadSerialize(params); }
        static isMobile() { return isMobile(); }
        static testErrorBlob() { testErrorBlob(); }
        static testTimeout() { testTimeout(); }
        static function(params) { return threadFunction(params); }; // make new function variables's scope
        static delete(data) { if ((data !== undefined) && (data !== null) && EncodingClass.type.isTypedArray(data)) voidQueue.push(data); };
        static getFileNameFromStack(stack) { return getFileNameFromStack(stack); }
        static reportError(filename, message, stack) {
            if (Thread.#private_reportFunction !== null) core.call(Thread.#private_reportFunction, [filename, message, stack]);
        }
        static get reportFunction () { return Thread.#private_reportFunction; }
        static set reportFunction (func) { if ((func !== undefined) && (func !== null) && (typeof func === "function")) Thread.#private_reportFunction = func; }
        static get Promise () { return Thread.#private_Promise; }
        static get fullMode () { return audioStatus == 1; }
        static set fullMode (value) { if (value === true) threadStartFullMode(); if (value === false) threadStopFullMode(); }
        static get debugMode () { return debugMode; }
        static set debugMode (value) { if ((value === true) || (value === false)) debugMode = value; }
    }
    var core = {
        Promise: Promise,
        rawSetTimeout: function (oldfunc) {
            return function (func, ...args) {
                return oldfunc(func, ...args);
            }
        } (self.setTimeout),
        currentExecInfo: {
            func: null
        },
        call: function (func, args) {
            if (args === undefined) args = [];
            core.Promise.resolve().then(function () { func(...args);} );
        },
        scall: function (func, args) {
            if ((func === undefined) || (func === null) || (typeof func !== "function")) throw new TypeError("func must be a funtion");
            if (args === undefined) args = [];
            if (!EncodingClass.type.isArray(args)) args = [args];
            core.call(func, args);
        },
        lastPoolId: 0,
        poolHosts: [],
        queue: [],
        activeThreadCount: 0,
        hookList: [],
        blobName: {}
    };

    class WorkerThreadOptions {
        #private_url;
        #private_callbackfunc;
        #private_handler;

        get url () { return this.#private_url; }
        get callbackfunc () { return this.#private_callbackfunc; }
        get handler () { return this.#private_handler; }

        constructor(options) {
            if ((options === undefined) || (options === null) || (typeof options !== "object")) throw new TypeError("Invalid type");
            if ((options.url === undefined) || (options.url === null) || ((typeof options.url !== "string") && !(options.url instanceof String))) throw new TypeError("Invalid url type");
            this.#private_url = options.url;
            this.#private_callbackfunc = null;
            if ((options.callbackfunc !== undefined) && (options.callbackfunc !== null)) {
                if (typeof options.callbackfunc !== "function") throw new TypeError("Invalid callbackfunc type");
                this.#private_callbackfunc = options.callbackfunc;
            }
            this.#private_handler = null;
            if ((options.handler !== undefined) && (options.handler !== null)) {
                if (typeof options.handler !== "function") throw new TypeError("Invalid handler type");
                this.#private_handler = options.handler;
            }
        }
    }
    self.WorkerThreadOptions = WorkerThreadOptions;

    class WorkerThread {
        #private_worker;
        #initOptions;
        #excluded;

        #workerCall(type, params, transferList, options, stack) {
            var e, p, priority;
            if (this.#private_worker === null) return;
            if ((options === true) || (options === false)) options = {excluded: options};
            if ((options === undefined) || !(options instanceof Object)) options = {};
            if (options.stack !== undefined) {
                e = options.stack;
            }
            else if (stack !== undefined) {
                e = stack;
            }
            else if ((core.currentExecInfo.func === this.call) || (core.currentExecInfo.func === this.acall)) {
                e = core.currentExecInfo.stack;
            }
            else {
                e = new Error();
                e = e.stack || "";
            }
            this.#excluded = (options.excluded === true);
            priority = 0;
            if (options.priority !== undefined) {
                if (typeof options.priority === "number") priority = options.priority;
            }
            if (this.#private_worker.fcall !== undefined) throw new Error("Worker is busy!");
            p = new core.Promise((resolve, reject) => {
                this.#private_worker.fcall = resolve;
            });
            p.then((retval) => {
                if (retval.success) {
                    if (this.#initOptions.callbackfunc === null) return;
                    core.execFunc(this.#initOptions.callbackfunc, [retval.content]);
                }
                else {
                    if (this.#initOptions.handler === null) return;
                    core.execFunc(this.#initOptions.handler, [retval.content]);
                }
            });
            if (this.#excluded) {
                try {
                    this.#private_worker.postMessage({
                        type: type,
                        params: params
                    }, transferList);
                }
                catch (x) {
                    e = (x.message || "") + "\r\n" + e + "\r\n" + (x.stack || "");
                    throw new Error(e);
                }
            }
            else {
                core.insertCall(this.#private_worker, {
                    type: type,
                    params: params,
                }, e, transferList, priority);
            }
        }

        call = (params, transferList, options, stack) => {
            this.#workerCall("sync", params, transferList, options, stack);
        }

        acall = (params, transferList, options, stack) => {
            this.#workerCall("async", params, transferList, options, stack);
        }

        terminate () {
            if (this.#private_worker !== null) {
                this.#private_worker.terminate();
                this.#private_worker = null;
                this.#initOptions = null;
            }
        }

        #private_workerReturn(success, content) {
            if (this.#private_worker.fcall !== undefined) {
                var f = this.#private_worker.fcall;
                delete this.#private_worker.fcall;
                f({success: success, content: content});
            }
            if (this.#excluded) {
                this.#excluded = false;
            }
            else {
                core.call(() => {
                    core.activeThreadCount--;
                    core.execCall();
                });
            }
        }

        constructor(options) {
            if (!(options instanceof WorkerThreadOptions)) throw new TypeError("Invalid input");
            this.#initOptions = options;
            if (core.blobName[options.url] !== undefined) {
                this.#private_worker = new Worker (options.url, {name: core.blobName[options.url]});
                this.#private_worker.sourceName = core.blobName[options.url];
            }
            else {
                this.#private_worker = new Worker (options.url);
            }
            this.#private_worker.onmessage = (e) => (this.#private_workerReturn(true, e.data));
            this.#private_worker.onerror = (e) => (this.#private_workerReturn(false, e));
        }
    }
    self.WorkerThread = WorkerThread;

    class NewPromise extends Promise {
        static #private_execFunc = null;
        static get execFunc () { return this.#private_execFunc; }
        static set execFunc (func) { if ((func !== undefined) && (func !== null) && (typeof func === "function")) NewPromise.#private_execFunc = func; } // you must know what you are doing!

        constructor (executor) {
            var host = {};
            host.func = function (resolve, reject) {
                var newResolve = function (...args) {
                    if (host.me !== undefined) {
                        host.me.status = "fulfilled";
                    }
                    else {
                        host.status = "fulfilled";
                    }
                    resolve(...args);
                }
                var newReject = function (...args) {
                    if (host.me !== undefined) {
                        host.me.status = "rejected";
                        host.me.traceError = (new Error("Promise rejected trace")).stack;
                    }
                    else {
                        host.status = "rejected";
                    }
                    reject(...args);
                }
                var f = (NewPromise.#private_execFunc) ?? core.execFunc;
                f(executor, [newResolve, newReject]);
            }
            super(host.func);
            host.me = this;
            delete host.func;
            if (host.status !== undefined) {
                this.status = host.status;
            }
            else {
                host.me.stacktrace = (new Error("Promise stack trace")).stack;
                host.me.status = "pending";
            }
        }

        then (onFulfilled, onRejected) {
            return super.then(...newPromiseThenFuncs(onFulfilled, onRejected));
        }
    }

    var newPromiseThenFuncs = function (onFulfilled, onRejected) {
        var r = [(...args) => {
            if (EncodingClass.type.isFunction(onFulfilled)) {
                return core.execFunc(onFulfilled, args);
            }
            if (args.length == 1) {
                return args[0];
            }
            else if (args.length == 0) {
                return undefined;
            }
            else {
                return args;
            }
        }];
        if ((onRejected === undefined) || (!EncodingClass.type.isFunction(onRejected))) {
            r.push(onRejected);
        }
        else {
            r.push((...args) => core.execFunc(onRejected, args));
        }
        return r;
    }

    self.Promise = NewPromise;
    class StandardExceptionOptions {
        constructor (values) {
            standardExceptionOptions_constructor(this, values);
        }
    }

    class StandardException {
        static #private_reportFunction = null;
        static report (code, message, details, stack) {  StandardException.#submitError(code, message, details, stack); }
        static exec(func, params, handler) { standardException_exec(func, params, handler); }
        static newThrow(code, message, details) { newThrow(code, message, details); }
        static reThrow(code, message, details, error) { throw fromError(code, message, details, error); }
        static fromError(code, message, details, error) { return fromError(code, message, details, error); }

        static get reportFunction () { return StandardException.#private_reportFunction; }
        static set reportFunction (func) { if ((func !== undefined) && (func !== null) && (typeof func === "function")) StandardException.#private_reportFunction = func; }

        static #submitError (code, message, details, stack) {
            var r, r1, r2;
            if (StandardException.#private_reportFunction !== null) {
                try {
                    StandardException.#private_reportFunction(code, message, details, stack);
                }
                catch (e) {
                    if (self.reportError !== undefined) {
                    }
                }
            }
            else if (self.reportError !== undefined) {
                r = new Error(JSON.stringify({code: code, message: message, details: details, stack: stacks}));
                core.call(self.reportError, [r]);
            }
        }
        constructor (options) {
            if (!(options instanceof StandardExceptionOptions)) throw new TypeError("Invalid use of constructor");
            standardException_constructor(this, options);
        }
    }

    self.StandardException = StandardException;

    var standardExceptionOptions_constructor = function (me, values) {
        if ((values === undefined) || (values === null)) values = {};
        if (!(typeof values === "object")) values = {};
        var data = Object.assign({}, values);
        var plist = ["code", "message", "details", "stack"];
        var i, keys;
        for (i = 0; i < plist.length; i++) {
            if (data[plist[i]] === undefined) data[plist[i]] = null;
        }
        keys = Object.keys(data);
        for (i = 0; i < keys.length; i++) {
            Object.defineProperty(me, keys[i], {
                get: function (index) {
                    return function () {
                        return data[keys[index]];
                    }
                } (i),
                set: function (index) {
                    return function (value) {
                        data[keys[index]] = value;
                    }
                } (i)
            });
        }
    }

    var standardException_exec = function (func, params, handler) {
        var r, h, ne;
        if ((handler === undefined) || (handler === null) || (typeof handler !== "function")) handler = (e, options) => (e);
        if (params === undefined) params = [];
        if (!EncodingClass.type.isArray(params)) throw new TypeError("Invalid param");
        try {
            r = func(...params);
        }
        catch (e) {
            h = {cancel: false};
            try {
                ne = handler(e, h);
            }
            catch (e2) {

            }
            if (ne instanceof StandardException) throw ne;

        }
    }

    var getRootCause = function (error) {
        while ((error.cause !== undefined) && (error.cause !== null) && (error.cause !== error)) error = error.cause;
        return error;
    }

    var removeStackLine = function (stack, count) {
        var index = stack.length - 1;
        while ((count > 0) && (index >= 0)) {
            if (stack.charCodeAt(index) == 10) {
                if ((index > 0) && (stack.charCodeAt(index - 1) == 13)) index--;
                stack = stack.substr(0, index);
                count--;
            }
            index--;
        }
        return (count == 0) ? stack : "";
    }

    var getFileNameFromStack = function (stack) {
        var index = stack.length - 3;
        var newstack = "";
        while (index >= 0) {
            if (stack.substr(index, 3) == "at ") {
                newstack = stack.substr(index + 3);
                break;
            }
            index--;
        }
        if (newstack == "") return "";
        stack = newstack;
        index = stack.length - 1;
        var lastindex = -1;
        while (index >= 0) {
            if (stack.charCodeAt(index) == 58) lastindex = index;
            index--;
        }
        if (lastindex == -1) return "";
        stack = stack.substr(0, lastindex);
        index = stack.length - 1;
        while (index >= 0) {
            if (stack.charCodeAt(index) == 40) break;
            index--;
        }
        if (index < 0) return "";
        stack = stack.substr(index + 1);
        if (core.blobName[stack] !== undefined) stack = core.blobName[stack];
        return stack;
    }

    var newThrow = function (code, message, details) {
        var stack, options = new StandardExceptionOptions();
        options.code = code;
        options.message = message;
        options.details = details;
        options.error = new Error(message);
        stack = removeStackLine(options.error.stack, 2);
        StandardException.report(getFileNameFromStack(stack), message, stack);
        throw new StandardException(options);
    }

    var fromError = function (code, message, details, error) {
        var nl = 0;
        if ((error instanceof StandardException)) return error;
        if (!(error instanceof Error)) error = new Error(error);
        var options = new StandardExceptionOptions({
            code: code,
            message: message,
            details: details,
            stack: removeStackLine(options.error.stack, 2)
        });
        return new StandardException(options);
    }

    var standardException_constructor = function (me, options) {
        var rootProperties = [["columnNumber", 0], ["fileName", ""], ["lineNumber", 0], ["stack", ""], ["name", ""]];
        var i;
        Object.defineProperty(me, "code", {
            get: function () {
                return options.code;
            }
        });
        Object.defineProperty(me, "message", {
            get: function () {
                return options.message;
            }
        });
        Object.defineProperty(me, "details", {
            get: function () {
                return options.details;
            }
        });
        for (i = 0; i < rootProperties.length; i++) {
            Object.defineProperty(me, rootProperties[i][0], {
                get: function (index) {
                    return function () {
                        var r = getRootCause(options.error);
                        if (r[rootProperties[index][0]] !== undefined) return r[rootProperties[index][0]];
                        return rootProperties[index][1];
                    }
                } (i)
            });
        }
        Object.defineProperty(me, "error", {
            get: function () {
                return getRootCause(options.error);
            }
        });
        me.toString = function () {
            var r = getRootCause(options.error);
            return "Code: " + options.code + "\r\nMessage: " + options.message + "\r\nDetails: " + options.details + "\r\n" + r.toString();
        }
        me.valueOf = getRootCause(options.error).valueOf;
        Object.freeze(me);
    }

    var debugMode = (localStorage.getItem('debugMode') === "true");

    window.addEventListener('storage', (event) => {
        if (event.key === 'debugMode') {
            debugMode = (event.newValue === "true");
        }
    });

    var isMobile = function () {
        var f = () => /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        if (window.androidHost !== undefined) return true;
        return f();
    }

    var threadFunction = function (params) {
        var r, fp = [], cp = [], keys;
        var code, scope, blocked;
        var i;
        if (params === undefined) return null;
        if (EncodingClass.type.isString(params) || EncodingClass.type.isFunction(params)) params = { func: params };
        scope = params.scope;
        blocked = params.blocked;
        if (params.func === undefined) return null;
        if (EncodingClass.type.isString(params.func)) {
            code = params.func;
        }
        else if (EncodingClass.type.isFunction(params.func)) {
            code = params.func.toString();
        }
        else {
            return null;
        }
        if (scope !== undefined) {
            if (EncodingClass.type.isObject(scope)) {
                keys = Object.keys(scope);
                for (i = 0; i < keys.length; i++) {
                    fp.push(keys[i]);
                    cp.push(scope[keys[i]]);
                }
            }
        }
        if (blocked !== undefined) {
            if (EncodingClass.type.isArray(blocked)) {
                for (i = 0; i < blocked.length; i++) {
                    fp.push(blocked[i]);
                    cp.push(undefined);
                }
            }
        }
        fp.push("return " + code);
        r = new Function(...fp);
        r = r(...cp);
        return r;
    }

    var threadGenerateBlob = function (params) {
        var xurl = window.URL || window.webkitURL;
        var st = [], i, keys, blob, mode = 0;
        if (!self.Worker) return null;
        if (typeof(Worker) === "undefined") return null;
        if ((params.func === undefined) &&  (params.afunc === undefined)) throw new TypeError("func/afunc is required");
        if (params.func !== undefined) {
            if (typeof params.func !== "function") throw new TypeError("func must be a function");
            mode++;
        }
        if (params.afunc !== undefined) {
            if (typeof params.afunc !== "function") throw new TypeError("afunc must be a function");
            mode += 2;
        }
        if (params.extcode !== undefined) st.push(params.extcode + "\n");
        if (params.modules !== undefined) {
            keys = Object.keys(params.modules);
            for (i = 0; i < keys.length; i++) {
                st.push("\r\nvar " + keys[i] + " = " + EncodingClass.string.exportVariable(params.modules[keys[i]]) + ";\r\n");
            }
        }
        st.push("var main = {}, transferList = null;\r\n");
        switch (mode) {
            case 1:
                st.push("var ThreadFunction = " + params.func.toString() + ";\r\n");
                st.push("onmessage = function(e) { transferList = []; var r = ThreadFunction(e.data.params);\r\n");
                st.push("if (transferList instanceof Array) {postMessage(r, transferList); transferList = null;} else postMessage(r);\r\n};\r\n");
                break;
            case 2:
                st.push("var callbackfunc = function (retval, transferList) {\r\n");
                st.push("if (transferList !== undefined) {postMessage(retval, transferList); return}\r\n");
                st.push("if (self.transferList.length > 0) {postMessage(retval, self.transferList); self.transferList = null; return}\r\n");
                st.push("postMessage(retval);\r\n};\r\n");
                st.push("var AThreadFunction = " + params.afunc.toString() + ";\r\n");
                st.push("onmessage = function(e) { transferList = []; AThreadFunction(e.data.params, callbackfunc); };\r\n");
                break;
            case 3:
                st.push("var ThreadFunction = " + params.func.toString() + ";\r\n");
                st.push("var callbackfunc = function (retval, transferList) {\r\n");
                st.push("if (transferList !== undefined) {postMessage(retval, transferList); return}\r\n");
                st.push("if (self.transferList.length > 0) {postMessage(retval, self.transferList); self.transferList = null; return}\r\n");
                st.push("postMessage(retval);\r\n};\r\n");
                st.push("var AThreadFunction = " + params.afunc.toString() + ";\r\n");
                st.push("onmessage = function(e) {var r; transferList = []; if (e.data.type == 'sync') ");
                st.push("{r = ThreadFunction(e.data.params);\r\n");
                st.push("if (transferList instanceof Array) {postMessage(r, transferList); transferList = null;} else postMessage(r);} else {AThreadFunction(e.data.params, callbackfunc);} };\r\n");
                break;
        }
        if ((params.sourceName !== undefined) && ((typeof params.sourceName === "string") || (params.sourceName instanceof String))) {
            st.push("//# sourceURL=" + params.sourceName);
            st = EncodingClass.string.merge(st);
            blob = new Blob([ st ]);
            blob.name = params.sourceName;
            blob = xurl.createObjectURL(blob, { type: "text/javascript" });
            core.blobName[blob] = params.sourceName;
        }
        else {
            st = EncodingClass.string.merge(st);
            blob = new Blob([ st ]);
            blob = xurl.createObjectURL(blob, { type: "text/javascript" });
        }
        return blob;
    };

    core.pushQueue = function (queue, data, cmpFunc) {
        var hindex, index = queue.length;
        queue.push(null);
        while (index > 0) {
            hindex = ((index + 1) >> 1) - 1;
            if (cmpFunc(queue[hindex], data) <= 0) break;
            queue[index] = queue[hindex];
            index = hindex;
        }
        queue[index] = data;
    }

    core.popQueue = function (queue, cmpFunc) {
        var r, index, index1, index2, t;
        if (queue.length == 1) return queue.pop();
        r = queue[0];
        t = queue.pop();
        index = 0;
        while (true) {
            index2 = (index << 1) + 2;
            index1 = index2 - 1;
            if (index1 >= queue.length) break;
            if (index2 < queue.length) {
                if (cmpFunc(queue[index2], queue[index1]) < 0) index1 = index2;
            }
            if (cmpFunc(t, queue[index1]) <= 0) break;
            queue[index] = queue[index1];
            index = index1;
        }
        queue[index] = t;
        return r;
    }

    core.workerPriorityCmp = function (a, b) {
        if (a.priority > b.priority) return -1;
        if (a.priority < b.priority) return 1;
        if (a.timestamp < b.timestamp) return -1;
        if (a.timestamp > b.timestamp) return 1;
        if (a.timestamp2 < b.timestamp2) return -1;
        if (a.timestamp2 > b.timestamp2) return 1;
        return 0;
    }

    core.execCall = function () {
        var c;
        while ((core.queue.length > 0) && (core.activeThreadCount < navigator.hardwareConcurrency)) {
            c = core.popQueue(core.queue, core.workerPriorityCmp);
            core.call((c) => {
                var x;
                if (debugMode) {
                    if (c.transferList !== undefined) {
                        c.instance.postMessage(c.params, c.transferList);
                    }
                    else {
                        c.instance.postMessage(c.params);
                    }
                }
                else {
                    try {
                        if (c.transferList !== undefined) {
                            c.instance.postMessage(c.params, c.transferList);
                        }
                        else {
                            c.instance.postMessage(c.params);
                        }
                    }
                    catch (e) {
                        core.activeThreadCount--;
                        core.call(core.execCall);
                        if (c.stack != "") {
                            x = e.message + "\r\n=================\r\n" + c.stack + "\r\n=================\r\n";
                            x = new Error(x);
                            throw x;
                        }
                        else {
                            throw e;
                        }
                    }
                }
            }, [c]);
            core.activeThreadCount++;
        }
    };

    core.lastts = 0;
    core.lastts2 = 0;

    core.insertCall = function (workerInstance, params, stack, transferList, priority) {
        var nParams = Object.assign({}, params);
        var i, t;
        if (priority === undefined) priority = 0;
        t = {
            instance: workerInstance,
            params: nParams,
            stack: stack,
            priority: priority,
            timestamp: Date.now()
        };
        if (core.lastts == t.timestamp) {
            t.timestamp2 = core.lastts2++;
        }
        else {
            core.lastts = t.timestamp;
            t.timestamp2 = core.lastts2 = 0;
        }
        if (transferList !== undefined) t.transferList = transferList.slice();
        core.pushQueue(core.queue, t, core.workerPriorityCmp);
        core.execCall();
    };

    var threadCreateFromBlob = function (params) {
        var rv = [];
        var i, n, options;
        if (params.n !== undefined) {
            n = params.n;
        }
        else {
            n = 1;
        }
        if (n < 1) n = 1;
        options = new WorkerThreadOptions({
            url: params.blobURL,
            callbackfunc: params.callbackfunc,
            handler: params.errorFunc
        });
        for (i = 0; i < n; i++) {
            rv.push(new WorkerThread(options));
        }
        return rv;
    };

    core.redistributePoolQuota = function () {
        var maxThread = navigator.hardwareConcurrency;
        var i, tl, v, n = maxThread * 2;
        for (i = tl = 0; i < core.poolHosts.length; i++) {
            tl += core.poolHosts[i].queue.length;
        }
        if (tl == 0) {
            for (i = 0; i < core.poolHosts.length; i++) core.poolHosts[i].quota = 1;
            return;
        }
        for (i = 0; i < core.poolHosts.length; i++) {
            v = Math.ceil(n * core.poolHosts[i].queue.length / tl);
            if (v < 1) v = 1;
            if (v > maxThread) v = maxThread;
            core.poolHosts[i].quota = v;
        }
    }

    class WorkerPoolOptions {
        #private_url;
        #private_maxThread;
        get url () { return this.#private_url; }
        get maxThread () { return this.#private_maxThread; }
        constructor(options) {
            var options2 = {
                func: options.func,
                afunc: options.afunc,
                modules: {},
                extcode: "",
                sourceName: options.sourceName
            };
            if ((options.extcode !== undefined) && (options.extcode !== null)) {
                if ((typeof options.extcode === "string") || (options.extcode instanceof String)) {
                    options2.extcode = options.extcode;
                }
                else {
                    throw new TypeError("extcode must be a string");
                }
            }
            if ((options.modules !== undefined) && (options.modules !== null)) {
                if ((typeof options.modules === "object") ||
                ((self.Array !== undefined) &&
                    ((options.modules instanceof Array) ||
                    ((Array.isArray !== undefined) && Array.isArray(options.modules)) ||
                    ((options.modules.constructor !== undefined) && (options.modules.constructor === Array)))) ||
                (self.Object !== undefined) && (Object.prototype !== undefined) && (Object.prototype.toString !== undefined) && (Object.prototype.toString.call !== undefined) && (Object.prototype.toString.call(options.modules) == "[object Array]")) {
                    options2.modules = options.modules;
                }
            }
            this.#private_url = threadGenerateBlob(options2);
            this.#private_maxThread = navigator.hardwareConcurrency;
            if ((options.maxThread !== undefined) && (options.maxThread !== null)) {
                if ((typeof options.maxThread === "string") || (options.maxThread instanceof String)) this.#private_maxThread = parseInt(options.maxThread);
                if (typeof options.maxThread === "number") this.#private_maxThread = options.maxThread;
                this.#private_maxThread = ~~this.#private_maxThread;
                if (this.#private_maxThread < 1) this.#private_maxThread = 1;
            }
        }
    }

    class WorkerPool {
        #private_initOptions;
        #private_poolid;
        #private_host;
        #private_terminateRequest = false;

        get threadCount () { return this.#private_host.threadCount; }
        get maxThread () { return this.#private_host.maxThread; }
        set maxThread (value) {
            if ((value !== undefined) && (value !== null) && (typeof value === "number")) {
                value = ~~value;
                if (value > navigator.hardwareConcurrency) value = navigator.hardwareConcurrency;
                if (value < 1) value = 1;
                this.#private_host.maxThread = value;
            }
        }

        #private_call(params) {
            var stack = "";
            var f, t;
            if (core.currentExecInfo !== undefined) {
                if (core.currentExecInfo.func === this.promiseCall) {
                    stack = core.currentExecInfo.stack;
                }
            }
            if (stack == "") {
                stack = new Error();
                stack = stack.stack || "";
            }
            t = {
                type: "sync",
                params: params.params,
                excluded: params.excluded,
                timestamp: Date.now(),
                transferList: params.transferList,
                globalpriority: params.globalpriority,
                priority: params.priority,
                stack: stack
            };
            if (t.timestamp == core.lastts) {
                t.timestamp2 = core.lastts2++;
            }
            else {
                core.lastts = t.timestamp;
                t.timestamp2 = core.lastts2 = 0;
            }
            return new core.Promise((resolve, reject) => {
                t.callbackfunc = resolve;
                t.handler = reject;
                core.pushQueue(this.#private_host.queue, t, core.workerPriorityCmp);
                core.redistributePoolQuota();
            });
        }

        async #scheduler() {
            var instance, etime, t, lastremove = 0, loopcount = 0;
            while (true) {
                while ((this.#private_host.queue.length > 0) && (this.#private_host.threadCount < this.#private_initOptions.maxThread) && (this.#private_host.threadCount < this.#private_host.quota)) {
                    if (this.#private_host.pool.length == 0) {
                        instance = {};
                        instance.worker = new WorkerThread(new WorkerThreadOptions({
                            url: this.#private_initOptions.url,
                            callbackfunc: function (me) {
                                return function (retval) {
                                    me.callbackfunc(true, retval);
                                }
                            } (instance),
                            handler: function (me) {
                                return function (retval) {
                                    me.callbackfunc(false, retval);
                                }
                            } (instance)
                        }));
                        instance.exec = function (me, host) {
                            return function () {
                                var task = core.popQueue(host.queue, core.workerPriorityCmp);
                                var p = new core.Promise(function(resolve, reject) {
                                    me.pcall = resolve;
                                    me.ecall = reject;
                                });
                                p.then(
                                    function (callbackfunc) {
                                        return function (value) {
                                            callbackfunc(value);
                                        }
                                    } (task.callbackfunc),
                                    function (callbackfunc) {
                                        return function (value) {
                                            callbackfunc(value);
                                        }
                                    } (task.handler)
                                );
                                //me.stack = task.stack;
                                if (task.type == "sync") {
                                    me.worker.call(task.params, task.transferList, {
                                        excluded: task.excluded,
                                        priority: task.globalpriority,
                                        stack: me.stack
                                    });
                                }
                                else {
                                    me.worker.acall(task.params, task.transferList, {
                                        excluded: task.excluded,
                                        priority: task.globalpriority,
                                        stack: me.stack
                                    });
                                }
                                core.redistributePoolQuota();
                            }
                        } (instance, this.#private_host);
                    }
                    else {
                        instance = this.#private_host.pool.shift().instance;
                    }
                    instance.callbackfunc = function (me, host) {
                        return function (success, retval) {
                            core.call(success ? me.pcall : me.ecall, [retval]);
                            if ((host.queue.length > 0) && (host.threadCount <= host.quota)) {
                                me.exec();
                            }
                            else {
                                host.pool.push({
                                    instance: me,
                                    time: Date.now()
                                });
                                host.threadCount--;
                            }
                        }
                    } (instance, this.#private_host);
                    instance.exec();
                    this.#private_host.threadCount++;
                }
                if ((this.#private_host.pool.length > 0) && (Date.now() - lastremove > 500)) {
                    this.#private_host.pool.shift().instance.worker.terminate();
                    lastremove = Date.now();
                }
                if ((this.#private_host.queue.length == 0) && (this.#private_host.threadCount == 0) && (this.#private_terminateRequest === true) && (debugMode === false)) {
                    var xurl = window.URL || window.webkitURL;
                    var keys, i;
                    while (this.#private_host.pool.length > 0) {
                        this.#private_host.pool.shift().instance.worker.terminate();
                    }
                    for (i = 0; i < core.poolHosts.length; i++) {
                        if (core.poolHosts[i].poolid == this.#private_poolid) {
                            if (i == core.poolHosts.length - 1) {
                                core.poolHosts.pop();
                                break;
                            }
                            core.poolHosts[i] = core.poolHosts.pop();
                            break;
                        }
                    }
                    core.redistributePoolQuota();
                    keys = Object.keys(this.#private_host);
                    for (i = 0; i < keys.length; i++) {
                        delete this.#private_host[keys[i]];
                    }
                    this.#private_host = null;
                    return;
                }
                if (loopcount++ > 16384) {
                    core.clockCallback.push(() => {this.#scheduler();});
                    return;
                }
            }
        }

        call = (params) => {
            var callbackfunc = params.callbackfunc;
            var p = this.promiseCall(params);
            if ((callbackfunc !== undefined) && (callbackfunc !== null) && (typeof callbackfunc === "function")) p.then((value) => { core.execFunc(callbackfunc, [value]); });
            return p;
        }

        promiseCall = (params) => this.#private_call({
            params: params.params,
            excluded: params.excluded,
            transferList: params.transferList,
            globalpriority: params.globalpriority,
            priority: params.priority
        })

        #private_aCall (params) {
            var stack = "";
            var f, t;
            if (core.currentExecInfo !== undefined) {
                if (core.currentExecInfo.func === this.acallPromise) {
                    stack = core.currentExecInfo.stack;
                }
            }
            if (stack == "") {
                stack = new Error();
                stack = stack.stack || "";
            }
            t = {
                type: "async",
                params: params.params,
                excluded: params.excluded,
                timestamp: Date.now(),
                transferList: params.transferList,
                priority: params.priority,
                globalpriority: params.globalpriority,
                stack: stack
            };
            if (t.timestamp == core.lastts) {
                t.timestamp2 = core.lastts2++;
            }
            else {
                core.lastts = t.timestamp;
                t.timestamp2 = core.lastts2 = 0;
            }
            return new core.Promise((resolve, reject) => {
                t.callbackfunc = resolve;
                t.handler = reject;
                core.pushQueue(this.#private_host.queue, t, core.workerPriorityCmp);
                core.redistributePoolQuota();
            });
        };
        acall = (params) => {
            var callbackfunc = params.callbackfunc;
            var p = this.promiseACall(params);
            if ((callbackfunc !== undefined) && (callbackfunc !== null) && (typeof callbackfunc === "function")) p.then((value) => { core.execFunc(callbackfunc, [value]); });
            return p;
        }
        promiseACall = (params) => this.#private_aCall({
            params: params.params,
            excluded: params.excluded,
            transferList: params.transferList,
            globalpriority: params.globalpriority,
            priority: params.priority
        });

        close() {
            this.#private_terminateRequest = true;
        }

        constructor(options) {
            if (!(options instanceof WorkerPoolOptions)) throw new TypeError("A WorkerPoolOptions is required");
            this.#private_initOptions = options;
            this.#private_host = {
                maxThread: options.maxThread,
                poolid: this.#private_poolid = core.lastPoolId++,
                quota: 1,
                queue: [],
                pool: [],
                threadCount: 0
            };
            this.#private_terminateRequest = false;
            core.poolHosts.push(this.#private_host);
            this.#scheduler();
        }
    }

    self.WorkerPoolOptions = WorkerPoolOptions;
    self.WorkerPool = WorkerPool;

    var threadCreate = ((params) => (new WorkerThread(new WorkerThreadOptions({
        url: threadGenerateBlob(params),
        callbackfunc: params.callbackfunc,
        handler: params.errorFunc
    }))));

    var threadClose = function (workerThread) {
        if (!(workerThread instanceof WorkerThread)) throw new TypeError("A WorkerThread is required");
        workerThread.terminate();
    };

    var threadHookError = function (f) {
        var i;
        if (!EncodingClass.type.isFunction(f)) return false;
        for (i = 0; i < core.hookList.length; i++) {
            if (core.hookList[i] === f) return false;
        }
        core.hookList.push(f);
        return true;
    }

    var threadReportError = function (message) {
        var index = 0;
        var callstack, isCallstackPopulated = false;
        var r;
        if (core.hookList.length == 0) return;
        try {
            callstack.error = "this is error";
        }
        catch (e) {
            callstack = [];
            if (e.stack) { //Firefox
                var lines = e.stack.split('\n');
                for (var i = 0, len = lines.length; i < len; i++) {
                    if (lines[i].match(/^\s*[A-Za-z0-9\-_\$]+\(/)) {
                        callstack.push(lines[i]);
                    }
                }
                //Remove call to printStackTrace()
                callstack.shift();
                isCallstackPopulated = true;
            }
            else if (window.opera && e.message) { //Opera
                var lines = e.message.split('\n');
                for (var i = 0, len = lines.length; i < len; i++) {
                    if (lines[i].match(/^\s*[A-Za-z0-9\-_\$]+\(/)) {
                        var entry = lines[i];
                        //Append next line also since it has the file info
                        if (lines[i+1]) {
                            entry += " at " + lines[i+1];
                            i++;
                        }
                        callstack.push(entry);
                    }
                }
                //Remove call to printStackTrace()
                callstack.shift();
                isCallstackPopulated = true;
            }
        }
        if (!isCallstackPopulated) { //IE and Safari
            var currentFunction = arguments.callee.caller;
            callstack = [];
            while (currentFunction) {
                var fn = currentFunction.toString();
                var fname = fn.substring(fn.indexOf("function") + 8, fn.indexOf('')) || 'anonymous';
                callstack.push(fname);
                currentFunction = currentFunction.caller;
            }
        }
        if ((message === undefined) || (message === null)) message = "";
        r = {
            message: message,
            callstack: callstack
        };
        if (core.hookList.length > 1) {
            threadExec(
                function () {
                    if (index >= core.hookList.length) return true;
                    try {
                        core.hookList[index++](EncodingClass.string.duplicateObject(r));
                    }
                    catch (e) {
                    }
                    return false;
                }
            );
        }
        else {
            try {
                core.hookList[0](r);
            }
            catch (e) {
            }
        }
        throw new Error(r.message);
    };

    var errorHandlerList = [];

    var threadAddErrorHandler = function (handler) {
        var i;
        if (!EncodingClass.type.isFunction(handler)) return false;
        for (i = 0; i < errorHandlerList.length; i++) {
            if (handler === errorHandlerList[i]) return false;
        }
        errorHandlerList.push(handler);
        return true;
    }

    var oldbrowser = false;
    var filemapped = {};

    var threadSetFileMap = function (source, destination) {
        filemapped [source] = destination;
    }

    var errorCollector = function (event) {
        var i, k, t, nevent;
        var error, perror = "", filename, fname, flist;
        var sindex, sx, sr, sc;
        var oldbrowser = false;
        if (event.error instanceof StandardException) return;
        nevent = EncodingClass.string.duplicateObject(event);
        if (event.promise !== undefined) {
            if (event.promise.stacktrace !== undefined) perror = event.promise.stacktrace + "\n==========================================\n";
            if (event.promise.traceError !== undefined) perror += event.promise.traceError + "\n==========================================\n";
        }
        if (filemapped[event.filename]) {
            filename = filemapped[event.filename];
        }
        else {
            filename = event.filename;
        }
        nevent.filename = filename;
        error = event.error || event.reason;
        if (event.promise === undefined) {
            if ((error === undefined) || (error.stack === undefined)) {
                oldbrowser = true;
            }
            else if (error.stack !== undefined) {
                t = error.message + "\n" + error.stack;
            }
            else {
                t = "";
            }
        }
        else {
            if ((error !== undefined) && (error.stack !== undefined)) {
                t = error.message + "\n" + error.stack;
            }
            else {
                t = "";
            }
            t += "\n==========================================\n" + perror;
        }
        if (!oldbrowser) {
            nevent = {
                isTrusted: true,
                error: error,
                message: t,
                filename: filename,
                lineno: event.lineno,
                colno: event.colno,
                timeStamp: event.timeStamp,
                type: event.type,
                target: event.target,
                srcElement: event.srcElement,
                currentTarget: event.currentTarget,
                defaultPrevented: false
            }
            if (nevent.message === undefined) nevent.message = "";
            flist = Object.keys(filemapped);
            for (i = 0; i < flist.length; i++) {
                fname = flist[i];
                while (true) {
                    k = nevent.message.indexOf(fname);
                    if (k < 0) break;
                    nevent.message = nevent.message.substr(0, k) + filemapped[fname] + nevent.message.substr(k + fname.length);
                }
            }
            if (nevent.filename === undefined) nevent.filename = "";
            if (nevent.lineno === undefined) nevent.lineno = 0;
            if (nevent.colno === undefined) nevent.colno = 0;
            if (error === undefined) {
                if (event.promise !== undefined) {
                    if (event.promise.stacktrace !== undefined) {
                        error = event.promise.stacktrace;
                    }
                    else if (event.promise.traceError !== undefined) {
                        error = event.promise.traceError;
                    }
                }
                if (error === undefined) error = { stack: t };
            }
            if ((nevent.filename == "") && (nevent.lineno == 0) && (nevent.colno == 0) && (error.stack !== undefined)) {
                sindex = error.stack.indexOf(" at ");
                if (sindex >= 0) {
                    sx = error.stack.substr(sindex + 4);
                    sindex = sx.indexOf("\n");
                    if (sindex >= 0) {
                        sx = sx.substr(0, sindex);
                        sindex = sx.lastIndexOf(":");
                        if (sindex >= 0) {
                            sc = parseInt(sx.substr(sindex + 1));
                            sx = sx.substr(0, sindex);
                            sindex = sx.lastIndexOf(":");
                            if (sindex >= 0) {
                                sr = parseInt(sx.substr(sindex + 1));
                                nevent.filename = sx.substr(0, sindex);
                                nevent.lineno = sr;
                                nevent.colno = sc;
                            }
                        }
                    }
                }
            }
        }
        for (i = 0; i < errorHandlerList.length; i++) {
            try {
                errorHandlerList[i](nevent);
            }
            catch (e) {
            }
        }
        if (nevent.defaultPrevented === true) event.defaultPrevented = true;
    }

    var threadSendError = function (filename, message, stack) {
        try {
            errorCollector({
                isTrusted: true,
                error: {
                    message: message,
                    stack: stack
                },
                message: message + "\n" + stack,
                filename: filename,
                lineno: 0,
                colno: 0,
                timeStamp: Date.now(),
                type: "Error",
                target: window,
                srcElement: document.body,
                currentTarget: window
            });
        }
        catch (e) {
        }
    }

    window.addEventListener("error", errorCollector);
    window.addEventListener("unhandledrejection", errorCollector);

    core.execFunc = function (func, params) {
        var r, ne;
        var t = Date.now();
        var i;
        if ((errorHandlerList.length > 0) && (oldbrowser) && (!debugMode)) {
            try {
                r = func(...params);
                t = Date.now() - t;
            }
            catch (e) {
                t = Date.now() - t;
                if (self.reportError !== undefined) reportError(e);
                ne = new Error(e);
                ne.error = e;
                if (e.stack !== undefined) {
                    ne.message = e.message + "\r\n" + e.stack;
                }
                errorCollector(ne);
            }
        }
        else {
            r = func(...params);
            t = Date.now() - t;
        }
        if (t > 150) {
            if (func.name !== undefined) {
                console.log("slow function call (" + t + "), ", func.name, {func: func});
            }
            else {
                console.log("slow function call (" + t + "), ", {func: func});
            }
        }
        return r;
    }

    var threadQueue = [];

    var timecmp = function (a, b) {
        if (a.time < b.time) return -1;
        if (a.time > b.time) return 1;
        if (a.index < b.index) return -1;
        if (a.index > b.index) return 1;
        return 0;
    }

    var pushThreadQueue = function (pr, data) {
        if (threadQueue[pr] === undefined) threadQueue[pr] = [];
        core.pushQueue(threadQueue[pr], data, timecmp);
    }

    var popThreadQueue = function (pr) {
        return core.popQueue(threadQueue[pr], timecmp);
    }

    var removeThreadQueue = function (pr, index) {
        var hindex, index1, index2, t, mode;
        if (index >= threadQueue[pr].length) return;
        if (index == threadQueue[pr].length - 1) {
            threadQueue[pr].pop();
            return;
        }
        threadQueue[pr][index] = threadQueue[pr].pop();
        if (index == 0) {
            mode = 1;
        }
        else {
            hindex = ((index + 1) >> 1) - 1;
            if (timecmp(threadQueue[pr][hindex], threadQueue[pr][index]) <= 0) {
                mode = 1;
            }
            else {
                mode = 0;
            }
        }
        if (mode == 0) {
            while (index > 0) {
                hindex = ((index + 1) >> 1) - 1;
                if (timecmp(threadQueue[pr][hindex], threadQueue[pr][index]) <= 0) break;
                t = threadQueue[pr][index];
                threadQueue[pr][index] = threadQueue[pr][hindex];
                threadQueue[pr][hindex] = t;
                index = hindex;
            }
        }
        else {
            while (true) {
                index2 = (index << 1) + 2;
                index1 = index2 - 1;
                if (index1 >= threadQueue[pr].length) break;
                if (index2 < threadQueue[pr].length) {
                    if (timecmp(threadQueue[pr][index2], threadQueue[pr][index1]) < 0) index1 = index2;
                }
                if (timecmp(threadQueue[pr][index], threadQueue[pr][index1]) <= 0) break;
                t = threadQueue[pr][index];
                threadQueue[pr][index] = threadQueue[pr][index1];
                threadQueue[pr][index1] = t;
                index = index1;
            }
        }
    }

    var lastnow = 0, lastnowindex = 0, lasttimeoutid = 0;

    var threadCallExec = function (host) {
        core.currentExecInfo = {
            func: host.func,
            stack: host.stack
        };
        if ((host.handler !== undefined) || (!debugMode)) {
            try {
                core.execFunc(host.func, host.args);
            }
            catch (e) {
                if (host.handler !== undefined) core.execFunc(host.handler, [{
                    type: "run-time",
                    message: "run-time error",
                    content: e
                }]);
            }
            delete host.handler;
        }
        else {
            core.currentExecInfo = {
                func: host.func,
                stack: host.stack
            };
            core.execFunc(host.func, host.args);
        }
        delete host.func;
        delete host.args;
    }

    var threadQueueExec = async function () {
        var i, pr, pList, vqueue, now = Date.now();
        pList = Object.keys(threadQueue).map((x) => parseInt(x));
        pList.sort((a, b) => (b - a));
        vqueue = [];
        for (i = 0; i < pList.length; i++) {
            pr = pList[i];
            if (threadQueue[pr] === undefined) continue;
            while (threadQueue[pr].length > 0) {
                if (threadQueue[pr][0].time <= now) {
                    vqueue.push(popThreadQueue(pr));
                }
                else {
                    break;
                }
            }
        }
        if (debugMode) {
            for (i = 0; i < vqueue.length; i++) {
                core.call(threadCallExec, [vqueue[i]]);
            }
            pr = new core.Promise((resolve, reject) => {
                core.call(resolve);
            });
            await pr;
        }
        else {
            now = Date.now();
            for (i = 0; i < vqueue.length; i++) {
                threadCallExec(vqueue[i]);
                if (Date.now() - now > 50) {
                    await new core.Promise(function (resolve, reject) {
                        core.clockCallback.push(resolve);
                    });
                    now = Date.now();
                }
            }
        }
        core.clockCallback.push(threadQueueExec);
    };
    core.call(threadQueueExec);

    core.clockCallback = [];
    var voidQueue = [];

    var addClockCallback = function (func) {
        var f = function () {
            try {
                func();
            }
            catch (e) {
                core.call(() => { throw e; });
            }
        }
        core.clockCallback.push(f);
    }

    var execClockCallback = function () {
        var queue, queue2, now = Date.now();
        var i, k;
        if (core.clockCallback.length > 0) {
            queue = core.clockCallback;
            core.clockCallback = [];
            for (i = 0; i < queue.length; i++) {
                core.Promise.resolve(queue[i]).then(function(func) {
                    func();
                });
            }
        }
    }

    var iflcount = 0, iflhandle;

    var intervalFuncLoop = function () {
        execClockCallback();
        core.Promise.resolve().then(function() {
            core.rawSetTimeout(intervalFuncLoop, 10);
        });
    };
    core.rawSetTimeout(intervalFuncLoop, 10);
    //iflhandle = setInterval(intervalFuncLoop, 10);

    var clockWorker = new WorkerThread(new WorkerThreadOptions({
        url: Thread.generateBlob({
            sourceName: "/worker/clock.js",
            afunc: function (params, callbackfunc) {
                setTimeout(function () { callbackfunc(null); }, 10);
            }
        }),
        callbackfunc: function () {
            execClockCallback();
            core.call(() => {
                var i, queue = voidQueue, transferList = [];
                if (voidQueue.length > 0) {
                    voidQueue = [];
                    for (i = 0; i < queue.length; i++) {
                        transferList.push(queue[i].buffer);
                    }
                }
                clockWorker.acall(queue, transferList, {excluded: true});
            });
        }
    }));
    clockWorker.acall(null, [], {excluded: true});

    var silentAudioContext = null;
    var silentOscillator = null;
    var audioStatus = 0;
    var audioRequest = -1;

    var startSilentAudio = function () {
        try {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            silentAudioContext = new AudioContextClass();
            silentOscillator = silentAudioContext.createOscillator();
            const gainNode = silentAudioContext.createGain();
            gainNode.gain.value = 0;
            silentOscillator.connect(gainNode);
            gainNode.connect(silentAudioContext.destination);
            silentOscillator.start();
            if (silentAudioContext.state === 'suspended') {
                silentAudioContext.resume();
            }
            audioStatus = 1;
        }
        catch (error) {
            console.log("start Audio");
            reportError(error);
        }
    }

    var stopSilentAudio = function () {
        if (silentOscillator) {
            try {
                silentOscillator.stop();
            } catch (e) {
                console.log("stop Audio (1)");
                reportError(e);
            }
            silentOscillator = null;
        }
        if (silentAudioContext) {
            silentAudioContext.close().then(() => {
                silentAudioContext = null;
                audioStatus = 0;
                if (audioRequest == 0) audioRequest = -1;
            }).catch((error) => {
                console.log("stop Audio (2)");
                reportError(error);
            });
        }
    }

    var threadStartFullMode = function () {
        if (audioStatus == 0) audioRequest = 1;
    }

    var threadStopFullMode = function () {
        if ((audioStatus == 1) && (audioRequest != 0)) {
            audioRequest = 0;
            stopSilentAudio();
        }
    }

    var audioTrigger = function (event) {
        if ((audioRequest == 1) && (audioStatus == 0)) {
            startSilentAudio();
            audioRequest = -1;
        }
    }
    window.addEventListener("click", audioTrigger);
    window.addEventListener("pointerdown", audioTrigger);
    window.addEventListener("mousedown", audioTrigger);
    window.addEventListener("touchstart", audioTrigger);

    window.setTimeout = function (func, time, ...args) {
        return threadSetTimeout({
            func: func,
            args: args,
            time: time
        });
    }

    window.clearTimeout = function (oldfunc) {
        return function (timeoutID) {
            var i, j, pr, pList;
            pList = Object.keys(threadQueue);
            for (i = 0; i < pList.length; i++) {
                pr = parseInt(pList[i]);
                for (j = 0; j < threadQueue[pr].length; j++) {
                    if (threadQueue[pr][j].id === timeoutID) {
                        removeThreadQueue(pr, j);
                        return;
                    }
                }
            }
            oldfunc(timeoutID);
        }
    } (window.clearTimeout);

    core.setTimeout = function (params) {
        var time, args, handler, priority, func, f, r;
        var now = Date.now();
        if (now != lastnow) {
            lastnow = now;
            lastnowindex = 0;
        }
        time = params.time;
        args = params.args;
        handler = params.handler;
        priority = params.priority;
        func = params.func;
        if (EncodingClass.type.isString(func)) func = new Function(func);
        if (time === undefined) time = 0;
        if (!EncodingClass.type.isNumber(time)) time = 0;
        if (args === undefined) args = [];
        if (priority === undefined) priority = 0;
        if (!EncodingClass.type.isNumber(priority)) priority = 0;
        if (++lasttimeoutid >= 100000000000000) lasttimeoutid = 1;
        r = lasttimeoutid;
        if (params.stack === undefined) {
            params.stack = new Error();
            params.stack = params.stack.stack || "";
        }
        pushThreadQueue(priority, {
            id: r,
            func: func,
            args: args,
            handler: handler,
            stack: params.stack,
            time: now + time,
            index: lastnowindex++
        });
        return r;
    }

    var threadSetTimeout = function (params) {
        if ((params.func === undefined) || (params.func === null) || ((!EncodingClass.type.isFunction(params.func)) && (!EncodingClass.type.isString(params.func))) ) {
            if (params.handler === undefined) {
                throw new TypeError("Invalid function");
            }
            else {
                core.execFunc(params.handler, [{
                    type: "invalid",
                    message: "Invalid function",
                    content: {
                        func: params.func
                    }
                }]);
            }
            return 0;
        }
        params = Object.assign({}, params);
        if (params.stack === undefined) {
            params.stack = new Error();
            params.stack = params.stack.stack || "";
        }
        return core.setTimeout(params);
    };

    var threadWaitPromise = async function (waitFunc) {
        if ((waitFunc === undefined) || (waitFunc === null)) throw new Error("invalid function");
        if (!EncodingClass.type.isFunction(waitFunc)) throw new Error("invalid function");
        while (true) {
            if (core.execFunc(waitFunc, [])) return true;
            await new core.Promise(function(resolve, reject) {
                core.clockCallback.push(resolve);
            });
        }
    };

    var threadWait = function (waitFunc, callbackfunc, errorHandler) {
        threadWaitPromise(waitFunc).then(
            function () {
                if (callbackfunc === undefined) return;
                if (callbackfunc === null) return;
                if (EncodingClass.type.isFunction(callbackfunc)) core.execFunc(callbackfunc, []);
            },
            function (e) {
                if (((errorHandler !== undefined) && (errorHandler !== null))) {
                    if (EncodingClass.type.isFunction(errorHandler)) {
                        core.execFunc(errorHandler, [e]);
                        return;
                    }
                }
                console.log("waitFunc error", e);
                throw e;
            }
        );
    };

    var threadExecPromise = async function (func) {
        var now;
        if ((func === undefined) || (func === null)) throw new TypeError("invalid function");
        if (!EncodingClass.type.isFunction(func)) throw new TypeError("invalid function");
        while (true) {
            now = Date.now();
            while (Date.now() - now < 25) {
                if (core.execFunc(func, [])) return true;
            }
            await new core.Promise(function(resolve, reject) {
                core.clockCallback.push(resolve);
            });
        }
    }

    var threadExec = function (func, callbackfunc, errorHandler) {
        if ((func === undefined) || (func === null)) throw new TypeError("invalid function");
        if (!EncodingClass.type.isFunction(func)) throw new TypeError("invalid function");
        threadExecPromise(func).then(
            function () {
                if (callbackfunc === undefined) return;
                if (callbackfunc === null) return;
                if (EncodingClass.type.isFunction(callbackfunc)) core.execFunc(callbackfunc, []);
            },
            function (e) {
                if (((errorHandler !== undefined) && (errorHandler !== null))) {
                    if (EncodingClass.type.isFunction(errorHandler)) {
                        core.execFunc(errorHandler, [e]);
                        return;
                    }
                }
                console.log("execFunc error", e);
                throw e;
            }
        );
    };

    class TaskListOptions {
        #private_steps;
        #private_extra;

        step(index) { return {condition: this.#private_steps[index].condition, task: this.#private_steps[index].task}; }
        get length() { return this.#private_steps.length; }
        get extraData() { return this.#private_extra; }

        constructor(options, extraData) {
            var i, s = [];
            if ((options === undefined) || (options === null) || (!EncodingClass.type.isArray(options))) throw new TypeError("Invalid param");
            for (i = 0; i < options.length; i++) {
                if (!EncodingClass.type.isObject(options[i])) throw new TypeError("Invalid param");
                if ((options[i].condition === undefined) || (options[i].condition === undefined) || (typeof options[i].condition !== "function")) throw new TypeError("Invalid param");
                if ((options[i].task === undefined) || (options[i].task === undefined) || (typeof options[i].task !== "function")) throw new TypeError("Invalid param");
                s.push({condition: options[i].condition, task: options[i].task});
            }
            this.#private_steps = s;
            this.#private_extra = extraData;
        }
    }

    class TaskList {
        #private_initOptions;
        #private_terminateRequest;
        #private_index;
        #private_length;
        #private_status;

        get step() { return this.#private_index; }
        get length() { return this.#private_length; }
        get status() { return this.#private_status; }
        get extraData() { return this.#private_initOptions.extraData; }

        async #runner () {
            var p, lastValue = null;
            while ((this.#private_index < this.#private_length) && (!this.#private_terminateRequest)) {
                p = core.execFunc(
                    this.#private_initOptions.step(this.#private_index).condition,
                    [lastValue, this]
                );
                if (this.#private_terminateRequest) break;
                if (p === true) {
                    this.#private_status = "running";
                    lastValue = core.execFunc(
                        this.#private_initOptions.step(this.#private_index).task,
                        [lastValue, this]
                    );
                    this.#private_status = "idle";
                    this.#private_index++;
                }
                else {
                    await Thread.sleep(10);
                }
            }
            this.#private_status = (this.#private_index == this.#private_length) ? "finished" : "idle";
            this.#private_initOptions = null;
        }

        terminate () {
            if (this.#private_initOptions === null) return;
            if (this.#private_index < this.#private_length) this.#private_terminateRequest = true;
        }

        constructor(options) {
            if ((options === undefined) || (options === null) || (!(options instanceof TaskListOptions))) throw new TypeError("Invalid param");
            this.#private_initOptions = options;
            this.#private_terminateRequest = false;
            this.#private_index = 0;
            this.#private_status = "idle";
            this.#private_length = options.length;
            this.#runner();
        }
    }

    self.TaskListOptions = TaskListOptions;
    self.TaskList = TaskList;

    var testErrorBlob = function () {
        var instance = new WorkerThread(new WorkerThreadOptions({
            url: Thread.generateBlob({
                modules: {
                    test: function () {
                        if (asdf) console.log("this is error");
                    }
                },
                func: function (params) {
                    test();
                }
            }),
            callbackfunc: function () {
                console.log("error blob test finished");
            }
        }));
        instance.call(null);
    }
    return Thread;
} ());
