const info = (...args) => {
    console.log('[INFO]', ...args);
}
const error = (...args) => {
    console.log('[ERROR]', ...args);
}

export {info, error};