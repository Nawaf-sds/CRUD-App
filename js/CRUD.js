let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let mood = 'create'; // create or update
let tmp; // to update index

// حساب الإجمالي مع الضرائب كنسبة مئوية
// حساب الإجمالي مع الضرائب والخصم كنسب مئوية
function getTotal() {
    if (price.value != '') {
        let priceVal = +price.value;
        let taxPercent = +taxes.value;
        let adsVal = +ads.value;
        let discountPercent = +discount.value; // الخصم أصبح نسبة مئوية

        // 1. حساب قيمة الخصم كنسبة من السعر الأساسي
        let discountAmount = (priceVal * discountPercent) / 100;

        // 2. استخراج "السعر بعد الخصم" (لأن الضريبة تُحسب على هذا السعر محاسبياً)
        let priceAfterDiscount = priceVal - discountAmount;

        // 3. حساب قيمة الضريبة بناءً على السعر الجديد (بعد الخصم)
        let taxAmount = (priceAfterDiscount * taxPercent) / 100;

        // 4. حساب الإجمالي النهائي وجبر الكسور
        // (السعر بعد الخصم + الضريبة + الإعلانات الثابتة)
        let result = Math.ceil(priceAfterDiscount + taxAmount + adsVal);

        total.innerHTML = result;
        total.style.background = '#040';
    } else {
        total.innerHTML = '';
        total.style.background = '#a00';
    }
}

// إنشاء المنتج
let dataPro;
if (localStorage.products != null) {
    dataPro = JSON.parse(localStorage.products);
} else {
    dataPro = [];
}

submit.onclick = function () {
    let newProduct = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value
    };

    // التحقق من حالة الإنشاء أو التعديل
    if (mood === 'create') {
        if (newProduct.count > 1) {
            for (let i = 0; i < newProduct.count; i++) {
                dataPro.push(newProduct);
            }
        } else {
            dataPro.push(newProduct);
        }
    } else {
        dataPro[tmp] = newProduct;
        submit.innerHTML = 'Create';
        mood = 'create';
        count.style.display = 'block';
    }

    // حفظ البيانات
    localStorage.setItem("products", JSON.stringify(dataPro));

    // مسح الحقول وتحديث الجدول
    clearData();
    showData();
}

// مسح الحقول
function clearData() {
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
}

// قراءة وعرض البيانات
function showData() {
    getTotal();
    if (dataPro.length > 0) {
        count.style.display = 'block';
    } else {
        count.style.display = 'none';
    }

    let table = '';
    for (let i = 0; i < dataPro.length; i++) {
        table += `
        <tr>
            <td>${i}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].taxes}%</td> 
            <td>${dataPro[i].ads}</td>
           <td>${dataPro[i].discount}%</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})">Update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">Delete</button></td>
        </tr>
        `;
    }
    document.getElementById("tbody").innerHTML = table;

    let deleteAll = document.getElementById("deleteAll");
    if (dataPro.length > 0) {
        deleteAll.innerHTML = `
        <button onclick="deleteAllData()">Delete All (${dataPro.length})</button>
        `;
    } else {
        deleteAll.innerHTML = '';
    }
}

showData();

// حذف عنصر واحد
function deleteData(i) {
    dataPro.splice(i, 1);
    localStorage.setItem("products", JSON.stringify(dataPro));
    showData();
}

// حذف الكل
function deleteAllData() {
    localStorage.clear();
    dataPro.splice(0);
    showData();
}

// تعديل البيانات
function updateData(i) {
    title.value = dataPro[i].title;
    price.value = dataPro[i].price;
    taxes.value = dataPro[i].taxes;
    ads.value = dataPro[i].ads;
    discount.value = dataPro[i].discount;

    getTotal();
    count.style.display = 'none';
    submit.innerHTML = 'Update';

    mood = 'update';
    tmp = i;

    scroll({
        top: 0,
        behavior: 'smooth'
    });
}