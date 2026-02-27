//1. Feladat
//Az osztály egy sablon, amely megmondja milyen tulajdonságai és metódusai lesznek egy adott objektumnak.

//2. Feladat
//A példányosítás az a lépés amikor létrehozzuk a sablon azaz az osztály alapján a konkrét objektumot, általában a new használatával.

//3. Feladat
//Az osztály a sablon, a példány pedig a sablon alapján létrehozott konkrét objektum. Egy osztályból több példány is készülhet.

//4. Feladat
//Az amikor egy függvényt adunk meg paraméterként, és/vagy függvényt kapunk vissza.

//5. Feladat
//Amikor egy függvény függvénnyel azaz a callbackkel tér vissza amit lefuttat (akár azonnal).

//6. Feladat
//undefined
//121

//7. Feladat
/*
const foo = (a,b,callback) => {
    const c = 1;
    const result = callback(a,b)+1;
    return { result }
}
*/
/*
const result = foo(1, 2, (szam1, szam2) => {return szam1 + szam2});
console.log(result.result);
*/

//8. Feladat
/*
const { result } = foo(1,2, (szam1, szam2) => {return szam1 + szam2});
console.log(result);
*/

//9. Feladat
/*
const foo = (a,b,callback) => {
    const A = Number(a);
    const B = Number(b);
    let result = 0;

    if (A > 10 && B > 10) {
        result = 0;
    } else {
        result = callback(A,B);
    }

    return { result }
}
const { result } = foo(11, 5, (szam1, szam2) => {return szam1 + szam2});
console.log(result);
*/

//10. Feladat
/*
const foo = (a,b,callback) => {
    const A = Number(a);
    const B = Number(b);
    let result = 0;

    if (A <= 10 && A >= 0 && B <= 10 && B >= 0) {
        result = callback(A,B);
    } else {
        result = 0;
    }
    return { result }
}
const { result } = foo(1, 5, (szam1, szam2) => {return szam1 + szam2});
console.log(result);
*/