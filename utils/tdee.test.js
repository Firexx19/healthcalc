import { expect } from "vitest"
import { getTDEE } from "./tdee"
import { test } from "vitest"
import { describe } from "vitest"



describe('getTDEE fuggveny mukodesenek tesztelese', ()=>{

    test('Helyes bemenet eseten helyes eredmeny', () => { 
    expect(getTDEE(1500,1)).toBe(1800)

})

test('Azonos bmr eseten ugyanazt az értéket kapjuk', () => { 
    expect(getTDEE(1500,1)).toEqual(getTDEE(1500,1))

})

test('Magasabb aktivitas eseten jol fut le', () => { 
    expect(getTDEE(1500,5)).toBeGreaterThan(getTDEE(1500,1))

})



}) 

describe('Bemenet ellenorzes', ()=>{

test('Hiányos paraméter', ()=> {
    expect(()=> getTDEE(1500)).toThrow('Hiányos paraméterlista!')
})

test('Hiányos paraméter', ()=> {
    expect(()=> getTDEE('aaa',1)).toThrow('Hibás paraméter')
})

test('Hiányos paraméter', ()=> {
    expect(()=> getTDEE(1500,6)).toThrow('Hibás értékek')
})




}) 