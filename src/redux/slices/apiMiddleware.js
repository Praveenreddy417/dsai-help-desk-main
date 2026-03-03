const apiMiddleware = (store) => (next) => (action) => {
    console.log("Dispatching:", action.type);

    if (action.type.endsWith("/rejected")) {
        console.error("API Error:", action.payload);
    }

    return next(action);
};

export default apiMiddleware;
