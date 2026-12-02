import { expect } from "vitest";
import { test } from "vitest";
import { describe } from "vitest";
import {getBMR} from "./bmr";

describe('getBmr fuggveny tesztelese', ()=>{
    test('20 éves, 170 cm, 70kg, férfi BMR nagyobb mint 20 éves, 170 cm, 60kg, férfi BMR',()=>{
        const result1=getBMR(60,170,20,'ferfi')
        const result2=getBMR(70,170,20,'ferfi')
        expect(result2).toBeGreaterThan(result1)
    })

    test('Számot térít vissza', () => {
            const result= getBMR(60,170,20,'ferfi')
            expect(result).toBeTypeOf("number")
        })

})  

describe('bemeneti adatok ellenőrzése', ()=>{

    test('érvénytelen magasság esetén hibát dob',()=>{

        expect(()=>getBMR(70,1700,20,'ferfi')).toThrow()
    })

    test('érvénytelen tessúly esetén hibát dob',()=>{

        expect(()=>getBMR(700,170,20,'ferfi')).toThrow()
    })

    test('érvénytelen kory esetén hibát dob',()=>{

        expect(()=>getBMR(70,170,200,'ferfi')).toThrow()
    })

    test('nem szám esetén hibát dob',()=>{

        expect(()=>getBMR(70,170,'20','ferfi')).toThrow()
    })

    test('nem szám esetén hibát dob',()=>{

        expect(()=>getBMR(70,'170',20,'ferfi')).toThrow()
    })

    test('nem szám esetén hibát dob',()=>{

        expect(()=>getBMR('70',170,20,'ferfi')).toThrow()
    })

    test('nullesetén hibát dob',()=>{

        expect(()=>getBMR(null,170,20,'ferfi')).toThrow()
    })

    test('blablabla hibát dob',()=>{

        expect(()=>getBMR(70,170,20,'g')).toThrow()
    })



})