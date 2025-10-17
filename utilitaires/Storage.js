// Stockage de données en local

import AsyncStorage from '@react-native-async-storage/async-storage'

export const saveCoupons = async (value) => {
    const key = 'coupons'
    try{
        const store = JSON.stringify(value).match(/.{1,1000000}/g);
        store.forEach((part, index) => { AsyncStorage.setItem((key + index), part); });
        AsyncStorage.setItem(key, ("" + store.length));
    }
    catch (error){console.log("Could not save store : ");}
}
export const getCoupons = async () => {
    const key = 'coupons'
    try{
        let store = "";
        let numberOfParts = await AsyncStorage.getItem(key);
        if(typeof(numberOfParts) === 'undefined' || numberOfParts === null)
        return null;
        else
        numberOfParts = parseInt(numberOfParts);
        for (let i = 0; i < numberOfParts; i++) { store += await AsyncStorage.getItem(key + i); }
        if(store === "")
        return null;
        return JSON.parse(store);
    }
    catch (error){console.log(error);return null;}
}