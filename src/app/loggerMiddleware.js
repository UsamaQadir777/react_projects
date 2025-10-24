const loggerMiddleware=(store)=>(next)=>(action)=>{
console.log(`[${new Date().toLocaleTimeString()}]`,action.type);
    return next(action);
};
export default loggerMiddleware;