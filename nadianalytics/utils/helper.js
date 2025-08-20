//helper.js
import { Platform } from 'react-native';

export const isWeb = () => {
    return Platform.OS === 'web';
};

export const isNonEmptyString = (data) => {
    return data !== null && data !== undefined && data.toString().trim().length > 0;
};

export const isValidElement = (data) => {
    return data !== null && data !== undefined;
};

export const isValidString = (data) => {
    return data !== null && data !== undefined && data !== '' && data !== 'null';
};

export const isValidNumber = (data) => {
    return data !== null && data !== undefined && data !== '' && !isNaN(data);
};

export const isValidNonZeroNumber = (data) => {
    return data !== null && data !== undefined && data !== '' && !isNaN(data) && Number(data) > 0.0;
};

export const isValidNotEmptyString = (data) => {
    return data !== null && data !== undefined && data !== '' && data !== 'null';
};
