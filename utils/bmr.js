export function getBMR(suly, magassag, eletkor, nem) {
//try {
    if(typeof magassag!='number' || !Number(magassag) || magassag<90 || magassag>250){
        throw new Error('Érvénytelen magasság! (90cm-250cm)')
    }
    if(typeof suly!='number' || !Number(suly) || suly<0 || suly>400){
        throw new Error('Érvénytelen súly! (0kg-400kg)')
    }
    if(typeof eletkor!='number' || !Number(eletkor) || eletkor<18 || eletkor>120){
        throw new Error('Érvénytelen kor!')
    }

    if(nem!== "ferfi" && nem!== "no"){
        throw new Error('Érvénytelen string!')
    }
    else if (nem === "ferfi") {
        return Math.round((10 * suly) + (6.25 * magassag) - (5 * eletkor) + 5);
    } else if (nem === "no") {
        return Math.round((10 * suly) + (6.25 * magassag) - (5 * eletkor) - 161);
    }
//} catch (error) {
//    console.log(error.message);
//    
//}

    
}
