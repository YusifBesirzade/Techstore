let teamcontainer = document.getElementById('teamcontainer')
let team = ['Hüseyin', 'Rəvan', 'Niyazi', 'Mehdi', 'Amin', 'Yusif', 'Yusif', 'Məhəmməd', 'Əli']
let teamJob=['Full Stack Developer','Back End Developer','Front End Developer','Mobil Developer','Data Analitik','Kiber Təhlükəsizlik','IOS Developer','Game Developer','AI Engineering']
let maas = [2000,3000,2500,1800,1200,2100,2000,2200,1400]

for (let i = 0; i < team.length; i++) {
    teamcontainer.innerHTML += `
            <div class="bg-white rounded-lg shadow-md overflow-hidden hover:scale-[1.02] transition-all">
              <div class="bg-[#007fff] h-32"></div>
              <div class="w-36 h-36 border-4 border-white rounded-full -mt-[72px] shadow-xl inline-block overflow-hidden">
                <img src="https://readymadeui.com/team-1.webp" class="w-full h-full" />
              </div>
              <div class="p-6">
                <h4 class="text-slate-900 text-base font-semibold">${team[i]}</h4>
                <p class="text-slate-600 text-xs mt-1">${teamJob[i]}</p>
                <p class="text-slate-600 mt-4 text-sm leading-relaxed">Maaş: ${maas[i]} Azn</p>
              </div>
            </div>`;
}