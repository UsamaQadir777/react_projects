import {configureStore} from '@reduxjs/toolkit';
import todosReducer from '../features/todos/todosSlice';
import uiReducer from '../features/ui/uiSlice';
import loggerMiddleware from './loggerMiddleware';


export const store = configureStore({
    reducer: {
        todos: todosReducer,
        ui: uiReducer
    },
    middleware : (getDefaultMiddleware) => getDefaultMiddleware().concat(loggerMiddleware)
    });
