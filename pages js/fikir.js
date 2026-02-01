let msg = document.getElementById('msg')
let text = document.getElementById('text')
let arr = []


function addmsg() {
    let kod = ''
    let x = ''
    let a = text.value
    if (a != x) {
        arr.push(a)
        kod += arr
    }
    else {
        alert('Comment Boş Ola Bilməz!')
    }


    msg.innerHTML = kod
}

