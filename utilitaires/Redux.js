// Gestion des variables globales


import { saveCoupons } from "./Storage";

import { configureStore, createSlice } from "@reduxjs/toolkit";
const couponSlice = createSlice({
    name :'coupons',
    initialState:[],
    reducers:{
        loadCoupons : (state,action)=>{
            state.length = 0
            action.payload.forEach(element => {
                state.splice(0,0,element)
            });
            state.sort(function compare(a,b){
                if(a.time > b.time) return -1
                if(a.time < b.time) return 1
                return 0
            })
            saveCoupons(action.payload)
        },
        addCoupon : (state,action) => {
            state.splice(0,0,action.payload)
            state.sort(function compare(a,b){
                if(a.time > b.time) return -1
                if(a.time < b.time) return 1
                return 0
            })
            saveCoupons(state)
        },
        editCoupon : (state,action)=>{
            state.splice(action.payload.index,1,action.payload.coupon)
            state.sort(function compare(a,b){
                if(a.time > b.time) return -1
                if(a.time < b.time) return 1
                return 0
            })
            saveCoupons(state)
        },
        deleteCoupon : (state,action) => {
            state.splice(action.payload,1)
            state.sort(function compare(a,b){
                if(a.time > b.time) return -1
                if(a.time < b.time) return 1
                return 0
            })
            saveCoupons(state)
        }
    }
})
export const { loadCoupons,addCoupon,editCoupon,deleteCoupon } = couponSlice.actions
export const store = configureStore({
    reducer:{
        coupons:couponSlice.reducer,
    }
})