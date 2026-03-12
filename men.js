// bài 1
const products = [
    { name: 'Bút bi', quantity: 123 },
    { name: 'Bút chì', quantity: 165 },
    { name: 'Bút màu', quantity: 170 },
];
const tongSoLuong = (arr) => {
    let tong = 0;
    for (let sp of arr) {
        tong = tong + sp.quantity;
    }
    return tong;
};
console.log(tongSoLuong(products));
//bài 2
const timLonNhat = (arr) => {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i].quantity > max.quantity) {
            max = arr[i];
        }
    }
    return max;
};
console.log(timLonNhat(products));
// bài 3
const productList1 = [
    { name: 'Cá hồi', price: 250 },
];
const productList2 = [
    { name: 'Cá tầm', price: 350 },
    { name: 'Cá lăng', price: 180 },
];
const gopSanPham = (arr1, arr2) => {
    return [...arr1, ...arr2];
};
console.log(gopSanPham(productList1, productList2));