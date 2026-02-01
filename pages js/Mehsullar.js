// Komputerler Data

const ad = [
    "Notbuk Apple MacBook Air 13 M1 Space Gray MGN63RU/A",
    "Notbuk Acer Nitro 5 ANV15-51 (NH.QNCER.002)",
    "CompStar Metheor Gaming PC",
    "HP Laptop AI 15-fd2010ci (C0EE7EA)",
    "ASUS TUF Gaming FA608PP-RV019 (90NR0MD1-M00360)",
    "Dekstop DarkFlash DY470 /1300W Z790 Wi-Fi INTEL CORE I9-14900KF 64GB DDR5 6400MHZ 4TB RTX 5090 32GB (400FRD/15CK)"
];

const marka = [
    "Apple",
    "ACER",
    "Metheor Gaming PC",
    "HP",
    "ASUS",
    "DarkFlash"
];

const katagoriya = [
    "Laptop",
    "Laptop",
    "Masaüstü",
    "Laptop",
    "Laptop",
    "Masaüstü",
];

const qiymet = [
    "1.499,99 ₼",
    "1.899,99 ₼",
    "1496 ₼",
    "1999.99 ₼",
    "3399.99 ₼",
    "15379.99 ₼"
];

const stok = [
    "Var", "Var", "Yoxdur", "Yoxdur", "Var", "Yoxdur"
];

const img = [
    "https://kontakt.az/media/catalog/product/cache/f8158826193ba5faa8b862a9bd1eb9e9/t/m/tm-dg-kot-1114-nb-0142_1.png",
    "https://kontakt.az/media/catalog/product/cache/f8158826193ba5faa8b862a9bd1eb9e9/t/m/tm-dg-kot-1114-nb-2935_1.png",
    "https://compstore.az/uploads/2026/01/gaming-pc-4-1.webp",
    "https://storage.irshad.az/products/resized/N1RdnQ2J9GelHgKUhOYD3lDatd9lRMqhBJdEcYc1.webp",
    "https://storage.irshad.az/products/resized/oTyK21tLD1ME4EBDOICYlPJInOCptk1DzuCH3iJW.webp",
    "https://media.bakuelectronics.az/media/inventImages/Dekstop_DarkFlash_DY470_400FRD15CK_1.webp"
];

// <!-- Aksesuarlar Data -->

const ad2= [
    "Simsiz oyun klaviaturası Keychron K3 Max Gateron White Backlight Red Switch (K3M-A1Z-AZ)",
    "Portativ SSD Apacer AS724 1TB USB 3.2 Gen 2 Mauve (AP1TBAS724M-1)",
    "Simsiz qulaqlıq Xiaomi Redmi Buds 8 Lite M2539E1 Black (BHR08OMGL)",
    "Simsiz kompüter siçanı ASUS ROG Gaming Harpe Ace Aim Lab Edition (90MP02W0-BMUA00)",
    "Fleş toplayıcı Apacer AH25C 256GB USB 3.2 Gen 1 blue (AP256GAH25CU-1)",
    "Veb kamera Logitech Brio 300 Full HD GRAPHITE (L960-001436)"
]

const katagoriya2 = [
    "Klaviatura",
    "SSD",
    "Qulaqlıq",
    "Siçan",
    "Fleş toplayıcı",
    "Veb kamera"
]

const qiymet2 = [
    "239.99 ₼",
    "259.99 ₼",
    "69.99 ₼",
    "199.99 ₼",
    "44.99 ₼",
    "159.99 ₼"
]

const stok2 = [
    "Var", "Yoxdur", "Var", "Var", "Var", "Yoxdur"
]

const img2 = [
    "https://media.bakuelectronics.az/media/inventImages/1-1100x1100.webp",
    "https://media.bakuelectronics.az/media/inventImages/AP1TBAS724M-1.webp",
    "https://media.bakuelectronics.az/media/inventImages/Xiaomi_Redmi_Buds_8_Lite_M2539E1_Black_1.webp",
    "https://media.bakuelectronics.az/media/inventImages/ASUS_ROG_Harpe_Ace_Aim_Lab_Edition_90MP02W0-BMUA00_1.webp",
    "https://media.bakuelectronics.az/media/inventImages/fle%C5%9F_drive_256gb_AP256GAH25CU-1_12.webp",
    "https://media.bakuelectronics.az/media/inventImages/veb-kamera-logitech-brio-300-full-hd-graphite-l960-001436_1.webp"
]

let container = document.getElementById('container'); // Komputerler container
let container2 = document.getElementById('container2'); // Aksesuarlar container

ad.forEach((item, i) => {
    const is_available = stok[i] === "Var";
    container.innerHTML += `
    <div class="transform transition duration-300 ease-in-out hover:scale-105 bg-white shadow-sm border flex flex-col border-gray-200 p-2 w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-6">
       <div class="aspect-[3/3]">
        <img src="${img[i]}" class="w-full h-full object-cover rounded-lg" />
      </div>
      <div class="p-4 text-center">
        <h3 class="text-xl font-bold">${ad[i]}</h3>
        <p class="mt-3 text-xl text-slate-1200 leading-relaxed text-[#fff] bg-[#ff0000]">${marka[i]}</p>
        <p class="mt-3 text-xl text-slate-1200 leading-relaxed">${katagoriya[i]}</p>
        <p class="mt-3 text-xl text-slate-1200 leading-relaxed">${qiymet[i]}</p>
        <p class="mt-3 text-xl text-slate-1200 leading-relaxed">Stok: ${stok[i]}</p>
       <button type="button" class="mt-6 px-4 py-2.5 w-full rounded-lg text-white text-sm tracking-wider font-medium border-none outline-none bg-blue-600 hover:bg-blue-700 cursor-pointer">${is_available ? "Sebete At" : "Bitib"}</button>
      </div>
    </div>`; 

    const is_available2 = stok2[i] === "Var";

    container2.innerHTML += `
      <div class="transform transition duration-300 ease-in-out hover:scale-105 bg-white shadow-sm border flex flex-col border-gray-200 p-2 w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-6">
       <div class="aspect-[3/3]">
        <img src="${img2[i]}" class="w-full h-full object-cover rounded-lg" />
      </div>
      <div class="p-4 text-center">
        <h3 class="text-xl font-bold">${ad2[i]}</h3>
        <p class="mt-3 text-xl text-slate-1200 leading-relaxed">${katagoriya2[i]}</p>
        <p class="mt-3 text-xl text-slate-1200 leading-relaxed">${qiymet2[i]}</p>
        <p class="mt-3 text-xl text-slate-1200 leading-relaxed">Stok: ${stok2[i]}</p>
       <button type="button" class="mt-6 px-4 py-2.5 w-full rounded-lg text-white text-sm tracking-wider font-medium border-none outline-none bg-blue-600 hover:bg-blue-700 cursor-pointer">${is_available2 ? "Sebete At" : "Bitib"}</button>
      </div>
    </div>
    `;
         
});