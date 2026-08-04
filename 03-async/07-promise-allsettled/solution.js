class MyPromise {
  constructor(executor) {
    this.PromiseState = 'pending';
    this.PromiseResult = null;
    this.callbacks = [];
    const resolve = (value) => this._settle('fulfilled', value);
    const reject = (reason) => this._settle('rejected', reason);
    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }
  _settle(state, result) {
    if (this.PromiseState !== 'pending') return;
    this.PromiseState = state;
    this.PromiseResult = result;
    queueMicrotask(() => {
      this.callbacks.forEach(({ onF, onR }) => {
        const cb = state === 'fulfilled' ? onF : onR;
        if (typeof cb === 'function') cb(result);
      });
      this.callbacks = [];
    });
  }
  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const handle = () => {
        const state = this.PromiseState;
        const cb = state === 'fulfilled' ? onFulfilled : onRejected;
        try {
          if (typeof cb !== 'function') {
            if (state === 'fulfilled') resolve(this.PromiseResult);
            else reject(this.PromiseResult);
            return;
          }
          const result = cb(this.PromiseResult);
          if (result instanceof MyPromise) result.then(resolve, reject);
          else resolve(result);
        } catch (err) {
          reject(err);
        }
      };
      if (this.PromiseState === 'pending') {
        this.callbacks.push({ onF: handle, onR: handle });
      } else {
        queueMicrotask(handle);
      }
    });
  }
  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
}

MyPromise.allSettled = function (promises) {
  return new MyPromise((resolve) => {
    const res = [];
    let count = 0;
    const addData = (status, value, i) => {
      res[i] = { status, value };
      count++;
      if (count === promises.length) resolve(res);
    };
    promises.forEach((promise, i) => {
      if (promise instanceof MyPromise) {
        promise.then(
          (r) => addData('fulfilled', r, i),
          (err) => addData('rejected', err, i)
        );
      } else {
        addData('fulfilled', promise, i);
      }
    });
  });
};

module.exports = { MyPromise };
