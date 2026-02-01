let aboutcontent = document.getElementById('aboutcontent')
let TextAbout = ['Bizim şirkət əladır hamı mehribandır və maaşlar əladır.Biz şirkətdə maaşlarımızdan narazı deyilik çünki  işimizi sevirik.']

TextAbout.forEach(about=>{
    aboutcontent.innerHTML+=`
    <p class="text-gray-700">
              ${about}
            </p>
    `
    
})